'use strict';
const fs=require('node:fs/promises');
const path=require('node:path');
const os=require('node:os');
const core=require('../../lib/cursos/index.cjs');
async function setup(t, ids=['a']) {
  const root=await fs.mkdtemp(path.join(os.tmpdir(),'neostudy-test-'));
  t.after(()=>fs.rm(root,{recursive:true,force:true}));
  const project=await core.createProject({root,name:'Curso fictício'});
  const references=ids.map(id=>({id,name:'Programa fictício '+id,provider:'Instituição fictícia',url:'https://example.org/'+id,
    consultedAt:new Date().toISOString(),language:'en',relationship:'direct',relevance:'Exemplo fictício para teste',
    reputation:{state:'insufficient',evidence:[],explanation:'Fixture sem reputação verificada'},prioritized:true}));
  await core.recordSearch(project,{topic:project.name,queries:[],limitations:['Teste local fictício sem rede'],references});
  return {root,project,references};
}
function capture(overrides={}) {
  return {status:'obtained',bytes:Buffer.from('%PDF-1.4\nMódulo FINAL'),filename:'programa.pdf',kind:'file',mediaType:'application/pdf',
    sourceUrl:'https://example.org/programa.pdf',obtainedAt:new Date().toISOString(),
    assessment:{completeness:'integral',reason:'Partes fictícias conferidas',isSummary:false,checkedParts:['Módulo inicial','FINAL'],missingParts:[]},...overrides};
}
module.exports={fs,path,core,setup,capture};
