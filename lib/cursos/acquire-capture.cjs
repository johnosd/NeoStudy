'use strict';
const fs = require('node:fs/promises');
const path = require('node:path');
const { error } = require('./store.cjs');
const { url, date } = require('./references.cjs');
async function acquireCapture(reference, source) {
  const metadata = source?.metadata;
  if (!source || typeof source.file !== 'string' || !metadata || !url(metadata.sourceUrl) ||
      !date(metadata.obtainedAt) || !['page','file'].includes(metadata.kind) ||
      (metadata.kind === 'page' && !['http_response','rendered_dom'].includes(metadata.captureMode)))
    throw error('INVALID_CAPTURE', 'Captura exige arquivo, origem, data e modo de obtenção.');
  if (!(await fs.stat(source.file)).isFile()) throw error('INVALID_CAPTURE', 'Captura deve ser um arquivo.');
  if (metadata.truncated === true) throw error('INVALID_CAPTURE', 'Captura truncada não substitui o original.');
  return { ...metadata, status:'obtained', bytes:await fs.readFile(source.file), filename:path.basename(source.file) };
}
module.exports = { acquireCapture };
