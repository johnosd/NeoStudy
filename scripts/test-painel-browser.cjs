'use strict';
// Browser mutations use an isolated fictitious collection. Real collection is read-only.
const assert=require('node:assert/strict');
const fs=require('node:fs/promises');
const os=require('node:os');
const path=require('node:path');
const {once}=require('node:events');
const {chromium}=require('../123456789asd-Foward-Engineer/scripts/linkedin/node_modules/playwright');
const core=require('../lib/cursos/index.cjs');
const service=require('../lib/painel/service.cjs');
const {createPanelServer}=require('../lib/painel/server.cjs');
const evidence=path.resolve(__dirname,'../.sdd/specs/003-painel-cursos/evidence');
async function visible(page,selector){await page.locator(selector).waitFor({state:'visible'});}
(async()=>{
 await fs.mkdir(evidence,{recursive:true});await fs.mkdir(path.resolve('.impeccable/review'),{recursive:true});
 const root=await fs.mkdtemp(path.join(os.tmpdir(),'neostudy-panel-browser-'));
 const project=await core.createProject({root,name:'Coleção fictícia — E2E'});
 const ref={id:'fixture',name:'Programa fictício',provider:'Escola de teste',url:'https://example.org/program',language:'pt',consultedAt:new Date().toISOString(),relationship:'unknown',relevance:'Teste local isolado',prioritized:true,reputation:{state:'insufficient',explanation:'Fixture, sem reputação verificada',evidence:[]}};
 await core.recordSearch(project,{topic:'Teste',queries:[],limitations:['Fixture sem rede'],references:[ref]});
 await core.collectReferences(project,{acquire:async()=>({status:'pending_manual',reason:'E-mail necessário para obter o prospecto fictício.',actionUrl:'https://example.org/form',nextAction:'Baixar manualmente e importar.'})});
 const server=createPanelServer({root});server.listen(0,'127.0.0.1');await once(server,'listening');
 const origin='http://127.0.0.1:'+server.address().port;
 const browser=await chromium.launch({headless:true});
 const context=await browser.newContext({viewport:{width:1440,height:1000},locale:'pt-BR',reducedMotion:'reduce'});
 const page=await context.newPage(),errors=[];
 page.on('pageerror',e=>errors.push(e.message));
 try{
  let failDiscovery=true;
  await page.route('**/api/projects',async route=>{
   if(failDiscovery){failDiscovery=false;await route.fulfill({status:500,contentType:'application/json',body:JSON.stringify({error:'Falha inicial simulada'})});}
   else await route.continue();
  });
  await page.goto(origin+'/?project='+project.id);await page.getByText('Falha inicial simulada Tente Atualizar dados.',{exact:true}).waitFor();
  await page.getByRole('button',{name:'Atualizar dados',exact:true}).click();await visible(page,'#tab-syllabus');
  await page.unroute('**/api/projects');
  const later=await core.createProject({root,name:'Coleção criada após abertura'});
  await page.getByRole('button',{name:'Atualizar dados',exact:true}).click();
  await page.locator('#project option[value="'+later.id+'"]').waitFor({state:'attached'});
  assert.equal(await page.locator('#project').inputValue(),project.id);
  const emptyRoot=await fs.mkdtemp(path.join(root,'empty-'));
  const emptyServer=createPanelServer({root:emptyRoot});emptyServer.listen(0,'127.0.0.1');await once(emptyServer,'listening');
  const emptyPage=await context.newPage();
  try{
   await emptyPage.goto('http://127.0.0.1:'+emptyServer.address().port);
   await emptyPage.getByText(/Você ainda não criou um programa/).waitFor();
   const newProject=await core.createProject({root:emptyRoot,name:'Primeira coleção'});
   await emptyPage.getByRole('button',{name:'Atualizar programas',exact:true}).click();
   await emptyPage.getByRole('button',{name:'Abrir programa',exact:true}).click();
   await emptyPage.locator('#project option[value="'+newProject.id+'"]').waitFor({state:'attached'});
   assert.equal(await emptyPage.locator('#project').inputValue(),newProject.id);
   await emptyPage.getByRole('button',{name:'+ Incluir referência',exact:true}).waitFor();
   assert.equal(await emptyPage.locator('#add-button').isEnabled(),true);
  }finally{await emptyPage.close();await new Promise(resolve=>{emptyServer.close(resolve);emptyServer.closeAllConnections();});}

  await page.getByRole('tab',{name:/Pendências/}).click();await visible(page,'#tab-content .pending-row');
  assert.match(await page.locator('#tab-content').innerText(),/E-mail necessário/);
  await page.getByRole('button',{name:'Importar arquivo',exact:true}).click();
  await page.locator('#upload-form input[type=file]').setInputFiles({name:'prospecto-fixture.pdf',mimeType:'application/pdf',buffer:Buffer.from('%PDF-1.4\nfixture browser')});
  await page.getByRole('button',{name:'Importar e preservar arquivo'}).click();
  await visible(page,'#detail .file-row');
  assert.match(await page.locator('#detail').innerText(),/Aguardando conferência/);
  await page.reload();await visible(page,'#detail .file-row');assert.match(await page.locator('#detail').innerText(),/prospecto-fixture.pdf/);
  await page.getByRole('tab',{name:/Pendências/}).click();assert.match(await page.locator('#tab-content').innerText(),/E-mail necessário/);
  await page.getByRole('button',{name:'+ Incluir referência',exact:true}).click();
  await page.locator('#program-form [name=name]').fill('Programa manual de teste');
  await page.locator('#program-form [name=provider]').fill('Instituição de teste');
  await page.locator('#program-form [name=url]').fill('https://example.org/manual');
  await page.locator('#program-form [name=relevance]').fill('Verificar cadastro pela interface');
  await page.getByRole('button',{name:'Salvar referência',exact:true}).click();
  await page.locator('#detail > h2').filter({hasText:'Programa manual de teste'}).waitFor();
  assert.match(await page.locator('#detail').innerText(),/Não avaliado/);
  await page.reload();await visible(page,'#tab-syllabus');assert.equal(await page.locator('.program-row').count(),2);
  await page.getByRole('button',{name:'Como incluir materiais'}).click();assert.match(await page.locator('#guide').innerText(),/data\/cursos/);
  await page.getByRole('button',{name:'Voltar aos programas'}).click();
  await page.locator('#search').fill('não existe');assert.equal(await page.locator('.program-row').count(),0);
  assert.match(await page.locator('#detail').innerText(),/Ajuste/);
  const stored=await service.getProgram(project,'fixture');
  const manual=stored.materials.find(m=>m.method==='manual');
  const read=await service.readMaterial(project,manual.id);
  assert.equal(read.bytes.toString(),'%PDF-1.4\nfixture browser');
  assert.equal(stored.awaitingReview,1);assert.equal(stored.pending.length,1);
  // Read actual collection through another local server, no mutations.
  const actual=createPanelServer({root:path.resolve(__dirname,'..')});actual.listen(0,'127.0.0.1');await once(actual,'listening');
  try{
   const actualOrigin='http://127.0.0.1:'+actual.address().port;
   await page.goto(actualOrigin+'/?project='+(await service.listProjects(path.resolve(__dirname,'..'))).defaultProjectId);await visible(page,'#tab-syllabus');
   assert.equal(await page.locator('.program-row').count(),20);
   assert.match(await page.locator('#overview').innerText(),/7\s+ementas verificadas/);
   await page.locator('#search').fill('Data Science Academy');await page.locator('#detail > h2').filter({hasText:'Formação Forward'}).waitFor();
   await visible(page,'.syllabus');assert.match(await page.locator('.syllabus').innerText(),/RAG/);
   await page.locator('#search').fill('');await page.locator('#quality').selectOption('acesso_pendente');
   assert.equal(await page.locator('.program-row').count(),3);
   await page.locator('#quality').selectOption('');await page.locator('#search').fill('IIIT');
   await page.locator('#detail > h2').filter({hasText:/Executive|Forward/}).waitFor();await visible(page,'.syllabus');
   assert.match(await page.locator('#detail').innerText(),/Documento conferido/);
   await page.getByRole('tab',{name:/Arquivos/}).click();
   const pdf=page.locator('.file-row').filter({hasText:'.pdf'}).first();
   await pdf.waitFor();const downloadPromise=page.waitForEvent('download');await pdf.getByText('Baixar original',{exact:true}).click();const download=await downloadPromise;
   assert.match(download.suggestedFilename(),/\.pdf$/i);assert.equal(await download.failure(),null);
   await page.locator('#search').fill('');await page.locator('.program-row').filter({hasText:'Data Science Academy'}).click();await page.getByRole('tab',{name:'Ementa',exact:true}).click();await visible(page,'.syllabus');
   await page.evaluate(()=>window.scrollTo(0,0));await page.screenshot({path:path.resolve('.impeccable/review/desktop.png'),fullPage:true});
   await page.setViewportSize({width:390,height:844});
   await page.evaluate(()=>window.scrollTo(0,0));await page.screenshot({path:path.resolve('.impeccable/review/mobile.png'),fullPage:true});
   assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'Global mobile overflow');
   await page.getByRole('button',{name:'Importar arquivo',exact:true}).click();assert(await page.locator('#upload-form').isVisible());await page.getByRole('button',{name:'Cancelar',exact:true}).click();
   await fs.writeFile(path.join(evidence,'browser.json'),JSON.stringify({at:new Date().toISOString(),isolatedWorkflow:{initialFailureRecovery:true,newCollectionDiscovery:true,emptyCollectionRecovery:true,upload:true,reload:true,registration:true,manualPendingPreserved:true,bytesEqual:true,guide:true,empty:true},realReadOnly:{programs:20,accessPending:3,dsaSyllabus:true,iiitbDocument:true,pdfDownload:true,desktop:true,mobile:true,noGlobalOverflow:true},pageErrors:errors},null,2));
   assert.deepEqual(errors,[]);console.log('Browser E2E PASS: isolated registration/upload/resume; real 20 programs, syllabus, PDF download, desktop/mobile.');
  }finally{await new Promise(resolve=>{actual.close(resolve);actual.closeAllConnections();});}
 }finally{
  await context.close();await browser.close();await new Promise(resolve=>{server.close(resolve);server.closeAllConnections();});
  const resolved=await fs.realpath(root);assert(path.dirname(resolved).toLowerCase()===(await fs.realpath(os.tmpdir())).toLowerCase()&&path.basename(resolved).startsWith('neostudy-panel-browser-'));
  await fs.rm(resolved,{recursive:true});
 }
})().catch(e=>{console.error(e);process.exitCode=1;});
