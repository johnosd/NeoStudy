'use strict';
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs/promises');
const path = require('node:path');
const os = require('node:os');
const { createHash } = require('node:crypto');
const { createProject, openProject, recordSearch, collectReferences, importManual, getReport } = require('../../lib/cursos/index.cjs');

async function workspace(t) {
  const root = await fs.mkdtemp(path.join(os.tmpdir(), 'neostudy-contract-'));
  t.after(() => fs.rm(root, { recursive: true, force: true }));
  return root;
}
function reference(id) {
  return { id, name: 'Programa ' + id, provider: 'Instituição fictícia', url: 'https://example.org/' + id,
    language: 'en', consultedAt: '2026-12-02T12:00:00Z', relationship: 'direct',
    relevance: 'Aplicação de engenharia no cliente',
    reputation: { state: 'insufficient', evidence: [], explanation: 'Sem evidência de reputação nesta fixture' },
    prioritized: true };
}
async function prepared(t, refs) {
  const root = await workspace(t);
  const project = await createProject({ root, name: 'Forward Deployed Engineer' });
  await recordSearch(project, { topic: project.name, queries: ['forward deployed engineer course'],
    limitations: ['Fixture local, sem pesquisa real'], references: refs });
  return { root, project };
}
function captured(bytes, { kind = 'file', completeness = 'integral',
  reason = 'Todos os módulos publicados foram conferidos', isSummary = false } = {}) {
  return { status: 'obtained', bytes: Buffer.from(bytes),
    filename: kind === 'page' ? 'source.html' : 'syllabus.pdf', kind,
    mediaType: kind === 'page' ? 'text/html' : 'application/pdf',
    sourceUrl: 'https://example.org/source', obtainedAt: '2026-12-02T12:10:00Z',
    assessment: { completeness, reason, isSummary, missingParts: [],
      checkedParts: ['Módulo 1', 'Módulo final'] } };
}

test('C01 FR-001 FR-002 SC-001 US1: cria projetos distintos e ambas as pastas', async t => {
  const root = await workspace(t);
  const a = await createProject({ root, name: 'Forward Deployed Engineer' });
  const b = await createProject({ root, name: 'Forward Deployed Engineer' });
  assert.notEqual(a.id, b.id);
  assert.notEqual(a.directory, b.directory);
  for (const project of [a, b]) {
    assert.match(project.id, /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i);
    assert(path.basename(project.directory).startsWith(project.id + '-'));
    assert.equal(project.name, 'Forward Deployed Engineer');
    assert((await fs.stat(path.join(project.directory, 'data/cursos'))).isDirectory());
    assert((await fs.stat(path.join(project.directory, 'data/vaga'))).isDirectory());
  }
});

test('C02 FR-003 US1/AC3 Constitution IV: retoma por identidade e rejeita saída da raiz', async t => {
  const root = await workspace(t);
  const project = await createProject({ root, name: 'Curso retomável' });
  const marker = path.join(project.directory, 'data/cursos/original.txt');
  await fs.writeFile(marker, 'evidência anterior');
  const resumed = await openProject({ root, id: project.id });
  assert.equal(resumed.id, project.id);
  assert.equal(resumed.directory, project.directory);
  assert.equal(await fs.readFile(marker, 'utf8'), 'evidência anterior');
  await assert.rejects(openProject({ root, id: '../outside' }), error => error.code === 'INVALID_PROJECT_ID');
});

test('C03 FR-009 FR-010 FR-011 FR-013 FR-016 SC-004: conserva bytes e continua após pendência e falha', async t => {
  const refs = ['pdf', 'restricted', 'broken', 'page'].map(reference);
  const { project } = await prepared(t, refs);
  const pdf = Buffer.from('%PDF-1.4\nORIGINAL\u0000FINAL\n');
  const html = Buffer.from('<h1>Curriculum</h1><p>Module 1</p><p>FINAL ORIGINAL MODULE</p>');
  await collectReferences(project, { referenceIds: refs.map(r => r.id), acquire: async ref => {
    if (ref.id === 'restricted') return { status: 'pending_manual', reason: 'E-mail obrigatório',
      actionUrl: ref.url, nextAction: 'Baixar e fornecer o arquivo' };
    if (ref.id === 'broken') throw new Error('Source unavailable');
    return captured(ref.id === 'pdf' ? pdf : html, { kind: ref.id === 'page' ? 'page' : 'file' });
  } });
  const report = await getReport(project);
  assert.equal(report.attempts.length, 4);
  assert.equal(report.materials.length, 2);
  assert.equal(report.pending.length, 1);
  assert.equal(report.pending[0].referenceId, 'restricted');
  assert.equal(report.pending[0].actionUrl, refs[1].url);
  assert(report.pending[0].nextAction);
  assert(report.attempts.some(a => a.referenceId === 'broken' && a.status === 'failed'));
  for (const material of report.materials) {
    const original = material.referenceId === 'pdf' ? pdf : html;
    assert.equal(material.method, 'automatic');
    assert(material.sourceUrl && material.obtainedAt);
    assert.equal(material.sha256, createHash('sha256').update(original).digest('hex'));
    const rel = path.relative(path.join(project.directory, 'data/cursos'), material.path);
    assert(rel && !rel.startsWith('..') && !path.isAbsolute(rel));
    assert.deepEqual(await fs.readFile(material.path), original);
  }
});

test('C04 FR-012 FR-015 SC-006 Constitution II: resumo nunca conta como integral e pendências são explícitas', async t => {
  const refs = [reference('summary'), reference('unavailable')];
  const { project } = await prepared(t, refs);
  await collectReferences(project, { referenceIds: refs.map(r => r.id), acquire: async ref => ref.id === 'summary'
    ? captured('<p>Overview only</p>', { kind: 'page', completeness: 'integral', isSummary: true,
      reason: 'A fonte só publica uma visão geral' })
    : { status: 'unavailable', reason: 'Página removida', actionUrl: ref.url } });
  const report = await getReport(project);
  assert.equal(report.materials[0].completeness, 'partial');
  assert.equal(report.coverage.integral, 0);
  assert.equal(report.coverage.partial, 1);
  assert.equal(report.coverage.unavailable, 1);
  assert.equal(report.complete, false);
  assert(report.attempts.some(a => a.referenceId === 'unavailable' && a.reason));
  assert(report.markdown.includes('parcial') && report.markdown.includes('Página removida'));
});

test('C05 FR-014 SC-003 SC-005 Constitution I IV: arquivo manual exige verificação e preserva versões', async t => {
  const { root, project } = await prepared(t, [reference('manual')]);
  await collectReferences(project, { referenceIds: ['manual'], acquire: async ref => ({
    status: 'pending_manual', reason: 'Cadastro obrigatório', actionUrl: ref.url, nextAction: 'Fornecer arquivo' }) });
  const file = path.join(root, 'download.pdf');
  await fs.writeFile(file, '%PDF versão parcial');
  await importManual(project, { referenceId: 'manual', file, sourceUrl: 'https://example.org/manual',
    assessment: { completeness: 'partial', reason: 'Ainda não conferido', verified: false, isSummary: false,
      missingParts: ['Módulo final'], checkedParts: [] } });
  const before = await getReport(project);
  assert.equal(before.pending.length, 1);
  assert.equal(before.materials.length, 1);
  const originalPath = before.materials[0].path;
  const originalBytes = await fs.readFile(originalPath);
  await fs.writeFile(file, '%PDF versão completa FINAL');
  await importManual(project, { referenceId: 'manual', file, sourceUrl: 'https://example.org/manual',
    assessment: { completeness: 'integral', reason: 'Módulos conferidos na fonte', verified: true,
      isSummary: false, missingParts: [], checkedParts: ['Módulo 1', 'Módulo final'] } });
  const after = await getReport(await openProject({ root, id: project.id }));
  assert.equal(after.pending.length, 0);
  assert.equal(after.materials.length, 2);
  assert(after.materials.every(m => m.method === 'manual' && m.sourceUrl && m.obtainedAt && m.sha256));
  assert.deepEqual(await fs.readFile(originalPath), originalBytes);
  assert.notEqual(after.materials[0].path, after.materials[1].path);
});
