'use strict';
const fs=require('node:fs/promises'),path=require('node:path');
const {randomUUID,createHash}=require('node:crypto');
const core=require('../cursos/index.cjs');
const {validateReference}=require('../cursos/references.cjs');
const {withWriter,readState,publish,safePath,error,UUID}=require('../cursos/store.cjs');
const active=new Set(['queued','running']);
const requests=new Map();
const statusLabels={queued:'Na fila',running:'Pesquisando',completed:'Referências encontradas',no_results:'Sem resultados',failed:'Pesquisa com falha',interrupted:'Pesquisa interrompida',available:'Pesquisa disponível',draft:'Em criação'};
function clean(value,max){return typeof value==='string'&&value.trim()&&value.length<=max?value.trim():null;}
function describe(state){
 const run=state.researchRuns?.at(-1),status=run?.status||(state.references.length?'available':'draft');
 return {status,label:statusLabels[status]||status,stage:'Em criação',prompt:state.learningProgram?.prompt||null,createdAt:state.learningProgram?.createdAt||null,updatedAt:run?.finishedAt||run?.startedAt||state.writtenAt,runId:run?.id||null};
}
function newRun(prompt){return {id:randomUUID(),prompt,status:'queued',ownerPid:process.pid,createdAt:new Date().toISOString(),queries:[],referenceIds:[],limitations:[],progress:[]};}
async function createLearningProgram({root,prompt,name,requestId}={}){
 const original=clean(prompt,2000);
 if(!original)throw error('INVALID_PROMPT','Descreva o que você quer aprender, com até 2.000 caracteres.');
 if(name!==undefined&&!clean(name,200))throw error('INVALID_NAME','Informe um nome com até 200 caracteres ou deixe o campo de nome ausente.');
 if(requestId!==undefined&&!UUID.test(requestId))throw error('INVALID_REQUEST','Identificador de solicitação inválido.');
 const key=path.resolve(root)+'/'+requestId;
 if(requestId&&requests.has(key))return requests.get(key);
 const operation=(async()=>{
  if(requestId){
   for(const entry of await fs.readdir(root,{withFileTypes:true})){
    if(!entry.isDirectory()||!UUID.test(entry.name.slice(0,36)))continue;
    const p=await core.openProject({root,id:entry.name.slice(0,36)}),s=await readState(p);
    if(s.learningProgram?.requestId===requestId)return {project:p,run:s.researchRuns?.at(-1),replayed:true};
   }
  }
  const project=await core.createProject({root,name:clean(name,200)||original.slice(0,120)});
  return withWriter(project,async p=>{
   const s=await readState(p),run=newRun(original);
   s.learningProgram={prompt:original,createdAt:new Date().toISOString(),...(requestId?{requestId}:{})};
   s.researchRuns=[run];await publish(p,s);return {project:p,run,replayed:false};
  });
 })();
 if(requestId)requests.set(key,operation);
 try{return await operation;}finally{if(requestId)requests.delete(key);}
}
async function queueResearch(project){
 return withWriter(project,async p=>{
  const s=await readState(p);
  if(active.has(s.researchRuns?.at(-1)?.status))throw error('PROJECT_BUSY','Já existe pesquisa em andamento neste programa.');
  const run=newRun(s.learningProgram?.prompt||p.name);
  (s.researchRuns||=[]).push(run);await publish(p,s);return run;
 });
}
async function getResearch(project){
 const s=await readState(project);
 return {projectId:project.id,prompt:s.learningProgram?.prompt||null,...describe(s),runs:s.researchRuns||[],latest:s.researchRuns?.at(-1)||null,
  legacySearches:s.searches.map(x=>({id:x.id,createdAt:x.createdAt,topic:x.topic,queries:x.queries,limitations:x.limitations,referenceIds:x.references}))};
}
async function update(project,id,action){
 return withWriter(project,async p=>{
  const s=await readState(p),run=s.researchRuns?.find(r=>r.id===id);
  if(!run)throw error('NOT_FOUND','Execução de pesquisa não encontrada.');
  await action(run,s,p);await publish(p,s);return run;
 });
}
async function saveEvidence(p,bytes){
 if(!Buffer.isBuffer(bytes)||!bytes.length||bytes.length>20*1024*1024)throw error('INVALID_RESEARCH','Saída do pesquisador ausente ou acima de 20 MiB.');
 const directory=await safePath(p.directory,'data/pesquisas',true);await fs.mkdir(directory,{recursive:true});
 const id=randomUUID(),relativePath='data/pesquisas/'+id+'-pesquisa.json';
 await fs.writeFile(await safePath(p.directory,relativePath,true),bytes,{flag:'wx'});
 return {id,relativePath,sha256:createHash('sha256').update(bytes).digest('hex'),byteLength:bytes.length,obtainedAt:new Date().toISOString(),mediaType:'application/json'};
}
async function executeResearch(project,{search}={}){
 if(typeof search!=='function')throw error('INVALID_RESEARCH','Mecanismo de pesquisa não configurado.');
 const s=await readState(project),pending=s.researchRuns?.at(-1);
 if(!pending||pending.status!=='queued')throw error('PROJECT_BUSY','Não há pesquisa na fila para iniciar.');
 await update(project,pending.id,run=>{if(run.status!=='queued')throw error('PROJECT_BUSY','Pesquisa já iniciada.');run.status='running';run.startedAt=new Date().toISOString();});
 let result;
 try{
  result=await search({projectId:project.id,prompt:pending.prompt,onProgress:async message=>{
   if(!clean(message,500))return;
   try{await update(project,pending.id,run=>{if(run.status==='running')run.progress=[...(run.progress||[]).slice(-19),{at:new Date().toISOString(),message}];});}
   catch(e){if(e.code!=='PROJECT_BUSY')throw e;}
  }});
  if(!result||result.searchProven!==true||!Array.isArray(result.queries)||!result.queries.length||result.queries.some(q=>!clean(q,2000))||
   !Array.isArray(result.references)||result.references.length>30||!Array.isArray(result.limitations)||result.limitations.some(q=>!clean(q,4000)))
    throw error('SEARCH_NOT_PROVEN','O pesquisador não entregou prova de pesquisa externa e resultados válidos.');
  const references=result.references.map(validateReference);
  if(new Set(references.map(r=>r.id)).size!==references.length)throw error('INVALID_RESEARCH','IDs de referências duplicados.');
  await update(project,pending.id,async(run,state,p)=>{
   if(run.status!=='running')throw error('PROJECT_BUSY','Execução não está ativa.');
   run.evidence=await saveEvidence(p,result.evidence);
   const searchEntry={id:randomUUID(),createdAt:new Date().toISOString(),topic:pending.prompt,queries:result.queries,
    limitations:result.limitations,references:references.map(r=>r.id),referenceVersions:references};
   state.searches.push(searchEntry);
   for(const ref of references){const index=state.references.findIndex(r=>r.id===ref.id);if(index<0)state.references.push(ref);else state.references[index]=ref;}
   run.status=references.length?'completed':'no_results';run.queries=result.queries;run.referenceIds=references.map(r=>r.id);
   run.limitations=result.limitations;run.finishedAt=new Date().toISOString();
  });
 }catch(e){
  await update(project,pending.id,async(run,state,p)=>{
   run.status=e.code==='RESEARCH_INTERRUPTED'?'interrupted':'failed';run.finishedAt=new Date().toISOString();
   run.error={code:/^[A-Z0-9_]{1,60}$/.test(e.code||'')?e.code:'RESEARCH_FAILED',
    message:e.code==='RESEARCH_INTERRUPTED'?'A pesquisa foi interrompida ao encerrar o painel. Você pode iniciar uma nova tentativa.':e.code==='SEARCH_NOT_PROVEN'?e.message:e.code==='RESEARCH_AUTH'?'O pesquisador precisa de autenticação local. Verifique sua conexão e tente novamente.':'Não foi possível concluir a pesquisa. Os dados existentes foram preservados; tente novamente.'};
   const evidence=result?.evidence||e.evidence;
   if(Buffer.isBuffer(evidence)&&evidence.length&&evidence.length<=20*1024*1024)run.evidence=await saveEvidence(p,evidence);
   if(Array.isArray(result?.queries))run.queries=result.queries.filter(q=>clean(q,2000));
  });
 }
 return getResearch(project);
}
async function recoverResearch(root,{skipLiveProcesses=false}={}){
 let recovered=0;
 for(const entry of await fs.readdir(root,{withFileTypes:true})){
  if(!entry.isDirectory()||!UUID.test(entry.name.slice(0,36)))continue;
  const p=await core.openProject({root,id:entry.name.slice(0,36)}),s=await readState(p);
  const run=s.researchRuns?.at(-1);
  if(run&&active.has(run.status)){
   if(skipLiveProcesses&&Number.isInteger(run.ownerPid)){try{process.kill(run.ownerPid,0);continue;}catch(e){if(e.code!=='ESRCH')continue;}}
   await update(p,run.id,current=>{current.status='interrupted';current.finishedAt=new Date().toISOString();current.error={code:'PROCESS_RESTARTED',message:'A execução foi interrompida. Inicie uma nova pesquisa para continuar, preservando o histórico.'};});recovered++;}
 }
 return {recovered};
}
async function readEvidence(project,id){
 const s=await readState(project),material=s.researchRuns?.map(r=>r.evidence).find(e=>e?.id===id);
 if(!material)throw error('NOT_FOUND','Evidência de pesquisa não encontrada.');
 const bytes=await fs.readFile(await safePath(project.directory,material.relativePath));
 if(bytes.length!==material.byteLength||createHash('sha256').update(bytes).digest('hex')!==material.sha256)throw error('INTEGRITY_FAILED','Falha de integridade na evidência da pesquisa.');
 return {material,bytes};
}
module.exports={createLearningProgram,queueResearch,getResearch,executeResearch,recoverResearch,readEvidence,describe,statusLabels};
