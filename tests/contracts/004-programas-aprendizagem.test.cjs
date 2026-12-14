'use strict';
const {test}=require('node:test'),assert=require('node:assert/strict');
const {setup,fs,path}=require('../cursos/helpers.cjs');
const core=require('../../lib/cursos/index.cjs');
const learning=require('../../lib/aprendizagem/service.cjs');
test('FR001/004: cria programa por descrição preservando o projeto anterior',async t=>{
 const {root,project}=await setup(t,[]);
 const created=await learning.createLearningProgram({root,prompt:'Quero aprender engenharia de dados aplicada',name:'Engenharia de dados'});
 assert.notEqual(created.project.id,project.id);
 const result=await learning.getResearch(created.project);
 assert.equal(result.prompt,'Quero aprender engenharia de dados aplicada');
 assert.equal(result.latest.status,'queued');
 assert.equal((await core.openProject({root,id:project.id})).id,project.id);
});
test('FR002/005/006: busca comprovada registra consultas, referências e saída íntegra',async t=>{
 const {root,references}=await setup(t,['a']);
 const created=await learning.createLearningProgram({root,prompt:'Aprender assunto a'});
 await learning.executeResearch(created.project,{search:async()=>({queries:['assunto a curso'],references,limitations:['Fixture fictícia'],searchProven:true,evidence:Buffer.from('resposta original fictícia')})});
 const report=await learning.getResearch(created.project);
 assert.equal(report.latest.status,'completed');assert.equal(report.latest.referenceIds.length,1);
 const dashboard=await require('../../lib/painel/service.cjs').getDashboard(created.project);
 assert.equal(dashboard.programs[0].status,'not_evaluated');
 const original=await learning.readEvidence(created.project,report.latest.evidence.id);
 assert.equal(original.bytes.toString(),'resposta original fictícia');
});
test('FR003/007: resultado sem prova de busca vira falha sem criar referências',async t=>{
 const {root,references}=await setup(t,['a']);
 const {project}=await learning.createLearningProgram({root,prompt:'Curso sem fonte'});
 await learning.executeResearch(project,{search:async()=>({queries:[],references,limitations:[],searchProven:false,evidence:Buffer.from('{}')})});
 const report=await learning.getResearch(project);
 assert.equal(report.latest.status,'failed');
 assert.equal((await require('../../lib/painel/service.cjs').getDashboard(project)).programs.length,0);
});
test('FR008: fila após reinício fica interrompida e nova tentativa conserva histórico',async t=>{
 const {root}=await setup(t,[]);
 const {project}=await learning.createLearningProgram({root,prompt:'Tema retomável'});
 await learning.recoverResearch(root);
 const old=await learning.getResearch(project);assert.equal(old.latest.status,'interrupted');
 await learning.queueResearch(project);
 const next=await learning.getResearch(project);assert.equal(next.runs.length,2);assert.equal(next.latest.status,'queued');assert.equal(next.runs[0].status,'interrupted');
});
test('FR001/007: entrada vazia rejeitada antes de criar pasta',async t=>{
 const {root}=await setup(t,[]);
 await assert.rejects(learning.createLearningProgram({root,prompt:'   '}),/descrição|texto|aprender/i);
 assert.equal((await fs.readdir(root)).length,1);
});
