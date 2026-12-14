'use strict';
const fs=require('node:fs/promises'),path=require('node:path'),os=require('node:os'),assert=require('node:assert/strict');
const {once}=require('node:events'),{chromium}=require('../123456789asd-Foward-Engineer/scripts/linkedin/node_modules/playwright');
const core=require('../lib/cursos/index.cjs'),learning=require('../lib/aprendizagem/service.cjs');
const {createPanelServer}=require('../lib/painel/server.cjs');
(async()=>{
 const root=await fs.mkdtemp(path.join(os.tmpdir(),'neostudy-learning-browser-')),evidence=path.resolve('.sdd/specs/004-programas-aprendizagem/evidence');
 await fs.mkdir(evidence,{recursive:true});
 const old=await core.createProject({root,name:'Programa existente'});
 let searches=0;
 const server=createPanelServer({root,researchSearch:async({prompt,onProgress})=>{
  searches++;await onProgress('Pesquisando fontes oficiais — fixture de teste');await new Promise(r=>setTimeout(r,1000));
  if(prompt.includes('falha'))throw new Error('Falha fictícia');
  return {queries:[prompt+' curso'],references:[{id:'fixture-ref-'+searches,name:'Curso encontrado fictício',provider:'Escola de teste',url:'https://example.org/curso',language:'pt',consultedAt:new Date().toISOString(),relationship:'unknown',relevance:'Referência fictícia de teste',prioritized:false,reputation:{state:'insufficient',explanation:'Fixture, sem reputação verificada',evidence:[]}}],limitations:['Fixture local; nenhuma busca externa real'],searchProven:true,evidence:Buffer.from('{"fixture":true}')};
 }});
 server.listen(0,'127.0.0.1');await once(server,'listening');
 const browser=await chromium.launch({headless:true}),page=await browser.newPage({viewport:{width:1440,height:1000},locale:'pt-BR',reducedMotion:'reduce'}),errors=[];
 page.on('pageerror',e=>errors.push(e.message));
 try{
  const origin='http://127.0.0.1:'+server.address().port;
  await page.goto(origin);await page.getByRole('heading',{name:'Programa existente',exact:true}).waitFor();
  assert(await page.locator('#home-view').isVisible());
  await page.locator('#learning-prompt').fill('Quero aprender engenharia de dados com foco em pipelines');
  await page.locator('#learning-name').fill('Engenharia de dados');
  await page.getByRole('button',{name:'Criar programa e pesquisar',exact:true}).click();
  await page.locator('#project-name').filter({hasText:'Engenharia de dados'}).waitFor();
  const id=new URL(page.url()).searchParams.get('project');assert(id&&id!==old.id);assert.equal(await page.locator('#project').inputValue(),id);
  await page.locator('#research-panel .research-request').waitFor();assert.match(await page.locator('#research-panel').innerText(),/Quero aprender engenharia de dados/);
  await page.reload();await page.getByRole('heading',{name:'Pesquisa inicial concluída',exact:true}).waitFor({timeout:15000});
  assert.equal(searches,1);assert.equal(await page.locator('.program-row').count(),1);
  assert.equal(await page.locator('#research-panel').getAttribute('aria-labelledby'),'research-title');
  assert.equal(await page.locator('#research-title').innerText(),'Pesquisa inicial concluída');
  await page.route('**/api/projects/*/research',async route=>{
   if(route.request().method()==='POST')await route.fulfill({status:503,contentType:'application/json',body:JSON.stringify({error:'Falha temporária fictícia'})});
   else await route.continue();
  });
  await page.getByRole('button',{name:'Pesquisar novamente',exact:true}).click();
  await page.getByRole('alert').filter({hasText:'Falha temporária fictícia'}).waitFor();
  assert(await page.getByRole('button',{name:'Pesquisar novamente',exact:true}).isEnabled());
  assert(await page.locator('#research-title').isVisible());
  await page.unroute('**/api/projects/*/research');

  await page.locator('#research-panel summary').click();assert.match(await page.locator('#research-panel').innerText(),/pipelines curso/);
  await page.getByRole('button',{name:'Meus programas de aprendizagem',exact:true}).click();
  assert.equal(await page.locator('.learning-row').count(),2);
  await page.locator('#learning-search').fill('Engenharia');assert.equal(await page.locator('.learning-row').count(),1);
  await page.locator('.learning-row').getByRole('button',{name:'Abrir programa',exact:true}).click();await page.getByRole('heading',{name:'Pesquisa inicial concluída',exact:true}).waitFor();
  await page.getByRole('button',{name:'Meus programas de aprendizagem',exact:true}).click();
  await page.locator('#learning-search').fill('');
  await page.locator('#learning-prompt').fill('Teste de falha do pesquisador');await page.locator('#learning-name').fill('Pesquisa com falha');
  await page.getByRole('button',{name:'Criar programa e pesquisar',exact:true}).click();
  await page.getByRole('heading',{name:'A pesquisa não foi concluída',exact:true}).waitFor({timeout:15000});
  assert.match(await page.locator('#research-panel').innerText(),/preservados/);
  await page.getByRole('button',{name:'Meus programas de aprendizagem',exact:true}).click();
  await page.evaluate(()=>window.scrollTo(0,0));await page.screenshot({path:path.join(evidence,'home-desktop.png'),fullPage:true});
  await page.setViewportSize({width:390,height:844});await page.screenshot({path:path.join(evidence,'home-mobile.png'),fullPage:true});assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  await page.locator('.learning-row').filter({hasText:'Engenharia de dados'}).getByRole('button',{name:'Abrir programa'}).click();
  await page.getByRole('heading',{name:'Pesquisa inicial concluída',exact:true}).waitFor();await page.screenshot({path:path.join(evidence,'program-mobile.png'),fullPage:true});assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  const report=await learning.getResearch(await core.openProject({root,id}));assert.equal(report.prompt,'Quero aprender engenharia de dados com foco em pipelines');assert.equal(report.runs.length,1);assert.equal(report.status,'completed');
  assert.deepEqual(errors,[]);
  await fs.writeFile(path.join(evidence,'browser.json'),JSON.stringify({at:new Date().toISOString(),mode:'isolated fixture; no external search',accessibleResearchName:true,retryErrorPreservesPanel:true,creation:true,naturalTextPreserved:true,autoSearchOnce:true,reload:true,projectList:true,projectSearch:true,openRelatedResearch:true,failure:true,desktop:true,mobile:true,noHorizontalOverflow:true,pageErrors:errors},null,2));
  console.log('Learning browser PASS: create -> async research -> reload -> list -> related research; failure, desktop/mobile.');
 }finally{await browser.close();await server.researchWorker.idle();await new Promise(resolve=>server.close(resolve));const real=await fs.realpath(root);assert(path.dirname(real).toLowerCase()===(await fs.realpath(os.tmpdir())).toLowerCase()&&path.basename(real).startsWith('neostudy-learning-browser-'));await fs.rm(real,{recursive:true});}
})().catch(e=>{console.error(e);process.exitCode=1;});
