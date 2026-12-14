'use strict';
const {test}=require('node:test'),assert=require('node:assert/strict'),{once}=require('node:events');
const {setup,fs}=require('../cursos/helpers.cjs');
const learning=require('../../lib/aprendizagem/service.cjs');
const {createPanelServer}=require('../../lib/painel/server.cjs');
test('Duplo envio com requestId retorna o mesmo programa, inclusive nova chamada',async t=>{
 const {root}=await setup(t,[]),requestId=require('node:crypto').randomUUID();
 const input={root,prompt:'Curso reutilizável',requestId};
 const [a,b]=await Promise.all([learning.createLearningProgram(input),learning.createLearningProgram(input)]);
 assert.equal(a.project.id,b.project.id);
 const c=await learning.createLearningProgram(input);assert.equal(c.project.id,a.project.id);assert.equal((await fs.readdir(root)).length,2);
});
test('Sem resultados é distinto de falha; nova tentativa preserva ambos',async t=>{
 const {root}=await setup(t,[]),{project}=await learning.createLearningProgram({root,prompt:'Tema'});
 await learning.executeResearch(project,{search:async()=>({queries:['Tema curso'],references:[],limitations:['Nenhuma fonte adequada encontrada'],searchProven:true,evidence:Buffer.from('{}')})});
 assert.equal((await learning.getResearch(project)).status,'no_results');
 await learning.queueResearch(project);await learning.executeResearch(project,{search:async()=>{throw new Error('Provider unavailable');}});
 const state=await learning.getResearch(project);assert.equal(state.latest.status,'failed');assert.equal(state.runs[0].status,'no_results');
});
test('HTTP criação vincula pesquisa ao GUID e impede sobrescrever root pelo cliente',async t=>{
 const {root,references}=await setup(t,['a']);
 const server=createPanelServer({root,researchSearch:async()=>({queries:['Teste curso'],references,limitations:['Fixture'],searchProven:true,evidence:Buffer.from('fixture')})});
 server.listen(0,'127.0.0.1');await once(server,'listening');t.after(()=>new Promise(resolve=>server.close(resolve)));
 const origin='http://127.0.0.1:'+server.address().port,headers={Origin:origin,'X-NeoStudy':'local','Content-Type':'application/json'};
 const response=await fetch(origin+'/api/projects',{method:'POST',headers,body:JSON.stringify({root:'Z:/outside',prompt:'Quero aprender teste'})});
 assert.equal(response.status,202);const created=await response.json();assert.equal(created.project.root,root);
 await server.researchWorker.idle();
 const research=await (await fetch(origin+'/api/projects/'+created.project.id+'/research')).json();
 assert.equal(research.status,'completed');assert.deepEqual(research.latest.queries,['Teste curso']);
});
test('Mecanismo ausente recusa início sem fingir pesquisa nem criar projeto',async t=>{
 const {root}=await setup(t,[]),server=createPanelServer({root});server.listen(0,'127.0.0.1');await once(server,'listening');t.after(()=>new Promise(resolve=>server.close(resolve)));
 const origin='http://127.0.0.1:'+server.address().port;
 const response=await fetch(origin+'/api/projects',{method:'POST',headers:{Origin:origin,'X-NeoStudy':'local','Content-Type':'application/json'},body:JSON.stringify({prompt:'Tema'})});
 assert.equal(response.status,503);assert.equal((await fs.readdir(root)).length,1);
});

test('Execução ativa recusa nova tentativa; cancelamento preserva interrupção',async t=>{
 const {root}=await setup(t,[]),{project}=await learning.createLearningProgram({root,prompt:'Tema'});
 let started,release;const startedPromise=new Promise(r=>started=r),hold=new Promise(r=>release=r);
 const running=learning.executeResearch(project,{search:async()=>{started();await hold;throw Object.assign(new Error('Encerrado'),{code:'RESEARCH_INTERRUPTED'});}});
 await startedPromise;await assert.rejects(learning.queueResearch(project),e=>e.code==='PROJECT_BUSY');release();await running;
 assert.equal((await learning.getResearch(project)).status,'interrupted');
});
test('Evidência de pesquisa alterada é recusada pelo hash',async t=>{
 const {root}=await setup(t,[]),{project}=await learning.createLearningProgram({root,prompt:'Tema'});
 await learning.executeResearch(project,{search:async()=>({queries:['Tema'],references:[],limitations:[],searchProven:true,evidence:Buffer.from('original')})});
 const r=await learning.getResearch(project);await fs.writeFile(require('node:path').join(project.directory,r.latest.evidence.relativePath),'alterado');
 await assert.rejects(learning.readEvidence(project,r.latest.evidence.id),e=>e.code==='INTEGRITY_FAILED');
});

test('Inicialização de outro servidor não interrompe pesquisa de processo vivo',async t=>{
 const {root}=await setup(t,[]),{project}=await learning.createLearningProgram({root,prompt:'Pesquisa ativa'});
 assert.equal((await learning.recoverResearch(root,{skipLiveProcesses:true})).recovered,0);
 assert.equal((await learning.getResearch(project)).status,'queued');
 await learning.recoverResearch(root);
 assert.equal((await learning.getResearch(project)).status,'interrupted');
});