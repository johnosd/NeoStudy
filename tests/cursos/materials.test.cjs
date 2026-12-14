'use strict';
const {test,mock}=require('node:test');
const assert=require('node:assert/strict');
const {fs,path,core,setup,capture}=require('./helpers.cjs');
const {readState}=require('../../lib/cursos/store.cjs');
test('nomes inseguros não escapam do projeto e versões preservam bytes anteriores',async t=>{
  const {project}=await setup(t);
  await core.collectReferences(project,{acquire:async()=>capture({filename:'../../CON:fora.pdf'})});
  const before=await core.getReport(project);
  await core.collectReferences(project,{acquire:async()=>capture({bytes:Buffer.from('%PDF-1.4 segunda versão')})});
  const after=await core.getReport(project);
  assert.equal(after.materials.length,2);
  assert.notEqual(after.materials[0].path,after.materials[1].path);
  assert.equal(path.dirname(after.materials[0].path),path.join(project.directory,'data/cursos'));
  assert.equal((await fs.readFile(before.materials[0].path)).toString(),'%PDF-1.4\nMódulo FINAL');
});
test('falha externa nova não apaga cobertura anterior e erro não expõe segredos',async t=>{
  const {project}=await setup(t);
  await core.collectReferences(project,{acquire:async()=>capture()});
  await core.collectReferences(project,{acquire:async()=>{throw new Error('Bearer sensitive-token');}});
  const report=await core.getReport(project);
  assert.equal(report.coverage.integral,1);
  assert.equal(report.attempts.at(-1).status,'failed');
  assert(!JSON.stringify(report).includes('sensitive-token'));
});
test('falha de publicação interrompe lote, conserva revisão e deixa bytes órfãos recuperáveis',async t=>{
  const {project}=await setup(t);
  const original=fs.writeFile;
  let snapshots=0;
  const spy=mock.method(fs,'writeFile',async function(file,...args){
    if (String(file).endsWith('.tmp') && ++snapshots===2) throw Object.assign(new Error('Disco cheio'),{code:'ENOSPC'});
    return original.call(this,file,...args);
  });
  try { await assert.rejects(core.collectReferences(project,{acquire:async()=>capture()}),{code:'ENOSPC'}); }
  finally {spy.mock.restore();}
  const state=await readState(project);
  assert.equal(state.materials.length,0);
  assert.equal(state.attempts.length,0);
  assert.equal((await fs.readdir(path.join(project.directory,'data/cursos'))).length,1);
  await core.collectReferences(project,{acquire:async()=>capture()});
  assert.equal((await core.getReport(project)).materials.length,1);
});
test('dados manuais sem origem não resolvem pendência e arquivo não verificado a mantém',async t=>{
  const {root,project}=await setup(t);
  await core.collectReferences(project,{acquire:async ref=>({status:'pending_manual',reason:'Cadastro',actionUrl:ref.url,nextAction:'Baixar manualmente'})});
  const file=path.join(root,'local.pdf');await fs.writeFile(file,'%PDF-1.4 manual');
  await assert.rejects(core.importManual(project,{referenceId:'a',file}),{code:'INVALID_CAPTURE'});
  await core.importManual(project,{referenceId:'a',file,sourceUrl:'https://example.org/a',
    assessment:{completeness:'integral',reason:'Ainda não conferido',isSummary:false,checkedParts:['A'],missingParts:[],verified:false}});
  assert.equal((await core.getReport(project)).pending.length,1);
});
test('alteração posterior de bytes é detectada pelo relatório',async t=>{
  const {project}=await setup(t);
  await core.collectReferences(project,{acquire:async()=>capture()});
  const material=(await core.getReport(project)).materials[0];
  await fs.writeFile(material.path,'alterado');
  await assert.rejects(core.getReport(project),{code:'INTEGRITY_FAILED'});
});

test('acesso público revisto resolve falso bloqueio sem alegar integralidade; brochure continua pendente',async t=>{
  const {project,references}=await setup(t);
  await core.collectReferences(project,{acquire:async()=>({status:'pending_manual',reason:'Bloqueio anterior',actionUrl:references[0].url,nextAction:'Baixar'})});
  const partial=capture({bytes:Buffer.from('<h1>Curriculum parcial</h1>'),filename:'page.html',kind:'page',mediaType:'text/html',
    captureMode:'http_response',accessReviewed:true,assessment:undefined});
  await core.collectReferences(project,{acquire:async()=>partial});
  const publicReport=await core.getReport(project);
  assert.equal(publicReport.pending.length,0);assert.equal(publicReport.coverage.partial,1);assert.equal(publicReport.complete,false);
  const restriction={status:'pending_manual',reason:'Brochure requer e-mail',actionUrl:references[0].url,nextAction:'Baixar brochure'};
  await core.collectReferences(project,{acquire:async()=>({...partial,accessRestriction:restriction})});
  const final=await core.getReport(project);
  assert.equal(final.pending.length,1);assert.equal(final.materials.length,2);
  assert.equal(final.attempts.at(-1).status,'pending_manual');
});

test('importação manual sem verificação permanece parcial mesmo sem pendência anterior',async t=>{
  const {root,project}=await setup(t);
  const file=path.join(root,'manual.pdf');await fs.writeFile(file,'%PDF-1.4 manual');
  const assessment={completeness:'integral',reason:'Conteúdo alegado, ainda não verificado',isSummary:false,missingParts:[],checkedParts:['A']};
  await core.importManual(project,{referenceId:'a',file,sourceUrl:'https://example.org/a',assessment});
  const before=await core.getReport(project);
  assert.equal(before.coverage.integral,0);assert.equal(before.coverage.partial,1);assert.equal(before.complete,false);
  await core.importManual(project,{referenceId:'a',file,sourceUrl:'https://example.org/a',assessment:{...assessment,verified:true}});
  assert.equal((await core.getReport(project)).complete,true);
});
