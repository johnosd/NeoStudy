'use strict';
const crypto = require('node:crypto');
const { fs, path, UUID, error, rootPath, validateProject, emptyState, publish, withWriter, readState } = require('./store.cjs');
function courseSlug(name) {
  if (typeof name !== 'string' || !name.trim() || name.length > 1000) throw error('INVALID_NAME', 'Informe um nome de curso com até 1000 caracteres.');
  let slug = name.normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
    .replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 80).replace(/-+$/g, '') || 'curso';
  if (/^(con|prn|aux|nul|com[1-9]|lpt[1-9])$/.test(slug)) slug = 'curso-' + slug;
  return slug;
}
async function createProject({ root, name } = {}) {
  const slug = courseSlug(name);
  root = await rootPath(root);
  let directory, id;
  for (let attempt = 0; attempt < 10; attempt++) {
    id = crypto.randomUUID();
    directory = path.join(root, id + '-' + slug);
    try { await fs.mkdir(directory); break; }
    catch (e) { if (e.code !== 'EEXIST') throw e; directory = null; }
  }
  if (!directory) throw error('PROJECT_COLLISION', 'Não foi possível reservar um identificador livre.');
  try {
    await fs.mkdir(path.join(directory, 'data/cursos'), { recursive: true });
    await fs.mkdir(path.join(directory, 'data/vaga'));
    await fs.mkdir(path.join(directory, 'state'));
    await fs.writeFile(path.join(directory, 'project.json'), JSON.stringify({
      schemaVersion: 1, id, name, slug, createdAt: new Date().toISOString(),
    }, null, 2) + '\n', { flag: 'wx' });
    const project = { id, name, directory, root };
    await withWriter(project, p => publish(p, emptyState(id)));
    return project;
  } catch (e) {
    throw error(e.code || 'PROJECT_INIT_FAILED', 'Inicialização incompleta; pasta preservada para inspeção: ' + directory);
  }
}
async function openProject({ root, id } = {}) {
  if (typeof id !== 'string' || !UUID.test(id)) throw error('INVALID_PROJECT_ID', 'Informe um GUID de projeto válido.');
  root = await rootPath(root);
  const names = (await fs.readdir(root)).filter(name => name.toLowerCase().startsWith(id.toLowerCase() + '-'));
  if (!names.length) throw error('PROJECT_NOT_FOUND', 'Projeto não encontrado nesta raiz.');
  if (names.length !== 1) throw error('PROJECT_AMBIGUOUS', 'Há mais de uma pasta para este GUID; inspecione os dados.');
  const project = await validateProject({ root, id: id.toLowerCase(), directory: path.join(root, names[0]) });
  await readState(project);
  return project;
}
module.exports = { createProject, openProject };
