'use strict';
const {test}=require('node:test'),assert=require('node:assert/strict');
const {chromium}=require('../../123456789asd-Foward-Engineer/scripts/linkedin/node_modules/playwright');
const {setup,core}=require('./helpers.cjs');
const {captureBrowserPage}=require('../../lib/cursos/acquire-browser.cjs');
const {inspectCurriculumDOM}=require('../../lib/cursos/curriculum-dom.cjs');
const {spawnSync}=require('node:child_process'),path=require('node:path');
async function browserFixture(t,html) {
 const browser=await chromium.launch({headless:true});t.after(()=>browser.close());
 const context=await browser.newContext();const page=await context.newPage();
 await page.route('https://example.org/**',route=>route.fulfill({status:200,contentType:'text/html; charset=utf-8',body:html}));
 return page;
}
test('DOM: menu, países e propaganda são excluídos; link curricular mantido',async t=>{
 const page=await browserFixture(t,'<title>Fixture</title><nav><a href="/course/lixo">Curso não relacionado</a></nav><main><h1>Formação</h1><p>4 cursos inclusos</p><a href="/trilha">Saiba mais</a><form><select><option>País inventado</option></select></form></main>');
 await page.goto('https://example.org/a');const e=await page.evaluate(inspectCurriculumDOM);
 assert.equal(e.modules.length,0);assert.equal(e.expectedCourseCount,4);assert.equal(e.links.length,1);
 assert(!e.contentText.includes('País inventado'));assert(!e.contentText.includes('não relacionado'));
});
test('DOM: ementa semântica inclui somente módulos/tópicos e rejeita título vazio',async t=>{
 const page=await browserFixture(t,'<main><section><h2>Ementa do Curso</h2><h3>Dados</h3><ul><li>Fontes</li></ul><h3>Entrega</h3><ul><li>Validação</li></ul></section></main>');
 const c=await captureBrowserPage(page,'https://example.org/a');
 assert.equal(c.modules.length,2);assert.equal(c.enumerationComplete,true);
 await page.setContent('<main><h2>Ementa do Curso</h2></main>');
 const e=await page.evaluate(inspectCurriculumDOM);assert.equal(e.modules.length,0);assert.equal(e.enumerationComplete,false);
});
test('E2E navegador fictício: acordeão fecha anterior; cada painel preserva evidência e CLI retoma',async t=>{
 const html='<title>Curso fictício</title><main><section><h2>Ementa do Curso</h2>'+
 ['Dados','Entrega'].map((title,i)=>'<div class="lw-course-contents-chapter"><h3 class="lw-course-contents-chapter-name" onclick="document.querySelectorAll(\'.lw-course-contents-units\').forEach(p=>p.style.display=\'none\');this.nextElementSibling.style.display=\'block\'">'+title+'</h3><div class="lw-course-contents-units" style="display:none"><span data-testid="course-contents-unit-title">Tópico '+i+'</span></div></div>').join('')+'</section></main>';
 const page=await browserFixture(t,html);const {project,root}=await setup(t);
 const run=await core.collectCurriculum(project,{referenceId:'a',acquirePage:url=>captureBrowserPage(page,url)});
 assert.equal(run.status,'verified');assert.equal(run.courses[0].modules.length,2);
 assert.notEqual(run.courses[0].modules[0].materialId,run.courses[0].modules[1].materialId);
 assert(run.markdown.includes('Tópico 0'));assert(run.markdown.includes('Tópico 1'));assert(!run.markdown.includes('onclick'));
 const r=spawnSync(process.execPath,[path.resolve(__dirname,'../../scripts/cursos.cjs'),'curriculum-report','--root',root,'--id',project.id,'--reference','a'],{encoding:'utf8'});
 assert.equal(r.status,0,r.stderr);assert.equal(JSON.parse(r.stdout).id,run.id);
});
test('limite de expansões deixa lacuna, sem converter seções fechadas em verificadas',async t=>{
 const page=await browserFixture(t,'<main><section><h2>Ementa</h2>'+['A','B'].map(t=>'<details><summary>'+t+'</summary><ul><li>Conteúdo '+t+'</li></ul></details>').join('')+'</section></main>');
 const c=await captureBrowserPage(page,'https://example.org/a',{maxExpansions:1});
 assert.equal(c.enumerationComplete,false);assert(c.diagnostics.some(g=>g.includes('limite')));
});
test('trilha ignora cursos opcionais e declara os componentes obrigatórios',async t=>{
 const page=await browserFixture(t,'<article><div class="entry-content"><p>dois cursos obrigatórios</p><p>1- <a href="/course/a">A</a></p><p>2- <a href="/course/b">B</a></p><p>Como bônus oferecemos</p><a href="/course/opcional">Extra</a></div><aside><a href="/course/related">Related</a></aside></article>');
 await page.goto('https://example.org/a');const c=await page.evaluate(inspectCurriculumDOM);
 assert.equal(c.expectedCourseCount,2);assert.equal(c.links.filter(l=>l.kind==='component').length,2);
});
