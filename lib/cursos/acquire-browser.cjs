'use strict';
const {error}=require('./store.cjs');
const {acquireHttp,validateDestination}=require('./acquire-http.cjs');
const {inspectCurriculumDOM}=require('./curriculum-dom.cjs');
async function captureBrowserPage(page,url,{maxExpansions=100,timeoutMs=45000}={}) {
 const response=await page.goto(url,{waitUntil:'domcontentloaded',timeout:timeoutMs});
 if(response?.status()===401||response?.status()===403)return {status:'pending_manual',sourceUrl:page.url(),reason:'Fonte bloqueou acesso público (HTTP '+response.status()+').',nextAction:'Fornecer o conteúdo obtido manualmente.'};
 if(response?.status()===404||response?.status()===410)return {status:'unavailable',sourceUrl:page.url(),reason:'Fonte indisponível (HTTP '+response.status()+').',nextAction:'Revisar URL oficial.'};
 if(response&&!response.ok())return {status:'failed',sourceUrl:page.url(),reason:'Resposta HTTP '+response.status()+'.',nextAction:'Tentar novamente após revisar a fonte.'};
 // Wait for public client-side course components; no infinite networkidle wait.
 await page.waitForFunction(()=>!document.querySelector('[data-node-type="course-contents"]')||
  document.querySelector('.lw-course-contents-chapter'),{},{timeout:Math.min(timeoutMs,15000)}).catch(()=>{});
 let initial=await page.evaluate(inspectCurriculumDOM);
 const auth=await page.evaluate(()=>({
  password:!!document.querySelector('input[type="password"]'),
  heading:document.querySelector('main h1,h1')?.textContent||document.title,
 }));
 if(!initial.modules.length&&auth.password&&/^\s*(login|sign in|entrar|acessar conta)\b/i.test(auth.heading))
  return {status:'pending_manual',sourceUrl:page.url(),reason:'Página de autenticação; ementa pública não obtida.',nextAction:'Fornecer o material baixado manualmente.'};
 const snapshots=[],merged=new Map(),diagnostics=[...initial.diagnostics];
 const remember=(state,captureIndex)=>{
  for(const m of state.modules) {
   const old=merged.get(m.locator);
   if(!old||m.topics.length>old.topics.length)merged.set(m.locator,{...m,captureIndex});
  }
 };
 const first={html:await page.content(),contentText:initial.contentText};
 remember(initial,0);
 let attempted=0;
 for(const target of initial.expansionTargets){
  if(target.expanded)continue;
  if(attempted>=maxExpansions){diagnostics.push('limite de expansões atingido; seções não verificadas.');break;}
  attempted++;
  try{
   await page.locator(target.selector).click({timeout:Math.min(timeoutMs,10000)});
   await page.waitForFunction(locator=>{
    const c=document.querySelector(locator);
    return c&&(c.matches('details')?c.open&&c.querySelectorAll('li').length>0:
      [...c.querySelectorAll('[data-testid="course-contents-unit-title"],.lw-course-contents-unit')].some(e=>e.textContent.trim()));
   },target.moduleLocator,{timeout:Math.min(timeoutMs,7000)});
   const inspected=await page.evaluate(inspectCurriculumDOM);
   const snapshot={html:await page.content(),contentText:inspected.contentText};
   snapshots.push(snapshot);remember(inspected,snapshots.length);
  }catch{diagnostics.push('Falha ao expandir/verificar seção: '+target.moduleLocator);}
 }
 const modules=[...merged.values()];
 // A page may have been loaded before asynchronous components were populated.
 const enumerationComplete=modules.length>0&&modules.every(m=>m.topics.length>0)&&!diagnostics.length&&
  initial.expansionTargets.length<=maxExpansions;
 return {status:'obtained',sourceUrl:page.url(),obtainedAt:new Date().toISOString(),
  title:initial.title,html:first.html,contentText:first.contentText,captures:snapshots,modules,
  links:initial.links,expectedCourseCount:initial.expectedCourseCount,enumerationComplete,diagnostics,
  captureMode:'rendered_dom'};
}
function publicCatalogRead(request,allowedHosts) {
 if(request.method()!=='POST')return false;
 const u=new URL(request.url());
 // LearnWorlds public catalogue query. No arbitrary POSTs or personal fields are accepted.
 if(u.protocol!=='https:'||!allowedHosts.includes(u.hostname)||u.pathname!=='/api/learner/products'||u.search)return false;
 const raw=request.postData()||'';if(raw.length>8192)return false;
 let data;try{data=JSON.parse(raw);}catch{return false;}
 const allowed=['ids','type','fields','enrichLearningPath','includeDripFeedInfo','offset','itemsPerPage','paginationType'];
 if(!data||Array.isArray(data)||Object.keys(data).some(k=>!allowed.includes(k)))return false;
 if(data.type!=='course'||typeof data.ids!=='string'||!/^[a-z0-9-]+$/.test(data.ids))return false;
 if(typeof data.fields!=='string'||!/^[a-zA-Z0-9_, ]+$/.test(data.fields))return false;
 if(Object.values(data).some(v=>!['string','number','boolean'].includes(typeof v)))return false;
 return true;
}
async function createBrowserAcquirer({playwrightModule,allowedHosts,timeoutMs=45000,maxExpansions=100}={}) {
 if(typeof playwrightModule!=='string'||!playwrightModule||!Array.isArray(allowedHosts)||!allowedHosts.length||
  !Number.isInteger(timeoutMs)||timeoutMs<1||!Number.isInteger(maxExpansions)||maxExpansions<1||maxExpansions>500)
  throw error('INVALID_ACQUISITION','Módulo Playwright, hosts e limites são obrigatórios/válidos.');
 const path=require('node:path');
 const {chromium}=require(path.resolve(playwrightModule));
 const browser=await chromium.launch({headless:true});
 const context=await browser.newContext({acceptDownloads:false,serviceWorkers:'block'});
 const networkGaps=[];
 await context.route('**/*',async route=>{
  const request=route.request(),u=new URL(request.url());
  // Pages may load public static assets; document navigation and all non-GET submissions are restricted.
  if(!['GET','HEAD'].includes(request.method())&&!publicCatalogRead(request,allowedHosts)){await route.abort();return;}
  if(request.isNavigationRequest()&&(!allowedHosts.includes(u.hostname)||u.protocol!=='https:')){await route.abort();return;}
  if(!['https:','data:','blob:'].includes(u.protocol)){await route.abort();return;}
  if(u.protocol==='https:')try{await validateDestination(u.href);}catch{networkGaps.push('Destino de rede não público recusado.');await route.abort();return;}
  await route.continue();
 });
 return {
  acquirePage:async url=>{
   await validateDestination(url);
   if(!allowedHosts.includes(new URL(url).hostname))throw error('INVALID_SOURCE_URL','Host fora do escopo.');
   if(/\.pdf(?:[?#]|$)/i.test(url)){
    const capture=await acquireHttp({url},{url,timeoutMs});
    if(capture.status!=='obtained')return {...capture,sourceUrl:url};
    return {...capture,modules:[],links:[],enumerationComplete:false,contentText:'',
     title:new URL(url).pathname.split('/').pop(),diagnostics:['PDF preservado; extração/revisão curricular específica pendente (OCR não executado).']};
   }
   const page=await context.newPage();
   try{return await captureBrowserPage(page,url,{timeoutMs,maxExpansions});}
   finally{await page.close();}
  },
  close:async()=>{await context.close();await browser.close();},
  networkGaps,
 };
}
module.exports={captureBrowserPage,createBrowserAcquirer,publicCatalogRead};
