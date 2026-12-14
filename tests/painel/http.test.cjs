'use strict';
const {test}=require('node:test');
const assert=require('node:assert/strict');
const {once}=require('node:events');
const {setup,fs,path,capture}=require('../cursos/helpers.cjs');
const core=require('../../lib/cursos/index.cjs');
const service=require('../../lib/painel/service.cjs');
const {createPanelServer}=require('../../lib/painel/server.cjs');
async function serverFor(t){
 const fixture=await setup(t,['a']);
 const server=createPanelServer({root:fixture.root});server.listen(0,'127.0.0.1');await once(server,'listening');
 t.after(()=>new Promise(resolve=>server.close(resolve)));
 return {...fixture,server,origin:'http://127.0.0.1:'+server.address().port};
}
test('HTTP: consulta, cadastro e upload seguros preservam bytes entre requisições',async t=>{
 const {origin,project}=await serverFor(t),base=origin+'/api/projects/'+project.id;
 const headers={'Content-Type':'application/json',Origin:origin,'X-NeoStudy':'local'};
 assert.equal((await fetch(origin)).status,200);
 const created=await fetch(base+'/programs',{method:'POST',headers,body:JSON.stringify({name:'Manual via HTTP',url:'https://example.org/new',relevance:'Exemplo'})});
 assert.equal(created.status,201);const ref=await created.json();
 const bytes=Buffer.from('<html><script>alert(1)</script></html>');
 const imported=await fetch(base+'/import',{method:'POST',headers,body:JSON.stringify({referenceId:ref.id,filename:'original.html',sourceUrl:ref.url,base64:bytes.toString('base64')})});
 assert.equal(imported.status,201);const {material}=await imported.json();
 const file=await fetch(base+'/materials/'+material.id);
 assert(file.headers.get('content-disposition').startsWith('attachment;'));
 assert.equal(file.headers.get('content-type'),'application/octet-stream');
 assert.deepEqual(Buffer.from(await file.arrayBuffer()),bytes);
 const detail=await (await fetch(base+'/programs/'+ref.id)).json();
 assert.equal(detail.awaitingReview,1);assert.equal(detail.syllabus,null);
});
test('HTTP: recusa origem externa, host estranho, caminho arbitrário e corpo inválido',async t=>{
 const {origin,project}=await serverFor(t),base=origin+'/api/projects/'+project.id;
 assert.equal((await fetch(base+'/programs',{method:'POST',headers:{Origin:'https://example.org','X-NeoStudy':'local'}})).status,403);
 assert.equal((await fetch(base+'/programs',{method:'POST',headers:{Origin:origin}})).status,403);
 const badHost=await new Promise(resolve=>require('node:http').get(base,{headers:{Host:'evil.test'}},r=>{r.resume();resolve(r.statusCode);})); assert.equal(badHost,403);
 assert.equal((await fetch(base+'/materials/project.json')).status,404);
 assert.equal((await fetch(base+'/materials/..%2Fproject.json')).status,404);
 const malformed=await fetch(base+'/programs',{method:'POST',headers:{Origin:origin,'X-NeoStudy':'local','Content-Type':'application/json'},body:'{broken'});
 assert.equal(malformed.status,400);
});
test('Listagem: marcador atual e coleção histórica sem seleção por nome',async t=>{
 const {root,project}=await setup(t,['a']);
 const second=await core.createProject({root,name:project.name});
 await fs.writeFile(path.join(root,'COLETA-ATUAL.md'),'Atual: '+second.id);
 await fs.writeFile(path.join(project.directory,'COLECAO-HISTORICA.md'),'Histórica');
 const listing=await service.listProjects(root);
 assert.equal(listing.defaultProjectId,second.id);assert.equal(listing.projects.length,2);
 assert.equal(listing.projects.find(p=>p.id===project.id).historical,true);
});
test('Revisão editorial obsoleta não sobrepõe avaliação corrente',async t=>{
 const {project}=await setup(t,['a']);
 await fs.mkdir(path.join(project.directory,'programas/a'),{recursive:true});
 await fs.writeFile(path.join(project.directory,'programas/a/qualidade.json'),JSON.stringify({referenceId:'a',runId:'old',displayStatus:'verified',originals:[]}));
 const detail=await service.getProgram(project,'a');
 assert.equal(detail.status,'not_evaluated');assert.equal(detail.reviewStale,true);
});
test('Upload rejeita vazio/base64 inválido/excesso sem gravar snapshot ou material',async t=>{
 const {project}=await setup(t,['a']);
 const before=await service.getDashboard(project);
 for(const data of ['', 'notbase64', 'a'.repeat(Math.ceil(service.MAX_FILE_BYTES/3)*4+4)])
  await assert.rejects(service.importFile(project,{referenceId:'a',filename:'a.txt',sourceUrl:'https://example.org/a',base64:data}));
 const after=await service.getDashboard(project);assert.equal(after.revision,before.revision);assert.equal(after.counts.materials,0);
});
test('Download com integridade violada retorna erro explícito, sem entregar bytes',async t=>{
 const {origin,project}=await serverFor(t);
 const result=await core.collectReferences(project,{referenceIds:['a'],acquire:async()=>capture()});
 const report=await core.getReport(project),m=report.materials[0];
 await fs.writeFile(path.join(project.directory,m.relativePath),'corrupt');
 const response=await fetch(origin+'/api/projects/'+project.id+'/materials/'+m.id);
 assert.equal(response.status,422);assert.match((await response.json()).error,/integridade/);
});
