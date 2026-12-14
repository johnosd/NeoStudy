'use strict';
const learning=require('./service.cjs');
const {error}=require('../cursos/store.cjs');
function createResearchWorker({search}={}){
 const queue=[],scheduled=new Set();let active=false;
 async function drain(){
  if(active)return;active=true;
  try{while(queue.length){const project=queue.shift();try{await learning.executeResearch(project,{search});}catch(e){console.error('Pesquisa não iniciada:',e.code||'RESEARCH_FAILED');}finally{scheduled.delete(project.id);}}}
  finally{active=false;}
 }
 return {
  available:typeof search==='function',
  enqueue(project){
   if(typeof search!=='function')throw error('ENGINE_UNAVAILABLE','A pesquisa automática ainda não está configurada. Seus programas existentes continuam disponíveis.');
   if(scheduled.has(project.id))return;
   scheduled.add(project.id);queue.push(project);setImmediate(drain);
  },
  async idle(){while(active||queue.length)await new Promise(resolve=>setTimeout(resolve,20));}
 };
}
module.exports={createResearchWorker};
