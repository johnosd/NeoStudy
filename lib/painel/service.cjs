'use strict';
const path=require('node:path');
const fs=require('node:fs/promises');
const {createHash,randomUUID}=require('node:crypto');
const core=require('../cursos/index.cjs');
const {safePath,readState,withWriter,publish,error,UUID}=require('../cursos/store.cjs');
const {persistMaterial}=require('../cursos/materials.cjs');
const {url}=require('../cursos/references.cjs');
const MAX_FILE_BYTES=25*1024*1024;
const labels={verified:'Ementa verificada',documento_conferido:'Documento conferido',partial:'Conteúdo parcial',insufficient:'Conteúdo insuficiente',acesso_pendente:'Acesso pendente',not_evaluated:'Não avaliado'};
async function optionalJSON(project,relative) {
 try{return JSON.parse(await fs.readFile(await safePath(project.directory,relative),'utf8'));}
 catch(e){if(e.code==='ENOENT')return null;throw e;}
}
async function listProjects(root) {
 const projects=[],warnings=[];
 for(const entry of await fs.readdir(root,{withFileTypes:true})) {
  if(!entry.isDirectory()||!UUID.test(entry.name.slice(0,36)))continue;
  const id=entry.name.slice(0,36);
  try{
   const p=await core.openProject({root,id}),state=await readState(p);
   let historical=false;
   try{await fs.stat(await safePath(p.directory,'COLECAO-HISTORICA.md'));historical=true;}catch(e){if(e.code!=='ENOENT')throw e;}
   projects.push({...p,referenceCount:state.references.length,historical,learning:require('../aprendizagem/service.cjs').describe(state)});
  }catch(e){warnings.push({id,message:'Coleção não pôde ser aberta: '+(e.code||'erro de leitura')});}
 }
 let marker='';
 try{marker=await fs.readFile(path.join(root,'COLETA-ATUAL.md'),'utf8');}catch(e){if(e.code!=='ENOENT')throw e;}
 const current=projects.find(p=>marker.includes(p.id));
 projects.sort((a,b)=>Number(b.id===current?.id)-Number(a.id===current?.id)||Number(a.historical)-Number(b.historical)||b.referenceCount-a.referenceCount);
 return {projects,defaultProjectId:current?.id||projects[0]?.id||null,warnings};
}
async function editorial(project,ref,run,state) {
 const review=await optionalJSON(project,'programas/'+ref.id+'/qualidade.json');
 if(!review)return null;
 if(!run||review.referenceId!==ref.id||review.runId!==run.id)return {stale:true};
 const originals=review.originals||[];
 if(!originals.length||originals.some(o=>!state.materials.some(m=>m.id===o.id&&m.referenceId===ref.id&&m.sha256===o.sha256)))return {stale:true};
 return review;
}
function pendingFor(ref,run,state) {
 const items=[];
 const attempts=state.attempts.filter(a=>a.referenceId===ref.id);
 // Later successful automatic acquisitions supersede earlier automatic transport failures.
 const lastAutomaticSuccess=attempts.filter(a=>a.method==='automatic'&&a.status==='obtained').at(-1)?.finishedAt;
 for(const a of attempts) {
  if(!['pending_manual','unavailable','failed'].includes(a.status))continue;
  if(a.status!=='pending_manual'&&lastAutomaticSuccess&&a.finishedAt<lastAutomaticSuccess)continue;
  if(run?.finishedAt&&a.finishedAt<run.finishedAt&&a.status!=='pending_manual')continue;
  items.push({type:a.status,reason:a.reason,url:a.actionUrl||ref.url,nextAction:a.nextAction||'Consultar a fonte e obter o material manualmente.',origin:'attempt'});
 }
 for(const g of run?.gaps||[])items.push({type:'gap',reason:g.reason,url:url(g.url)?g.url:ref.url,nextAction:g.nextAction||'Conferir a fonte e incorporar o material disponível.',origin:'curriculum'});
 for(const p of run?.pages||[])if(p.accessStatus&&p.accessStatus!=='obtained'&&p.accessStatus!=='ok'&&p.accessStatus!=='available')
  if(/blocked|failed|unavailable|pending|denied/i.test(p.accessStatus))items.push({type:'access',reason:'Acesso à fonte: '+p.accessStatus,url:p.sourceUrl||p.url||ref.url,nextAction:'Abrir a fonte para avaliar uma obtenção manual.',origin:'curriculum'});
 return items.filter((v,i,a)=>a.findIndex(x=>x.reason===v.reason&&x.url===v.url)===i);
}
async function projection(project,state,ref) {
 const run=state.curriculumRuns?.filter(r=>r.referenceId===ref.id).at(-1);
 const review=await editorial(project,ref,run,state);
 const usable=review&&!review.stale;
 let status=usable&&labels[review.displayStatus]?review.displayStatus:run?.status||'not_evaluated';
 if(!usable&&run&&status==='insufficient'&&run.pages?.length&&run.pages.every(p=>['failed','blocked','unavailable','pending_manual'].includes(p.accessStatus)))status='acesso_pendente';
 const materials=state.materials.filter(m=>m.referenceId===ref.id);
 const pending=pendingFor(ref,run,state);
 const modules=run?.courses?.reduce((n,c)=>n+(c.modules?.length||0),0)||0;
 const topics=run?.courses?.reduce((n,c)=>n+(c.modules||[]).reduce((s,m)=>s+(m.topics?.length||0),0),0)||0;
 return {id:ref.id,name:ref.name,provider:ref.provider,language:ref.language,url:ref.url,status,label:labels[status]||'Não avaliado',
  description:usable?review.description:run?'Cobertura baseada na última avaliação curricular.':'Programa cadastrado; conteúdo curricular ainda não avaliado.',
  automaticStatus:run?.status||'not_evaluated',modules:usable?review.modules:modules,topics:usable?review.topics:topics,
  materialCount:materials.length,originalCount:materials.filter(m=>!m.derivedFrom).length,
  awaitingReview:materials.filter(m=>m.method==='manual'&&!m.assessment?.verified&&!m.derivedFrom).length,
  pendingCount:pending.length,consultedAt:ref.consultedAt,runId:run?.id||null,reviewStale:!!review?.stale,
  pending,review:usable?review:null,run,materials};
}
function summary(p) {
 const {pending,review,run,materials,...rest}=p;return rest;
}
async function getDashboard(project) {
 const state=await readState(project);
 const full=await Promise.all(state.references.map(ref=>projection(project,state,ref)));
 const programs=full.map(summary);
 const counts={total:programs.length,materials:state.materials.length,pendingPrograms:programs.filter(p=>p.pendingCount).length,awaitingReview:programs.reduce((n,p)=>n+p.awaitingReview,0)};
 for(const key of Object.keys(labels))counts[key]=programs.filter(p=>p.status===key).length;
 return {project,revision:state.revision,writtenAt:state.writtenAt,programs,counts};
}
async function readMaterial(project,id) {
 const state=await readState(project),material=state.materials.find(m=>m.id===id);
 if(!material)throw error('NOT_FOUND','Arquivo não encontrado nesta coleção.');
 const bytes=await fs.readFile(await safePath(project.directory,material.relativePath));
 if(bytes.length!==material.byteLength||createHash('sha256').update(bytes).digest('hex')!==material.sha256)
  throw error('INTEGRITY_FAILED','Falha de integridade: os bytes diferem do material registrado. Preserve o arquivo para inspeção.');
 return {material,bytes};
}
async function getProgram(project,id) {
 const state=await readState(project),ref=state.references.find(r=>r.id===id);
 if(!ref)throw error('NOT_FOUND','Programa não encontrado nesta coleção.');
 const p=await projection(project,state,ref);
 const evidenceIds=new Set([...(p.review?.originals||[]).map(m=>m.id),...(p.run?.pages||[]).flatMap(page=>page.materialIds||[page.materialId]).filter(Boolean)]);
 // Curated sources deliberately exclude unrelated captures from the initial crawl.
 if(p.review?.originals?.length){evidenceIds.clear();for(const m of p.review.originals)evidenceIds.add(m.id);}
 const syllabusId=p.review?.documentReview?.derivative?.id||p.run?.derivedMaterialId;
 let syllabus=null,syllabusError=null;
 if(syllabusId) {
  const m=p.materials.find(m=>m.id===syllabusId&&m.derivedFrom);
  if(m)try {
   const read=await readMaterial(project,m.id);
   syllabus={text:read.bytes.toString('utf8'),materialId:m.id,sourceUrl:m.sourceUrl,derived:true,title:'Ementa extraída da fonte'};
  }catch(e){syllabusError=e.code==='INTEGRITY_FAILED'?e.message:'Não foi possível ler a ementa preservada.';}
 }
 const materials=p.materials.map(m=>({...m,evidence:evidenceIds.has(m.id),historical:!m.derivedFrom&&m.method!=='manual'&&!evidenceIds.has(m.id)}));
 return {...summary(p),reference:ref,pending:p.pending,materials,syllabus,syllabusError,
  run:p.run?{id:p.run.id,status:p.run.status,finishedAt:p.run.finishedAt,expectedCourses:p.run.expectedCourses,verifiedCourses:p.run.verifiedCourses}:null,
  documentReview:p.review?.documentReview?{method:p.review.documentReview.method}:null,
  storage:{directory:project.directory,originals:'data/cursos/',snapshots:'state/'}};
}
function field(value,max=1000){return typeof value==='string'&&value.trim()&&value.length<=max?value.trim():null;}
async function addProgram(project,input={}) {
 const name=field(input.name),source=field(input.url,4000),relevance=field(input.relevance,4000);
 if(!name||!url(source)||!relevance)throw error('INVALID_REFERENCE','Informe nome, URL http(s) e motivo de relevância.');
 const ref={id:'manual-'+randomUUID(),name,provider:field(input.provider)||null,language:field(input.language,100)||null,url:source,
  consultedAt:new Date().toISOString(),relationship:'unknown',relevance,prioritized:false,
  reputation:{state:'insufficient',explanation:'Inclusão manual; reputação e adequação ainda não verificadas.',evidence:[]},links:[]};
 await core.recordSearch(project,{topic:project.name,queries:[],limitations:['Programa incluído manualmente pelo usuário; não representa pesquisa externa ou validação.'],references:[ref]});
 return ref;
}
async function importFile(project,input={}) {
 if(!field(input.filename,180)||/[<>:"/\\|?*\x00-\x1f]/.test(input.filename)||/^[. ]|[. ]$/.test(input.filename))
  throw error('INVALID_CAPTURE','Nome de arquivo inválido: envie somente o nome, sem caminho.');
 if(!url(input.sourceUrl))throw error('INVALID_CAPTURE','Informe a URL http(s) de origem do arquivo.');
 if(typeof input.base64!=='string'||!input.base64.length||input.base64.length>Math.ceil(MAX_FILE_BYTES/3)*4||input.base64.length%4!==0||!/^[A-Za-z0-9+/]*={0,2}$/.test(input.base64))
  throw error('INVALID_CAPTURE','Arquivo inválido ou acima do limite de 25 MiB.');
 const bytes=Buffer.from(input.base64,'base64');
 if(!bytes.length||bytes.length>MAX_FILE_BYTES||bytes.toString('base64')!==input.base64)throw error('INVALID_CAPTURE','Arquivo vazio, inválido ou acima de 25 MiB.');
 const note=field(input.note,4000);
 return withWriter(project,async p=>{
  const state=await readState(p),ref=state.references.find(r=>r.id===input.referenceId);
  if(!ref)throw error('NOT_FOUND','Programa não encontrado nesta coleção.');
  const material=await persistMaterial(p,state,ref,{bytes,filename:input.filename,sourceUrl:input.sourceUrl,
   obtainedAt:new Date().toISOString(),kind:'file',mediaType:/\.pdf$/i.test(input.filename)?'application/pdf':'application/octet-stream',
   assessment:{completeness:'partial',verified:false,isSummary:false,reason:'Importado pelo painel; conferência curricular pendente.'+(note?' Observação: '+note:''),
    checkedParts:[],missingParts:['Verificação manual pendente']}},'manual');
  state.attempts.push({id:randomUUID(),referenceId:ref.id,method:'manual',status:'obtained',startedAt:material.obtainedAt,finishedAt:material.obtainedAt,materialId:material.id,reason:material.assessment.reason});
  if(!state.collections.some(c=>c.referenceIds.includes(ref.id)))state.collections.push({id:randomUUID(),createdAt:material.obtainedAt,referenceIds:[ref.id],selection:'explicit'});
  await publish(p,state);
  return {material,verified:false};
 });
}
module.exports={MAX_FILE_BYTES,labels,listProjects,getDashboard,getProgram,addProgram,importFile,readMaterial};
