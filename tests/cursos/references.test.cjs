'use strict';
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs/promises');
const path = require('node:path');
const os = require('node:os');
const { createProject, openProject, recordSearch } = require('../../lib/cursos/index.cjs');
const { readState } = require('../../lib/cursos/store.cjs');
const { selectReferences } = require('../../lib/cursos/references.cjs');
async function setup(t) {
  const root = await fs.mkdtemp(path.join(os.tmpdir(), 'neostudy-ref-'));
  t.after(() => fs.rm(root, { recursive: true, force: true }));
  return createProject({ root, name: 'Tema' });
}
function ref(id='a') { return { id, name: '課程', provider: null, language: 'ja', url: 'https://example.org/a',
  consultedAt: '2026-12-02T12:00:00Z', relationship: 'adjacent', relevance: 'Conhecimento adjacente ao tema',
  reputation: { state: 'insufficient', evidence: [], explanation: 'Não confirmada' }, prioritized: false, links: ['https://example.org/alias'] }; }
const search = references => ({ topic: 'Tema', queries: ['consulta internacional'], limitations: ['Fixture fictícia'], references });
test('valida metadados e exige fonte para reputação documentada antes de persistir', async t => {
  const p = await setup(t);
  for (const key of ['url','consultedAt','relevance']) {
    const invalid = ref(); delete invalid[key];
    await assert.rejects(recordSearch(p, search([invalid])), { code: 'INVALID_REFERENCE' });
  }
  const invalid = ref(); invalid.reputation.state = 'documented';
  await assert.rejects(recordSearch(p, search([invalid])), { code: 'INVALID_REFERENCE' });
  assert.equal((await readState(p)).searches.length, 0);
});
test('idioma original, aliases e histórico persistem em nova sessão', async t => {
  const p = await setup(t);
  const one = ref();
  const result = await recordSearch(p, search([one]));
  assert(result.markdown.includes('課程') && result.markdown.includes('adjacente') && result.markdown.includes('insuficiente'));
  one.name = '課程 atualizada';
  await recordSearch(p, search([one]));
  const state = await readState(await openProject({ root: p.root, id: p.id }));
  assert.equal(state.references.length, 1);
  assert.equal(state.searches.length, 2);
  assert.equal(state.searches[0].referenceVersions[0].name, '課程');
  assert.deepEqual(state.references[0].links, ['https://example.org/alias']);
});
test('busca vazia é explícita; seleção vazia não significa todas e ID ausente é rejeitado', async t => {
  const p = await setup(t);
  const empty = await recordSearch(p, search([]));
  assert(empty.markdown.includes('Nenhum programa'));
  const a = ref(); a.prioritized = true;
  await recordSearch(p, search([a,ref('b')]));
  const state = await readState(p);
  assert.deepEqual(selectReferences(state).referenceIds, ['a']);
  assert.deepEqual(selectReferences(state, []).referenceIds, []);
  assert.deepEqual(selectReferences(state, ['b']).referenceIds, ['b']);
  assert.throws(() => selectReferences(state, ['missing']), { code: 'INVALID_SELECTION' });
});
