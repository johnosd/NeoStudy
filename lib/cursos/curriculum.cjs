'use strict';
const {randomUUID,createHash}=require('node:crypto');
const {fs,path,error,validateProject,withWriter,readState,publish,safePath}=require('./store.cjs');
const {persistMaterial}=require('./materials.cjs');
const norm=s=>String(s||'').normalize('NFC').replace(/\s+/g,' ').trim();
const decode=s=>String(s).replace(/&#x([0-9a-f]+);/gi,(_,n)=>String.fromCodePoint(parseInt(n,16)))
 .replace(/&#(\d+);/g,(_,n)=>String.fromCodePoint(Number(n))).replace(/&nbsp;/g,' ').replace(/&amp;/g,'&')
 .replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&quot;/g,'"').replace(/&#39;|&apos;/g,"'");
function canonical(value,base) {
 const u=new URL(value,base);u.hash='';
 if(u.protocol!=='https:'||u.username||u.password) throw error('INVALID_SOURCE_URL','URL curricular exige HTTPS sem credenciais.');
 return u.href;
}
function gap(url,reason,nextAction='Revisar a fonte e obter a parte faltante; incorporar o arquivo ou repetir a captura.') {return {url,reason,nextAction};}
function evaluateCurriculum(page) {
 const modules=[],gaps=[];
 for(const item of Array.isArray(page?.modules)?page.modules:[]) {
  if(item?.scope!=='curriculum'||!norm(item.title)) continue;
  const topics=Array.isArray(item.topics)?item.topics.filter(t=>typeof t==='string'&&norm(t)): [];
  const capture=item.captureIndex? page.captures?.[item.captureIndex-1]:page;
  const text=norm(capture?.contentText);
  const raw=norm(decode((capture?.html||'').replace(/<[^>]*>/g,' ')));
  const evidence=norm(item.title);
  const found=!!norm(item.locator)&&text.includes(evidence)&&raw.includes(evidence);
  const validTopics=topics.filter(t=>text.includes(norm(t))&&raw.includes(norm(t)));
  const verified=found&&topics.length>0&&validTopics.length===topics.length;
  modules.push({...item,title:norm(item.title),topics:validTopics,verified});
  if(!verified) gaps.push('Módulo "'+norm(item.title)+'": título ou tópicos não comprovados no original; revisão necessária.');
 }
 const status=modules.length===0?'insufficient':
  modules.every(m=>m.verified)&&page.enumerationComplete===true&&!(page.diagnostics||[]).length?'verified':'partial';
 if(status==='insufficient')gaps.push('Conteúdo programático não identificado; arquivo pode conter somente descrição comercial ou layout não suportado.');
 if(modules.length&&page.enumerationComplete!==true)gaps.push('Enumeração/expansão das seções não comprovada.');
 gaps.push(...(page.diagnostics||[]).map(String));
 return {status,modules,gaps};
}
function render(run) {
 const label={verified:'verificada em relação à publicação',partial:'parcial',insufficient:'insuficiente',not_evaluated:'não avaliada'};
 const lines=['# Conteúdo programático — '+(run.referenceName||run.referenceId),'',
  'Avaliação curricular: **'+label[run.status]+'**.',
  'Execução: '+run.id+' · '+run.startedAt,'',
  'Cursos verificados: '+run.verifiedCourses+' / '+(run.expectedCourses??'total desconhecido')+'.',
  'Arquivo preservado não comprova, por si só, conteúdo programático.',''];
 for(const course of run.courses) {
  lines.push('## '+course.title,'','Fonte: '+course.url,'','Situação: '+label[course.status]+'.','');
  for(const m of course.modules) {
   lines.push('### '+m.title,'','Evidência: ['+path.basename(m.originalPath||'original')+'](<'+m.originalPath+'>) · '+m.sourceUrl+' · seção: '+m.locator,
    'Conferência: '+(m.verified?'título e tópicos localizados':'incompleta')+'.','');
   if(m.topics.length) lines.push(...m.topics.map(t=>'- '+t),'');
   else lines.push('Tópicos não obtidos nesta seção.','');
  }
 }
 lines.push('## Lacunas e próximas ações','');
 if(!run.gaps.length) lines.push('Nenhuma lacuna identificada no escopo das partes publicadas verificadas.');
 else for(const g of run.gaps) lines.push('- '+g.reason+' Fonte: '+g.url+' Próximo passo: '+g.nextAction);
 lines.push('','## Fontes e relações','',...run.links.map(l=>'- '+l.kind+': '+l.url+' ← '+l.parentUrl+' · '+l.status+(l.reason?' · '+l.reason:'')),'',
  '## Originais preservados','',...run.pages.filter(p=>p.originalPath).map(p=>'- ['+p.title+'](<'+p.originalPath+'>) — '+p.url+' · acesso: '+p.accessStatus),'');
 return lines.join('\n');
}
function aggregate(run) {
 const components=new Set(run.links.filter(l=>l.kind==='component').map(l=>l.url));
 const useful=run.pages.filter(p=>p.modules?.length);
 const chosen=components.size?[...components].map(u=>run.pages.find(p=>p.url===u)||{url:u,title:run.links.find(l=>l.url===u)?.text||u,evaluation:'insufficient',modules:[]}):useful;
 run.courses=chosen.map(p=>({title:p.title||p.url,url:p.url,status:p.evaluation||'insufficient',modules:p.modules||[]}));
 run.verifiedCourses=run.courses.filter(c=>c.status==='verified').length;
 run.expectedCourses=run.declaredCourseCount||(!components.size&&run.pages[0]?.modules?.length?1:null);
 const known=run.expectedCourses!==null&&run.expectedCourses===run.courses.length;
 run.status=run.courses.length&&known&&run.verifiedCourses===run.expectedCourses&&!run.gaps.length?'verified':
  useful.length?'partial':'insufficient';
 run.markdown=render(run);
}
async function collectCurriculum(project,{referenceId,acquirePage,allowedHosts,maxPages=12,maxDepth=3}={}) {
 project=await validateProject(project);
 if(typeof acquirePage!=='function'||!Number.isInteger(maxPages)||maxPages<1||maxPages>100||
  !Number.isInteger(maxDepth)||maxDepth<0||maxDepth>10)throw error('INVALID_ACQUISITION','Adaptador ou limites curriculares inválidos.');
 const state=await readState(project),ref=state.references.find(r=>r.id===referenceId);
 if(!ref)throw error('INVALID_REFERENCE','Referência curricular inexistente.');
 const start=canonical(ref.url);
 const hosts=allowedHosts??[new URL(start).hostname];
 if(!Array.isArray(hosts)||!hosts.length||hosts.some(h=>typeof h!=='string'||h!==h.toLowerCase()||/[/:\s*]/.test(h)))
  throw error('INVALID_ACQUISITION','Informe hosts exatos sem protocolo, porta ou curingas.');
 const run={id:randomUUID(),referenceId,referenceName:ref.name,startedAt:new Date().toISOString(),
  limits:{maxPages,maxDepth,allowedHosts:hosts},pages:[],links:[],gaps:[],courses:[],expectedCourses:null,verifiedCourses:0,status:'insufficient'};
 const save=async callback=>withWriter(project,async p=>{
  const latest=await readState(p);latest.curriculumRuns??=[];
  const at=latest.curriculumRuns.findIndex(r=>r.id===run.id);
  if(callback) await callback(p,latest);
  aggregate(run);
  if(at<0)latest.curriculumRuns.push(structuredClone(run));else latest.curriculumRuns[at]=structuredClone(run);
  await publish(p,latest);
 });
 await save();
 const queue=[{url:start,depth:0,parentUrl:null}],seen=new Set([start]);
 while(queue.length) {
  const task=queue.shift();
  const hostAllowed=hosts.includes(new URL(task.url).hostname);
  const blocked=!hostAllowed?'host fora do escopo autorizado':task.depth>maxDepth?'limite de profundidade atingido':
   run.pages.length>=maxPages?'limite de páginas atingido':null;
  const relation=run.links.filter(l=>l.url===task.url);
  if(blocked){run.gaps.push(gap(task.url,blocked));for(const l of relation){l.status='not_visited';l.reason=blocked;}await save();continue;}
  let capture;
  try {capture=await acquirePage(task.url);}
  catch(e){capture={status:'failed',reason:'Falha de aquisição ('+(/^[A-Z0-9_]+$/.test(e.code||'')?e.code:'SOURCE_ERROR')+').'};}
  let actual;
  try{actual=canonical(capture?.sourceUrl||task.url);}catch{actual=task.url;capture={status:'failed',reason:'URL de resposta inválida.'};}
  if(!hosts.includes(new URL(actual).hostname))capture={status:'failed',reason:'Redirecionamento para host fora do escopo.'};
  const page={url:task.url,sourceUrl:actual,parentUrl:task.parentUrl,title:capture?.title||task.url,accessStatus:capture?.status||'failed',modules:[]};
  if(capture?.status!=='obtained'||!(typeof capture.html==='string'||Buffer.isBuffer(capture.bytes))) {
   const reason=capture?.reason||'Fonte não entregou conteúdo válido.';
   run.gaps.push(gap(task.url,reason,capture?.nextAction));page.evaluation='insufficient';run.pages.push(page);
   for(const l of relation){l.status=page.accessStatus;l.reason=reason;}await save();continue;
  }
  const ev=evaluateCurriculum(capture);page.evaluation=ev.status;
  if(Number.isInteger(capture.expectedCourseCount)&&capture.expectedCourseCount>0) {
   if(run.declaredCourseCount&&run.declaredCourseCount!==capture.expectedCourseCount)
    run.gaps.push(gap(task.url,'Fontes divergem sobre a quantidade de cursos; revisar a estrutura.'));
   run.declaredCourseCount=capture.expectedCourseCount;
  }
  const relevantLinks=(capture.links||[]).filter(l=>['component','outline','document'].includes(l.kind));
  if(ev.status!=='verified'&&(ev.modules.length||!relevantLinks.length))
   run.gaps.push(...ev.gaps.map(reason=>gap(task.url,reason)));
  await save(async(p,latest)=>{
   const assessment={completeness:'partial',reason:'Original preservado; avaliação curricular separada por partes.',
    isSummary:false,checkedParts:[capture.captureMode==='original_file'?'Arquivo público':'DOM público renderizado'],missingParts:ev.gaps.length?ev.gaps:['Cobertura curricular agregada em relatório separado']};
   const captures=[capture,...(capture.captures||[])],originals=[];
   for(let i=0;i<captures.length;i++){
    const c=captures[i],material=await persistMaterial(p,latest,ref,{
     bytes:Buffer.isBuffer(c.bytes)?c.bytes:Buffer.from(c.html||''),
     kind:c.kind||'page',mediaType:c.mediaType||'text/html',filename:c.filename||('curriculum-'+run.id+'-'+run.pages.length+'-'+i+'.html'),
     sourceUrl:actual,obtainedAt:capture.obtainedAt||new Date().toISOString(),captureMode:c.captureMode||'rendered_dom',assessment,
    },'automatic');
    originals.push(material);
   }
   page.materialId=originals[0].id;page.originalPath=await safePath(p.directory,originals[0].relativePath);
   page.materialIds=originals.map(m=>m.id);
   page.modules=ev.modules.map(m=>({...m,sourceUrl:actual,materialId:originals[m.captureIndex||0]?.id,
    originalPath:path.join(p.directory,originals[m.captureIndex||0]?.relativePath||originals[0].relativePath)}));
   run.pages.push(page);
   for(const l of relation)l.status='visited';
   for(const link of relevantLinks){
    let url;try{url=canonical(link.url,actual);}catch{run.gaps.push(gap(actual,'Link curricular inválido ou sem HTTPS: '+String(link.url)));continue;}
    if(url===start||run.links.some(l=>l.url===url&&l.kind===link.kind))continue;
    run.links.push({url,parentUrl:task.url,text:link.text||url,kind:link.kind,status:seen.has(url)?'visited':'queued'});
    if(!seen.has(url)){seen.add(url);queue.push({url,depth:task.depth+1,parentUrl:task.url});}
   }
  });
 }
 if(!run.expectedCourses)run.gaps.push(gap(start,'Total de componentes não comprovado; abrangência da formação não verificada.'));
 if(run.declaredCourseCount&&run.courses.length!==run.declaredCourseCount)
  run.gaps.push(gap(start,'Quantidade de componentes encontrados difere do total publicado ('+run.declaredCourseCount+').'));
 run.finishedAt=new Date().toISOString();
 await save(async(p,latest)=>{
  aggregate(run);
  const first=run.pages.find(p=>p.materialId);
  if(first) {
   const m=await persistMaterial(p,latest,ref,{bytes:Buffer.from(run.markdown),kind:'file',mediaType:'text/markdown',
    filename:'curriculo-'+referenceId+'-'+run.id+'.md',sourceUrl:start,obtainedAt:new Date().toISOString(),captureMode:'extracted_curriculum',
    derivedFrom:first.materialId,assessment:{completeness:'partial',reason:'Derivado curricular; situação e proveniência individuais no documento.',
     isSummary:false,checkedParts:['Módulos e tópicos rastreáveis'],missingParts:run.gaps.map(g=>g.reason)}},'automatic');
   run.derivedMaterialId=m.id;run.markdownPath=path.join(p.directory,m.relativePath);
  }
 });
 return getCurriculumReport(project,{referenceId});
}
async function getCurriculumReport(project,{referenceId}={}) {
 project=await validateProject(project);const state=await readState(project);
 if(!state.references.some(r=>r.id===referenceId))throw error('INVALID_REFERENCE','Referência inexistente.');
 const run=state.curriculumRuns?.filter(r=>r.referenceId===referenceId).at(-1);
 if(!run)return {referenceId,status:'not_evaluated',courses:[],pages:[],gaps:[gap(state.references.find(r=>r.id===referenceId).url,'Materiais sem avaliação curricular explícita.')],markdown:'Conteúdo curricular ainda não avaliado.'};
 const ids=new Set(run.pages.flatMap(p=>p.materialIds||[]));if(run.derivedMaterialId)ids.add(run.derivedMaterialId);
 for(const id of ids){
  const m=state.materials.find(m=>m.id===id);if(!m)throw error('CORRUPT_STATE','Evidência curricular sem material.');
  const bytes=await fs.readFile(await safePath(project.directory,m.relativePath));
  if(createHash('sha256').update(bytes).digest('hex')!==m.sha256||bytes.length!==m.byteLength)
   throw error('INTEGRITY_FAILED','Evidência curricular alterada.');
 }
 return structuredClone(run);
}
module.exports={collectCurriculum,getCurriculumReport,evaluateCurriculum};
