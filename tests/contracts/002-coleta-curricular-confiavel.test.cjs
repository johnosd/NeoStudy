'use strict';
const {test}=require('node:test');
const assert=require('node:assert/strict');
const {setup,fs}=require('../cursos/helpers.cjs');
const {evaluateCurriculum,collectCurriculum,getCurriculumReport}=require('../../lib/cursos/curriculum.cjs');
const start='https://example.org/a';
function page(url,extra={}) {
 return {status:'obtained',sourceUrl:url,obtainedAt:new Date().toISOString(),title:'Curso exemplo',
 html:'<main><h2>Ementa</h2><h3>Dados</h3><li>Validar fontes</li></main>',
 contentText:'Ementa Dados Validar fontes',modules:[{title:'Dados',topics:['Validar fontes'],locator:'main section',scope:'curriculum'}],
 links:[],enumerationComplete:true,...extra};
}
test('C01 FR-001/002: marketing, navegação e ementa vazia não comprovam currículo',()=>{
 assert.equal(evaluateCurriculum(page(start,{modules:[]})).status,'insufficient');
 assert.equal(evaluateCurriculum(page(start,{modules:[{title:'Curso',topics:['Comprar'],scope:'navigation'}]})).status,'insufficient');
 assert.equal(evaluateCurriculum(page(start,{modules:[{title:'Ementa',topics:[],scope:'curriculum'}]})).status,'partial');
});
test('C02 FR-003/005: itens exigem evidência e enumeração incompleta impede verificação',()=>{
 assert.equal(evaluateCurriculum(page(start)).status,'verified');
 assert.notEqual(evaluateCurriculum(page(start,{contentText:'Marketing'})).status,'verified');
 assert.equal(evaluateCurriculum(page(start,{enumerationComplete:false})).status,'partial');
});
test('C03 FR-004/008: descoberta deduplica fragmentos e registra links não percorridos',async t=>{
 const {project}=await setup(t);const visited=[];
 const result=await collectCurriculum(project,{referenceId:'a',maxPages:2,maxDepth:3,allowedHosts:['example.org'],acquirePage:async url=>{
  visited.push(url);return page(url,url===start?{modules:[],expectedCourseCount:2,links:[
   {url:start+'/one',text:'Curso um',kind:'component'},{url:start+'/one#x',text:'Repetido',kind:'component'},
   {url:start+'/two',text:'Curso dois',kind:'component'},{url:'https://other.example/course',text:'Curso externo',kind:'component'}]}:{});
 }});
 assert.equal(visited.length,2);assert.equal(new Set(visited).size,2);
 assert(result.gaps.some(g=>g.reason.includes('limite')));
 assert(result.gaps.some(g=>g.reason.includes('host')));
 assert.notEqual(result.status,'verified');
});
test('C04 FR-006/007 SC-005: componentes agregados, falha explícita e retomada sem perda',async t=>{
 const {project}=await setup(t);
 const result=await collectCurriculum(project,{referenceId:'a',allowedHosts:['example.org'],acquirePage:async url=>
  url===start?page(url,{modules:[],expectedCourseCount:2,links:[{url:start+'/one',text:'Um',kind:'component'},{url:start+'/two',text:'Dois',kind:'component'}]}):
  url.endsWith('two')?{status:'pending_manual',sourceUrl:url,reason:'Login exigido',nextAction:'Fornecer arquivo público/manual'}:page(url)});
 assert.equal(result.verifiedCourses,1);assert.equal(result.expectedCourses,2);assert.equal(result.status,'partial');
 const bytes=await fs.readFile(result.pages[0].originalPath);
 const resumed=await getCurriculumReport(project,{referenceId:'a'});
 assert.equal(resumed.id,result.id);assert.deepEqual(await fs.readFile(resumed.pages[0].originalPath),bytes);
 assert(resumed.gaps.every(g=>g.url&&g.reason&&g.nextAction));
});
test('C05 FR-009/011: legado sem avaliação explícita, depois leitura útil e proveniência',async t=>{
 const {project}=await setup(t);
 assert.equal((await getCurriculumReport(project,{referenceId:'a'})).status,'not_evaluated');
 const report=await collectCurriculum(project,{referenceId:'a',allowedHosts:['example.org'],acquirePage:async url=>page(url)});
 assert.equal(report.status,'verified');
 assert(report.markdown.includes('Validar fontes'));assert(report.markdown.includes(start));
 assert(report.courses[0].modules[0].materialId);
});
