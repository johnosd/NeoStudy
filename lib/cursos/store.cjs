'use strict';
const fs = require('node:fs/promises');
const path = require('node:path');
const { randomUUID } = require('node:crypto');
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
function error(code, message) { return Object.assign(new Error(message), { code }); }
function within(root, target) {
  const relative = path.relative(root, target);
  return relative === '' || (!relative.startsWith('..' + path.sep) && relative !== '..' && !path.isAbsolute(relative));
}
async function rootPath(root) {
  if (typeof root !== 'string' || !root.trim()) throw error('INVALID_ROOT', 'Informe a raiz do projeto.');
  const resolved = await fs.realpath(path.resolve(root));
  if (!(await fs.stat(resolved)).isDirectory()) throw error('INVALID_ROOT', 'A raiz deve ser uma pasta.');
  return resolved;
}
async function safePath(directory, relative, allowMissing = false) {
  if (typeof relative !== 'string' || !relative || path.isAbsolute(relative) || relative.includes('\\'))
    throw error('PATH_OUTSIDE_PROJECT', 'Caminho relativo inválido.');
  const components = relative.split('/');
  if (components.some(c => !c || c === '.' || c === '..' || /[:\x00]/.test(c)))
    throw error('PATH_OUTSIDE_PROJECT', 'Caminho fora do projeto.');
  const base = await fs.realpath(directory);
  let current = base;
  for (let i = 0; i < components.length; i++) {
    current = path.join(current, components[i]);
    try {
      const stat = await fs.lstat(current);
      if (stat.isSymbolicLink()) throw error('PATH_OUTSIDE_PROJECT', 'Links em caminhos de dados não são permitidos.');
      const actual = await fs.realpath(current);
      if (!within(base, actual)) throw error('PATH_OUTSIDE_PROJECT', 'Caminho fora do projeto.');
    } catch (e) {
      if (e.code === 'ENOENT' && allowMissing && i === components.length - 1) return current;
      throw e;
    }
  }
  return current;
}
async function readJSON(file) {
  try { return JSON.parse(await fs.readFile(file, 'utf8')); }
  catch (e) {
    if (e instanceof SyntaxError) throw error('CORRUPT_STATE', 'JSON inválido: ' + path.basename(file));
    throw e;
  }
}
async function validateProject(project) {
  if (!project || !UUID.test(project.id || '') || typeof project.directory !== 'string')
    throw error('INVALID_PROJECT_ID', 'Projeto inválido.');
  const root = await rootPath(project.root || path.dirname(project.directory));
  const directory = path.resolve(project.directory);
  if (path.dirname(directory).toLowerCase() !== root.toLowerCase() || !(path.basename(directory).toLowerCase().startsWith(project.id.toLowerCase() + '-')))
    throw error('PATH_OUTSIDE_PROJECT', 'Diretório não corresponde ao projeto.');
  if ((await fs.lstat(directory)).isSymbolicLink() || !within(root, await fs.realpath(directory)))
    throw error('PATH_OUTSIDE_PROJECT', 'Projeto aponta para fora da raiz.');
  const metadata = await readJSON(await safePath(directory, 'project.json'));
  if (metadata.schemaVersion !== 1) throw error('UNSUPPORTED_SCHEMA', 'Versão de projeto não suportada.');
  if (metadata.id !== project.id || typeof metadata.name !== 'string' || !metadata.name.trim()
      || typeof metadata.slug !== 'string' || path.basename(directory) !== metadata.id + '-' + metadata.slug)
    throw error('CORRUPT_STATE', 'Identidade do projeto inconsistente.');
  return { id: metadata.id, name: metadata.name, directory: await fs.realpath(directory), root };
}
function emptyState(id) {
  return { schemaVersion: 1, revision: 0, projectId: id, writtenAt: new Date().toISOString(),
    searches: [], references: [], materials: [], attempts: [], collections: [] };
}
function checkState(state, project, revision) {
  if (state?.schemaVersion !== 1) throw error('UNSUPPORTED_SCHEMA', 'Versão do estado não suportada.');
  if (state.projectId !== project.id || state.revision !== revision ||
      !['searches','references','materials','attempts','collections'].every(k => Array.isArray(state[k])))
    throw error('CORRUPT_STATE', 'Estado do projeto inconsistente.');
  const refIds = new Set();
  for (const ref of state.references) {
    if (!ref || typeof ref.id !== 'string' || !ref.id || refIds.has(ref.id)) throw error('CORRUPT_STATE', 'Referências inválidas.');
    refIds.add(ref.id);
  }
  const materialIds = new Set();
  for (const material of state.materials) {
    if (!material || !refIds.has(material.referenceId) || typeof material.id !== 'string' ||
        materialIds.has(material.id) || !/^[a-f0-9]{64}$/.test(material.sha256 || '') ||
        typeof material.relativePath !== 'string' || !material.relativePath.startsWith('data/cursos/'))
      throw error('CORRUPT_STATE', 'Material inválido ou sem referência.');
    materialIds.add(material.id);
  }
  for (const attempt of state.attempts) {
    if (!attempt || !refIds.has(attempt.referenceId) || (attempt.materialId && !materialIds.has(attempt.materialId)))
      throw error('CORRUPT_STATE', 'Tentativa sem vínculo válido.');
  }
  for (const collection of state.collections) {
    if (!collection || !Array.isArray(collection.referenceIds) || collection.referenceIds.some(id => !refIds.has(id)))
      throw error('CORRUPT_STATE', 'Seleção inválida no estado.');
  }
}
async function readState(project) {
  project = await validateProject(project);
  const stateDir = await safePath(project.directory, 'state');
  const versions = (await fs.readdir(stateDir)).filter(n => /^\d{8}\.json$/.test(n)).sort();
  if (!versions.length) throw error('CORRUPT_STATE', 'Projeto sem estado publicado.');
  const filename = versions.at(-1);
  const state = await readJSON(await safePath(project.directory, 'state/' + filename));
  checkState(state, project, Number(filename.slice(0, 8)));
  return state;
}
async function publish(project, state) {
  const next = state.revision + 1;
  if (next > 99999999) throw error('REVISION_LIMIT', 'Limite de revisões atingido.');
  const final = await safePath(project.directory, 'state/' + String(next).padStart(8, '0') + '.json', true);
  try { await fs.lstat(final); throw error('REVISION_EXISTS', 'Revisão já existe.'); }
  catch(e) { if (e.code !== 'ENOENT') throw e; }
  const snapshot = { ...state, revision: next, writtenAt: new Date().toISOString() };
  checkState(snapshot, project, next);
  const temp = await safePath(project.directory, 'state/' + randomUUID() + '.tmp', true);
  await fs.writeFile(temp, JSON.stringify(snapshot, null, 2) + '\n', { flag: 'wx' });
  // Writers are serialized; rename only publishes a new revision, never replaces a previous one.
  await fs.rename(temp, final);
  Object.assign(state, snapshot);
}
async function withWriter(project, action) {
  project = await validateProject(project);
  const lock = path.join(project.directory, '.write.lock');
  const token = randomUUID();
  let handle;
  try { handle = await fs.open(lock, 'wx'); }
  catch (e) { if (e.code === 'EEXIST') throw error('PROJECT_BUSY', 'Projeto ocupado; inspecione o processo antes de recuperar o lock.'); throw e; }
  try {
    await handle.writeFile(JSON.stringify({ token, pid: process.pid, createdAt: new Date().toISOString() }));
    await handle.close(); handle = null;
    return await action(project);
  } finally {
    if (handle) await handle.close();
    const info = await readJSON(await safePath(project.directory, '.write.lock'));
    if (info.token !== token) throw error('PROJECT_BUSY', 'Identidade do lock mudou; arquivo preservado.');
    await fs.unlink(lock);
  }
}
module.exports = { fs, path, UUID, error, within, rootPath, safePath, readJSON, validateProject, emptyState, readState, publish, withWriter };
