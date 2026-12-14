'use strict';
const { randomUUID } = require('node:crypto');
const path = require('node:path');
const fs = require('node:fs/promises');
const { createProject, openProject } = require('./project.cjs');
const { recordSearch, selectReferences, url, text } = require('./references.cjs');
const { error, withWriter, readState, publish } = require('./store.cjs');
const { persistMaterial } = require('./materials.cjs');
function sourceFailure(e) {
  const code = typeof e?.code === 'string' && /^[A-Z0-9_]{1,50}$/.test(e.code) ? ' (' + e.code + ')' : '';
  return 'Falha na aquisição da fonte' + code + '.';
}
async function collectReferences(project, { referenceIds, acquire } = {}) {
  if (typeof acquire !== 'function') throw error('INVALID_ACQUISITION', 'Informe o adaptador de aquisição.');
  return withWriter(project, async p => {
    const state = await readState(p);
    const selection = selectReferences(state, referenceIds);
    const collection = { id:randomUUID(), createdAt:new Date().toISOString(), ...selection };
    state.collections.push(collection);
    await publish(p,state);
    for (const id of selection.referenceIds) {
      const ref = state.references.find(r => r.id === id);
      const attempt = { id:randomUUID(), collectionId:collection.id, referenceId:id,
        startedAt:new Date().toISOString(), method:'automatic' };
      let capture;
      try { capture = await acquire(structuredClone(ref)); }
      catch(e) { attempt.status = 'failed'; attempt.reason = sourceFailure(e); }
      if (capture) {
        if (capture.status === 'obtained') {
          try {
            const material = await persistMaterial(p,state,ref,capture,'automatic');
            attempt.status='obtained'; attempt.materialId=material.id; attempt.reason=material.assessment.reason;
          } catch(e) {
            if (e.code !== 'INVALID_CAPTURE') throw e;
            attempt.status='failed'; attempt.reason='Material entregue sem bytes ou proveniência válidos.';
          }
        } else if (capture.status === 'pending_manual' && url(capture.actionUrl) && text(capture.reason) && text(capture.nextAction)) {
          attempt.status='pending_manual'; attempt.reason=capture.reason; attempt.actionUrl=capture.actionUrl; attempt.nextAction=capture.nextAction;
        } else if (capture.status === 'unavailable' && text(capture.reason)) {
          attempt.status='unavailable'; attempt.reason=capture.reason;
          attempt.actionUrl=url(capture.actionUrl) ? capture.actionUrl : ref.url;
        }
      }
      if (!attempt.status) { attempt.status='failed'; attempt.reason='Adaptador não entregou um resultado válido.'; }
      attempt.finishedAt=new Date().toISOString();
      state.attempts.push(attempt);
      if (attempt.status === 'obtained' && capture?.accessRestriction) {
        const restriction=capture.accessRestriction;
        if (url(restriction.actionUrl) && text(restriction.reason) && text(restriction.nextAction))
          state.attempts.push({id:randomUUID(),collectionId:collection.id,referenceId:id,method:'automatic',
            startedAt:attempt.startedAt,finishedAt:attempt.finishedAt,status:'pending_manual',
            reason:restriction.reason,actionUrl:restriction.actionUrl,nextAction:restriction.nextAction});
      }
      await publish(p,state);
    }
    return { collection, selectedReferenceIds:selection.referenceIds, attempts:state.attempts.filter(a => a.collectionId === collection.id) };
  });
}
async function importManual(project, { referenceId, file, sourceUrl, assessment } = {}) {
  if (!url(sourceUrl) || typeof file !== 'string' || !file) throw error('INVALID_CAPTURE', 'Arquivo manual exige caminho e URL de origem.');
  return withWriter(project, async p => {
    const state=await readState(p);
    const ref=state.references.find(r => r.id===referenceId);
    if (!ref) throw error('INVALID_REFERENCE', 'Referência manual inexistente.');
    if (!(await fs.stat(file)).isFile()) throw error('INVALID_CAPTURE', 'Importação exige um arquivo.');
    const bytes=await fs.readFile(file);
    const name=path.basename(file);
    const material=await persistMaterial(p,state,ref,{
      bytes, filename:name, kind:'file', mediaType:/\.pdf$/i.test(name)?'application/pdf':'application/octet-stream',
      sourceUrl, obtainedAt:new Date().toISOString(), assessment,
    },'manual');
    state.attempts.push({ id:randomUUID(), referenceId, method:'manual', status:'obtained',
      startedAt:material.obtainedAt, finishedAt:new Date().toISOString(), materialId:material.id, reason:material.assessment.reason });
    if (!state.collections.some(c => c.referenceIds.includes(referenceId)))
      state.collections.push({ id:randomUUID(), createdAt:new Date().toISOString(), referenceIds:[referenceId], selection:'explicit' });
    await publish(p,state);
    return { material, verified:material.assessment.verified && material.completeness==='integral' };
  });
}
const { getReport } = require('./report.cjs');
module.exports = { createProject, openProject, recordSearch, collectReferences, importManual, getReport, ...require('./curriculum.cjs') };
