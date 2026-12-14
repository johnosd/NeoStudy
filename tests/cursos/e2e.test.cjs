'use strict';
const {test}=require('node:test');
const assert=require('node:assert/strict');
const {spawnSync}=require('node:child_process');
const {fs,path,setup}=require('./helpers.cjs');
const cli=path.resolve(__dirname,'../../scripts/cursos.cjs');
function run(args,expected=0) {
  const result=spawnSync(process.execPath,[cli,...args],{encoding:'utf8'});
  assert.equal(result.status,expected,result.stderr||result.stdout);
  return JSON.parse(result.stdout);
}
test('E2E local fictício: pesquisa, captura, falha, relatório e importação manual em nova sessão',async t=>{
  const {root,project,references}=await setup(t,['a','b']);
  const args=['--root',root,'--id',project.id];
  const search=path.join(root,'search.json');
  await fs.writeFile(search,JSON.stringify({topic:'Curso',queries:['consulta fictícia'],limitations:['Fixture, sem rede externa'],references}));
  run(['search',...args,'--input',search]);
  const html=path.join(root,'page.html');await fs.writeFile(html,'<h1>Programa fictício</h1><p>INÍCIO</p><p>FINAL</p>');
  const assessment={completeness:'integral',reason:'Fixture verificada',isSummary:false,checkedParts:['INÍCIO','FINAL'],missingParts:[]};
  const input=path.join(root,'collect.json');await fs.writeFile(input,JSON.stringify({
    referenceIds:['a','b'],sources:[{referenceId:'a',mode:'capture',file:html,metadata:{
      kind:'page',mediaType:'text/html',sourceUrl:'https://example.org/a',obtainedAt:new Date().toISOString(),captureMode:'rendered_dom',assessment,
    }}]}));
  const collected=run(['collect',...args,'--input',input],2);
  assert.equal(collected.coverage.integral,1);assert.equal(collected.coverage.failed,1);
  const oldBytes=await fs.readFile(collected.materials[0].path);
  const pdf=path.join(root,'manual.pdf');await fs.writeFile(pdf,'%PDF-1.4\nFINAL manual fictício');
  const assessmentPath=path.join(root,'assessment.json');
  await fs.writeFile(assessmentPath,JSON.stringify({...assessment,verified:true}));
  const imported=run(['import-manual',...args,'--reference','b','--file',pdf,'--source-url','https://example.org/b','--assessment',assessmentPath]);
  assert.equal(imported.complete,true);assert.equal(imported.materials.length,2);
  const resumed=run(['resume',...args]);assert.equal(resumed.id,project.id);
  const report=run(['report',...args]);
  assert.deepEqual(await fs.readFile(report.materials[0].path),oldBytes);
  assert.equal(report.materials[1].method,'manual');
});
