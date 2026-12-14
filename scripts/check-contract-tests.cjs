'use strict';
const fs = require('node:fs');
const path = require('node:path');
const { createHash } = require('node:crypto');
const { spawnSync } = require('node:child_process');
const root = path.resolve(__dirname, '..');
const args = process.argv.slice(2);
const slug = args[args.indexOf('--slug') + 1];
if (!args.includes('--slug') || !/^\d{3}-[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug || '')) throw new Error('Informe --slug válido');
const lockPath = path.join(root, '.sdd/specs', slug, 'contract-tests.lock');
const digest = bytes => createHash('sha256').update(bytes).digest('hex');
function resolveSafe(relative) {
  if (typeof relative !== 'string' || path.isAbsolute(relative)) throw new Error('Caminho relativo obrigatório');
  const absolute = fs.realpathSync(path.resolve(root, relative));
  const rel = path.relative(fs.realpathSync(root), absolute);
  if (rel.startsWith('..') || path.isAbsolute(rel)) throw new Error('Caminho fora do repositório');
  return absolute;
}
if (args.includes('--write')) {
  if (fs.existsSync(lockPath)) throw new Error('Trava existente; alterações exigem replanejamento explícito');
  const start = args.indexOf('--paths');
  const paths = start < 0 ? [] : args.slice(start + 1);
  if (!paths.length) throw new Error('Informe --paths');
  let count = 0;
  const files = paths.map(relative => {
    const bytes = fs.readFileSync(resolveSafe(relative));
    const source = bytes.toString('utf8');
    if (/\b(?:test|it|describe)\s*\.\s*(?:skip|only|todo)\s*\(|\b(?:skip|only|todo)\s*:\s*true/.test(source)) throw new Error('Contrato desabilitado');
    count += (source.match(/^test\(/gm) || []).length;
    return { path: relative.replaceAll('\\', '/'), sha256: digest(bytes) };
  });
  if (count < 1 || count > 5) throw new Error('Quantidade inválida: ' + count);
  const run = spawnSync(process.execPath, ['--test', '--test-reporter=tap', ...files.map(f => f.path)], { cwd: root, encoding: 'utf8' });
  process.stdout.write(run.stdout || '');
  process.stderr.write(run.stderr || '');
  const output = run.stdout || '';
  const number = key => Number(output.match(new RegExp('^# ' + key + ' (\\d+)$', 'm'))?.[1]);
  const reasons = (output.match(/error: 'not implemented:/g) || []).length;
  if (run.error || run.status !== 1 || number('tests') !== count || number('fail') !== count
    || number('skipped') !== 0 || number('todo') !== 0 || reasons !== count)
    throw new Error('Esperados contratos vermelhos por stubs, sem casos desabilitados');
  fs.writeFileSync(lockPath, JSON.stringify({ version: 1, runner: 'node:test', count, files }, null, 2) + '\n', { flag: 'wx' });
  console.log('LOCK WRITTEN: ' + count + ' contratos');
} else {
  const lock = JSON.parse(fs.readFileSync(lockPath, 'utf8'));
  if (lock.version !== 1 || lock.runner !== 'node:test' || lock.count < 1 || lock.count > 5 || !lock.files?.length)
    throw new Error('Trava inválida');
  for (const entry of lock.files)
    if (digest(fs.readFileSync(resolveSafe(entry.path))) !== entry.sha256) throw new Error('Contrato alterado: ' + entry.path);
  console.log('LOCK OK: ' + lock.count + ' contratos');
}
