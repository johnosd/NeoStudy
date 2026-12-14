'use strict';
const {test}=require('node:test');
const assert=require('node:assert/strict');
const {setup,fs,path}=require('../cursos/helpers.cjs');
const api=require('../../lib/cursos/index.cjs');
const panel=require('../../lib/painel/service.cjs');
test('FR-001/003: painel e detalhe mostram referências, fontes e pendência sem inventar ementa',async t=>{
 const {project,references}=await setup(t,['alpha']);
 await api.recordSearch(project,{topic:'Fixture',queries:[],limitations:[],references});
 await api.collectReferences(project,{referenceIds:['alpha'],acquire:async()=>({status:'pending_manual',reason:'Exige e-mail',actionUrl:'https://example.org/form',nextAction:'Baixar manualmente'})});
 const dashboard=await panel.getDashboard(project);
 assert.equal(dashboard.programs.length,1);
 const detail=await panel.getProgram(project,'alpha');
 assert.equal(detail.reference.id,'alpha');
 assert.equal(detail.syllabus,null);
 assert(detail.pending.some(p=>p.reason.includes('e-mail')));
});
test('FR-005: cadastro manual persiste sem criar evidência de reputação',async t=>{
 const {project}=await setup(t,[]);
 const created=await panel.addProgram(project,{name:'Curso manual',provider:'Escola',url:'https://example.org/manual',language:'pt',relevance:'Interesse do usuário'});
 const reopened=await api.openProject({root:project.root,id:project.id});
 const detail=await panel.getProgram(reopened,created.id);
 assert.equal(detail.reference.name,'Curso manual');
 assert.equal(detail.reference.reputation.state,'insufficient');
 assert.equal(detail.status,'not_evaluated');
});
test('FR-006/008: upload conserva bytes e pendência após retomada sem promover verificação',async t=>{
 const {project,references}=await setup(t,['a']);
 await api.recordSearch(project,{topic:'Fixture',queries:[],limitations:[],references});
 await api.collectReferences(project,{acquire:async()=>({status:'pending_manual',reason:'Login necessário',actionUrl:'https://example.org/a',nextAction:'Obter arquivo'})});
 const bytes=Buffer.from('%PDF-1.4\nfixture');
 const imported=await panel.importFile(project,{referenceId:'a',filename:'meu arquivo.pdf',sourceUrl:'https://example.org/a',base64:bytes.toString('base64')});
 const resumed=await api.openProject({root:project.root,id:project.id});
 const detail=await panel.getProgram(resumed,'a');
 assert.equal(detail.awaitingReview,1);
 assert.equal(detail.status,'not_evaluated');
 assert(detail.pending.some(p=>p.reason.includes('Login')));
 const read=await panel.readMaterial(resumed,imported.material.id);
 assert.deepEqual(read.bytes,bytes);
 assert.equal(read.material.originalFilename,'meu arquivo.pdf');
});
test('FR-007: importação rejeita nomes com caminho e URLs sem proveniência válida',async t=>{
 const {project}=await setup(t,[]);
 await assert.rejects(panel.importFile(project,{referenceId:'a',filename:'../../out.txt',sourceUrl:'https://example.org',base64:'YQ=='}),/arquivo|nome|caminho/i);
 await assert.rejects(panel.addProgram(project,{name:'Curso',url:'javascript:alert(1)',relevance:'Teste'}));
});
test('FR-004/008: arquivo registrado alterado não é entregue como original íntegro',async t=>{
 const {project,references}=await setup(t,['a']);
 await api.recordSearch(project,{topic:'Fixture',queries:[],limitations:[],references});
 const imported=await panel.importFile(project,{referenceId:'a',filename:'original.txt',sourceUrl:'https://example.org/a',base64:Buffer.from('original').toString('base64')});
 await fs.writeFile(path.join(project.directory,imported.material.relativePath),'alterado');
 await assert.rejects(panel.readMaterial(project,imported.material.id),/integridade/i);
});
