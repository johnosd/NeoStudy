'use strict';
const { parseArgs } = require('node:util');
const fs = require('node:fs/promises');
const core = require('../lib/cursos/index.cjs');
const { acquireHttp } = require('../lib/cursos/acquire-http.cjs');
const { acquireCapture } = require('../lib/cursos/acquire-capture.cjs');
const { error } = require('../lib/cursos/store.cjs');
async function json(file) {
  if (!file) throw error('INVALID_INPUT', 'Informe o caminho do arquivo JSON.');
  try { return JSON.parse(await fs.readFile(file,'utf8')); }
  catch(e) { if (e instanceof SyntaxError) throw error('INVALID_INPUT', 'Arquivo JSON inválido.'); throw e; }
}
async function main(args = process.argv.slice(2)) {
  args=[...args];
  const command=args.shift();
  const { values:v }=parseArgs({ args, strict:true, options:{
    root:{type:'string'}, name:{type:'string'}, id:{type:'string'}, input:{type:'string'},
    reference:{type:'string'}, file:{type:'string'}, 'source-url':{type:'string'}, assessment:{type:'string'},
    format:{type:'string'},
  } });
  const allowed = {
    create:['root','name'], resume:['root','id'], search:['root','id','input'],
    collect:['root','id','input'], 'import-manual':['root','id','reference','file','source-url','assessment'],
    report:['root','id','format'], curriculum:['root','id','reference','input'], 'curriculum-report':['root','id','reference','format'],
  };
  if (!allowed[command] || Object.keys(v).some(k => !allowed[command].includes(k))) throw error('INVALID_COMMAND','Comando ou opção incompatível.');
  if (!v.root) throw error('INVALID_ROOT','Informe --root explicitamente.');
  if (command==='create') return { result:await core.createProject({root:v.root,name:v.name}), exitCode:0 };
  const project=await core.openProject({root:v.root,id:v.id});
  if (command==='resume') return {result:project,exitCode:0};
  if (command==='search') return {result:await core.recordSearch(project,await json(v.input)),exitCode:0};
  if (command==='collect') {
    const input=await json(v.input);
    if (!input || !Array.isArray(input.sources) || input.sources.some(s => !s || typeof s.referenceId!=='string' || !['http','capture'].includes(s.mode)))
      throw error('INVALID_ACQUISITION','sources exige referenceId e mode=http/capture.');
    if (new Set(input.sources.map(s=>s.referenceId)).size!==input.sources.length) throw error('INVALID_ACQUISITION','Origem duplicada para uma referência.');
    const sources=new Map(input.sources.map(s=>[s.referenceId,s]));
    await core.collectReferences(project,{ referenceIds:input.referenceIds, acquire:ref=>{
      const source=sources.get(ref.id);
      if (!source) throw error('MISSING_SOURCE','Origem não fornecida.');
      return source.mode==='http'?acquireHttp(ref,source):acquireCapture(ref,source);
    } });
    const report=await core.getReport(project);
    return {result:report,exitCode:report.complete?0:2};
  }
  if (command==='import-manual') {
    await core.importManual(project,{ referenceId:v.reference,file:v.file,sourceUrl:v['source-url'],assessment:await json(v.assessment) });
    const report=await core.getReport(project);
    return {result:report,exitCode:report.complete?0:2};
  }
  if (command==='curriculum') {
    const config=await json(v.input);
    const state=await require('../lib/cursos/store.cjs').readState(project);
    const ref=state.references.find(r=>r.id===v.reference);
    if (!ref) throw error('INVALID_REFERENCE','Referência inexistente.');
    const allowedHosts=config.allowedHosts||[new URL(ref.url).hostname];
    const adapter=await require('../lib/cursos/acquire-browser.cjs').createBrowserAcquirer({...config,allowedHosts});
    try {
      const report=await core.collectCurriculum(project,{...config,allowedHosts,referenceId:v.reference,acquirePage:adapter.acquirePage});
      return {result:report,exitCode:report.status==='verified'?0:2};
    } finally { await adapter.close(); }
  }
  if (command==='curriculum-report') {
    if(v.format&&!['json','markdown'].includes(v.format))throw error('INVALID_INPUT','Formato deve ser json ou markdown.');
    const report=await core.getCurriculumReport(project,{referenceId:v.reference});
    return {result:v.format==='markdown'?report.markdown:report,exitCode:0};
  }
  if (command==='report') {
    if (v.format && !['json','markdown'].includes(v.format)) throw error('INVALID_INPUT','Formato deve ser json ou markdown.');
    const report=await core.getReport(project);
    return {result:v.format==='markdown'?report.markdown:report,exitCode:0};
  }
  throw error('INVALID_COMMAND','Comando ainda não disponível.');
}
if (require.main===module) main().then(({result,exitCode})=>{
  console.log(typeof result==='string'?result:JSON.stringify(result,null,2)); process.exitCode=exitCode;
}).catch(e=>{console.error(JSON.stringify({code:e.code||'OPERATION_FAILED',message:e.message}));process.exitCode=1;});
module.exports={main};
