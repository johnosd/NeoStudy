'use strict';
const {test}=require('node:test'),assert=require('node:assert/strict');
const {parseCodexOutput,queryValues,buildPrompt}=require('../../lib/aprendizagem/search-codex.cjs');
function stream({withSearch=true,completed=true,programs=[]}={}){
 const events=[{type:'thread.started',thread_id:'fixture'}];
 if(withSearch)events.push({type:'item.completed',item:{type:'web_search',id:'web',results:[{url:'https://example.org/course'}],action:{type:'search',queries:['curso de teste','teste training']}}});
 events.push({type:'item.completed',item:{type:'agent_message',text:JSON.stringify({queries:['inventada-pelo-modelo'],limitations:['Fixture sem acesso real'],programs})}});
 if(completed)events.push({type:'turn.completed'});
 return events.map(e=>JSON.stringify(e)).join('\n');
}
test('Adaptador usa consultas observadas nos eventos, não as declaradas pelo modelo',()=>{
 const result=parseCodexOutput(stream({programs:[{name:'Curso',provider:'Escola',url:'https://example.org/course',language:'pt',relationship:'unknown',relevance:'Fixture'}]}));
 assert.deepEqual(result.queries,['curso de teste','teste training']);
 assert.equal(result.searchProven,true);assert.equal(result.references[0].reputation.state,'insufficient');assert.equal(result.references[0].prioritized,false);
 assert.match(result.evidence.toString(),/inventada-pelo-modelo/);
});
test('Adaptador recusa resposta inventada sem evento web e turno incompleto',()=>{
 assert.throws(()=>parseCodexOutput(stream({withSearch:false})),/comprovada/);
 assert.throws(()=>parseCodexOutput(stream({completed:false})),/comprovada/);
});
test('Parser exige JSONL e resposta estruturada, preserva consulta aninhada',()=>{
 assert.throws(()=>parseCodexOutput('not json'),/JSONL/);
 assert.deepEqual(queryValues({action:{query:'consulta real'}}),['consulta real']);
 assert.deepEqual(queryValues({action:{queries:['a','b']}}),['a','b']);
});
test('Prompt preserva texto natural como dado e proíbe coleta inventada/alteração local',()=>{
 const prompt=buildPrompt('Quero aprender IA aplicada');
 assert.match(prompt,/"Quero aprender IA aplicada"/);
 assert.match(prompt,/Não execute comandos/);assert.match(prompt,/web_search real/);
});

test('URL não observada na busca não é aceita como programa encontrado',()=>{assert.throws(()=>parseCodexOutput(stream({programs:[{name:'Inventado',url:'https://inventado.example/course'}]})),/URL comprovada/);});
