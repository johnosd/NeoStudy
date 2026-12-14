'use strict';
const {test}=require('node:test'),assert=require('node:assert/strict');
const {setup,fs,core}=require('./helpers.cjs');
const {evaluateCurriculum,collectCurriculum,getCurriculumReport}=require('../../lib/cursos/curriculum.cjs');
const source='https://example.org/a';
const captured=(url=source,extra={})=>({status:'obtained',sourceUrl:url,title:'Ementa fictícia',html:'<section><h3>Dados</h3><li>Fontes</li></section>',
 contentText:'Dados Fontes',modules:[{title:'Dados',topics:['Fontes'],scope:'curriculum',locator:'section'}],enumerationComplete:true,links:[],...extra});
test('currículo rejeita tópicos inventados e enumeração não comprovada',()=>{
 const e=evaluateCurriculum(captured(source,{modules:[{title:'Dados',topics:['Inventado'],scope:'curriculum',locator:'section'}]}));
 assert.equal(e.status,'partial');assert.deepEqual(e.modules[0].topics,[]);
});
test('evidência de painel distinto e caracteres escapados são verificáveis',()=>{
 const p=captured(source,{html:'<h1>Principal</h1>',contentText:'Principal',captures:[{html:'<h3>A &amp; B</h3><li>C &amp; D</li>',contentText:'A & B C & D'}],
  modules:[{title:'A & B',topics:['C & D'],scope:'curriculum',locator:'details',captureIndex:1}]});
 assert.equal(evaluateCurriculum(p).status,'verified');
});
test('formação sem total conhecido continua parcial apesar de um curso completo',async t=>{
 const {project}=await setup(t);
 const run=await collectCurriculum(project,{referenceId:'a',acquirePage:async url=>url===source?
  captured(url,{modules:[],links:[{url:source+'/course',kind:'component',text:'Componente'}]}):captured(url)});
 assert.equal(run.status,'partial');assert.equal(run.expectedCourses,null);
 assert(run.gaps.some(g=>g.reason.includes('Total')));
});
test('reexecução conserva originais e nova avaliação não herda verificação',async t=>{
 const {project}=await setup(t);
 const first=await collectCurriculum(project,{referenceId:'a',acquirePage:async url=>captured(url)});
 const bytes=await fs.readFile(first.pages[0].originalPath);
 const last=await collectCurriculum(project,{referenceId:'a',acquirePage:async url=>captured(url,{modules:[],enumerationComplete:false})});
 assert.equal(last.status,'insufficient');assert.notEqual(last.id,first.id);
 assert.deepEqual(await fs.readFile(first.pages[0].originalPath),bytes);
 const r=await core.getReport(project);assert.equal(r.curriculum[0].status,'insufficient');
});
test('evidência curricular alterada é detectada na retomada',async t=>{
 const {project}=await setup(t);
 const run=await collectCurriculum(project,{referenceId:'a',acquirePage:async url=>captured(url)});
 await fs.writeFile(run.pages[0].originalPath,'alterado');
 await assert.rejects(getCurriculumReport(project,{referenceId:'a'}),{code:'INTEGRITY_FAILED'});
});
test('falha de fonte, host e profundidade resultam em diagnósticos acionáveis',async t=>{
 const {project}=await setup(t);
 const run=await collectCurriculum(project,{referenceId:'a',maxDepth:0,acquirePage:async url=>captured(url,{links:[{url:source+'/next',kind:'outline',text:'Mais'}]})});
 assert.equal(run.status,'partial');assert(run.gaps.some(g=>g.reason.includes('profundidade')));
 assert(run.gaps.every(g=>g.url&&g.reason&&g.nextAction));
});
test('PDF sem extração mantém bytes e informa pendência sem afirmar ausência de currículo',async t=>{
 const {project}=await setup(t);
 const run=await collectCurriculum(project,{referenceId:'a',acquirePage:async url=>({status:'obtained',sourceUrl:url,
  bytes:Buffer.from('%PDF-1.4 imagem fictícia'),kind:'file',mediaType:'application/pdf',captureMode:'original_file',filename:'imagem.pdf',
  modules:[],links:[],enumerationComplete:false,diagnostics:['PDF preservado; OCR não executado, revisão necessária.']})});
 assert.equal(run.status,'insufficient');assert((await fs.readFile(run.pages[0].originalPath)).toString().startsWith('%PDF'));
 assert(run.gaps.some(g=>g.reason.includes('OCR')));
});
test('opções inválidas são rejeitadas antes de aquisição',async t=>{
 const {project}=await setup(t);let called=false;
 await assert.rejects(collectCurriculum(project,{referenceId:'a',maxPages:0,acquirePage:async()=>{called=true;}}),{code:'INVALID_ACQUISITION'});
 assert.equal(called,false);
});
