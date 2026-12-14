'use strict';
const { randomUUID, createHash } = require('node:crypto');
const { fs, error, safePath } = require('./store.cjs');
const { text, url, date } = require('./references.cjs');
function filename(value) {
  let name = String(value || 'material.bin').replace(/[<>:"/\\|?*\x00-\x1f]/g, '-').replace(/^[. ]+|[. ]+$/g, '').slice(-120) || 'material.bin';
  if (/^(con|prn|aux|nul|com[1-9]|lpt[1-9])(?:\.|$)/i.test(name)) name = 'material-' + name;
  return name;
}
function assess(input) {
  const reason = text(input?.reason) ? input.reason : 'Conteúdo ainda não conferido.';
  const checkedParts = Array.isArray(input?.checkedParts) && input.checkedParts.every(text) ? [...input.checkedParts] : [];
  const missingParts = Array.isArray(input?.missingParts) && input.missingParts.every(text) ? [...input.missingParts] : ['Partes não verificadas'];
  const integral = input?.completeness === 'integral' && text(input.reason) && input.isSummary === false &&
    checkedParts.length > 0 && missingParts.length === 0;
  return {
    completeness: integral ? 'integral' : 'partial', reason,
    isSummary: input?.isSummary !== false, missingParts, checkedParts, verified: input?.verified === true,
  };
}
async function persistMaterial(project, state, reference, capture, method) {
  if (!capture || !Buffer.isBuffer(capture.bytes) || !capture.bytes.length ||
      !['page','file'].includes(capture.kind) || !url(capture.sourceUrl) || !date(capture.obtainedAt) ||
      !text(capture.mediaType) || !text(capture.filename))
    throw error('INVALID_CAPTURE', 'Material sem bytes, tipo ou proveniência válidos.');
  if (capture.derivedFrom && !state.materials.some(m => m.id === capture.derivedFrom && m.referenceId === reference.id))
    throw error('INVALID_CAPTURE', 'Derivado sem vínculo ao material original.');
  const id = randomUUID();
  const relativePath = 'data/cursos/' + id + '-' + filename(capture.filename);
  const destination = await safePath(project.directory, relativePath, true);
  await fs.writeFile(destination, capture.bytes, { flag: 'wx' });
  const sha256 = createHash('sha256').update(capture.bytes).digest('hex');
  const actual = createHash('sha256').update(await fs.readFile(destination)).digest('hex');
  if (sha256 !== actual) throw error('INTEGRITY_FAILED', 'Bytes persistidos não correspondem à aquisição.');
  const assessment = assess(capture.assessment);
  if (method === 'manual' && !assessment.verified) {
    assessment.completeness = 'partial';
    if (!assessment.missingParts.includes('Verificação manual pendente')) assessment.missingParts.push('Verificação manual pendente');
  }
  const material = {
    id, referenceId: reference.id, sourceUrl: capture.sourceUrl, referenceUrl: reference.url,
    obtainedAt: capture.obtainedAt, method, kind: capture.kind, mediaType: capture.mediaType,
    originalFilename: capture.filename, relativePath, sha256, byteLength: capture.bytes.length,
    assessment, completeness: assessment.completeness,
    accessReviewed: capture.accessReviewed === true,
    ...(capture.accessRestriction ? { accessRestriction: structuredClone(capture.accessRestriction) } : {}),
    captureMode: capture.captureMode || (capture.kind === 'page' ? 'unspecified' : 'original_file'),
    ...(capture.derivedFrom ? { derivedFrom: capture.derivedFrom } : {}),
  };
  state.materials.push(material);
  return material;
}
module.exports = { filename, assess, persistMaterial };
