'use strict';
const fs=require('node:fs/promises'),path=require('node:path'),{once}=require('node:events');
const {chromium}=require('../123456789asd-Foward-Engineer/scripts/linkedin/node_modules/playwright');
const {createPanelServer}=require('../lib/painel/server.cjs');
(async()=>{
 const out=path.resolve('.sdd/specs/004-programas-aprendizagem/evidence'),browser=await chromium.launch({headless:true}),page=await browser.newPage({viewport:{width:1440,height:1000},locale:'pt-BR',reducedMotion:'reduce'});
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 try{
  await page.goto('http://127.0.0.1:4317/');await page.locator('.learning-row').first().waitFor();
  if(await page.locator('#start-learning').isDisabled())throw new Error('Real engine not enabled');
  await page.screenshot({path:path.join(out,'home-real-desktop.png'),fullPage:true});
  await page.setViewportSize({width:390,height:844});await page.screenshot({path:path.join(out,'home-real-mobile.png'),fullPage:true});
  if(!await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))throw new Error('Home overflow');
  const info=await (await fetch('http://127.0.0.1:4317/api/projects')).json();
  await page.goto('http://127.0.0.1:4317/?project='+info.defaultProjectId);await page.locator('#tab-syllabus').waitFor();
  if(await page.locator('.program-row').count()!==20)throw new Error('Current collection differs');
  const report=JSON.parse(await fs.readFile(path.join(out,'real-research.json'),'utf8'));
  const server=createPanelServer({root:path.join(out,'real-workspace')});server.listen(0,'127.0.0.1');await once(server,'listening');
  try{
   await page.setViewportSize({width:1440,height:1000});await page.goto('http://127.0.0.1:'+server.address().port+'/?project='+report.projectId);
   await page.getByRole('heading',{name:'Pesquisa inicial concluída',exact:true}).waitFor();
   if(await page.locator('.program-row').count()!==7)throw new Error('Real result differs');
   await page.locator('#research-panel summary').click();
   await page.screenshot({path:path.join(out,'research-real-desktop.png'),fullPage:true});
   await page.setViewportSize({width:390,height:844});await page.screenshot({path:path.join(out,'research-real-mobile.png'),fullPage:true});
   if(!await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))throw new Error('Research overflow');
  }finally{await new Promise(resolve=>{server.close(resolve);server.closeAllConnections();});}
  if(errors.length)throw new Error(errors.join(';'));
  await fs.writeFile(path.join(out,'real-ui.json'),JSON.stringify({at:new Date().toISOString(),mode:'read-only; no new inference',engineEnabled:true,currentReferences:20,realResearchReferences:7,desktop:true,mobile:true,pageErrors:errors},null,2));
  console.log('Real UI PASS: active entry,20 old references,7 real research results, desktop/mobile; no new inference.');
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
