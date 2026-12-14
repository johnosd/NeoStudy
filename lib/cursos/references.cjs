'use strict';
const { randomUUID } = require('node:crypto');
const { error, withWriter, readState, publish } = require('./store.cjs');
function text(value) { return typeof value === 'string' && value.trim().length > 0; }
function url(value) {
  try { const parsed = new URL(value); return ['http:', 'https:'].includes(parsed.protocol) && !parsed.username && !parsed.password; }
  catch { return false; }
}
function date(value) { return text(value) && Number.isFinite(Date.parse(value)); }
function strings(values) { return Array.isArray(values) && values.every(text); }
function validateReference(ref) {
  if (!ref || !/^[a-zA-Z0-9][a-zA-Z0-9_-]{0,127}$/.test(ref.id || '') ||
      !text(ref.name) || !url(ref.url) || !date(ref.consultedAt) || !text(ref.relevance) ||
      !['direct','adjacent','unknown'].includes(ref.relationship) || typeof ref.prioritized !== 'boolean' ||
      !(ref.provider == null || text(ref.provider)) || !(ref.language == null || text(ref.language)))
    throw error('INVALID_REFERENCE', 'Referência sem identidade, metadados ou relevância válidos.');
  const rep = ref.reputation;
  if (!rep || !['documented','insufficient'].includes(rep.state) || !text(rep.explanation) ||
      !Array.isArray(rep.evidence) || rep.evidence.some(e => !e || !url(e.url) || !text(e.description)) ||
      (rep.state === 'documented' && !rep.evidence.length))
    throw error('INVALID_REFERENCE', 'Reputação exige evidência ou declaração explícita de insuficiência.');
  if (ref.links !== undefined && (!Array.isArray(ref.links) || ref.links.some(link => !url(link))))
    throw error('INVALID_REFERENCE', 'Links adicionais inválidos.');
  return {
    id: ref.id, name: ref.name, provider: ref.provider ?? null, url: ref.url, language: ref.language ?? null,
    consultedAt: ref.consultedAt, relationship: ref.relationship, relevance: ref.relevance,
    reputation: structuredClone(rep), prioritized: ref.prioritized, links: [...(ref.links || [])],
  };
}
function selectReferences(state, referenceIds) {
  const explicit = referenceIds !== undefined;
  const ids = explicit ? referenceIds : state.references.filter(r => r.prioritized).map(r => r.id);
  if (!Array.isArray(ids) || ids.some(id => typeof id !== 'string' || !state.references.some(r => r.id === id)))
    throw error('INVALID_SELECTION', 'Seleção contém referência inexistente.');
  return { referenceIds: [...new Set(ids)], selection: explicit ? 'explicit' : 'prioritized' };
}
function renderReferences(references, limitations) {
  const lines = ['# Programas de referência', '', 'A lista não garante cobertura de todos os programas existentes.', ''];
  if (!references.length) lines.push('Nenhum programa adequado foi registrado.', '');
  for (const ref of references) lines.push(
    '## ' + ref.name, '', '- Instituição: ' + (ref.provider || 'Não identificada'),
    '- Link: ' + ref.url, '- Idioma: ' + (ref.language || 'Não identificado'),
    '- Consulta: ' + ref.consultedAt,
    '- Relação: ' + ({ direct: 'direta', adjacent: 'adjacente', unknown: 'não confirmada' })[ref.relationship],
    '- Relevância: ' + ref.relevance, '- Prioridade: ' + (ref.prioritized ? 'priorizada' : 'não priorizada'),
    '- Reputação: ' + (ref.reputation.state === 'documented' ? 'evidências registradas' : 'evidência insuficiente') + ' — ' + ref.reputation.explanation,
    ...ref.reputation.evidence.map(e => '  - ' + e.description + ': ' + e.url), '');
  lines.push('## Limitações', '', ...(limitations.length ? limitations.map(s => '- ' + s) : ['- Sem limitações adicionais declaradas.']));
  return lines.join('\n');
}
async function recordSearch(project, input) {
  if (!input || !text(input.topic) || !strings(input.queries) || !strings(input.limitations) || !Array.isArray(input.references))
    throw error('INVALID_SEARCH', 'Pesquisa deve conter tema, consultas, limitações e referências.');
  const references = input.references.map(validateReference);
  if (new Set(references.map(r => r.id)).size !== references.length) throw error('INVALID_REFERENCE', 'IDs duplicados na pesquisa.');
  return withWriter(project, async p => {
    const state = await readState(p);
    const search = { id: randomUUID(), createdAt: new Date().toISOString(), topic: input.topic,
      queries: [...input.queries], limitations: [...input.limitations],
      references: references.map(r => r.id), referenceVersions: references };
    state.searches.push(search);
    for (const ref of references) {
      const index = state.references.findIndex(r => r.id === ref.id);
      if (index < 0) state.references.push(ref); else state.references[index] = ref;
    }
    await publish(p, state);
    return { search, references, limitations: search.limitations, markdown: renderReferences(references, search.limitations) };
  });
}
module.exports = { text, url, date, strings, validateReference, selectReferences, renderReferences, recordSearch };
