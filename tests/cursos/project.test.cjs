'use strict';
const { test, mock } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs/promises');
const path = require('node:path');
const os = require('node:os');
const crypto = require('node:crypto');
const { createProject, openProject } = require('../../lib/cursos/index.cjs');
const { withWriter, readState, publish } = require('../../lib/cursos/store.cjs');
async function workspace(t) {
  const root = await fs.mkdtemp(path.join(os.tmpdir(), 'neostudy-project-'));
  t.after(() => fs.rm(root, { recursive: true, force: true }));
  return root;
}
test('nome vazio é rejeitado e nomes Windows/caminhos são normalizados dentro da raiz', async t => {
  const root = await workspace(t);
  await assert.rejects(createProject({ root, name: '  ' }), { code: 'INVALID_NAME' });
  for (const name of ['CON', '../../curso\\invasão', 'Álgebra: introdução?', '日本語']) {
    const p = await createProject({ root, name });
    assert.equal(path.dirname(p.directory), root);
    assert.equal(p.name, name);
    assert(!path.basename(p.directory).includes('..'));
    assert((await fs.stat(path.join(p.directory, 'data/vaga'))).isDirectory());
  }
});
test('colisão de GUID preserva o projeto existente e tenta outro identificador', async t => {
  const root = await workspace(t);
  const existing = await createProject({ root, name: 'Curso' });
  const next = crypto.randomUUID();
  let calls = 0;
  const spy = mock.method(crypto, 'randomUUID', () => ++calls === 1 ? existing.id : next);
  try {
    const created = await createProject({ root, name: 'Curso' });
    assert.equal(created.id, next);
    assert.equal((await openProject({ root, id: existing.id })).id, existing.id);
  } finally { spy.mock.restore(); }
});
test('lock ocupado é explícito; mutação serializada conserva revisões anteriores', async t => {
  const root = await workspace(t);
  const p = await createProject({ root, name: 'Curso' });
  const first = await fs.readFile(path.join(p.directory, 'state/00000001.json'));
  await withWriter(p, async project => {
    await assert.rejects(withWriter(p, () => {}), { code: 'PROJECT_BUSY' });
    const state = await readState(project);
    await publish(project, state);
  });
  assert.deepEqual(await fs.readFile(path.join(p.directory, 'state/00000001.json')), first);
  assert.equal((await readState(p)).revision, 2);
});
test('revisão publicada corrompida não retorna silenciosamente à anterior', async t => {
  const root = await workspace(t);
  const p = await createProject({ root, name: 'Curso' });
  await fs.writeFile(path.join(p.directory, 'state/00000002.json'), '{invalid');
  await assert.rejects(openProject({ root, id: p.id }), { code: 'CORRUPT_STATE' });
});
test('junction de projeto ou de dados é rejeitada sem modificar destino externo', async t => {
  const root = await workspace(t);
  const other = await workspace(t);
  const p = await createProject({ root, name: 'Curso' });
  const link = path.join(root, crypto.randomUUID() + '-atalho');
  await fs.symlink(p.directory, link, 'junction');
  await assert.rejects(openProject({ root, id: path.basename(link).slice(0, 36) }), { code: 'PATH_OUTSIDE_PROJECT' });
  await fs.rename(path.join(p.directory, 'state'), path.join(p.directory, 'state-original'));
  await fs.symlink(other, path.join(p.directory, 'state'), 'junction');
  await assert.rejects(readState(p), { code: 'PATH_OUTSIDE_PROJECT' });
  assert.deepEqual(await fs.readdir(other), []);
});
