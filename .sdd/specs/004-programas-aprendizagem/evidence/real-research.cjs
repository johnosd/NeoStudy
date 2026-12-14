'use strict';
const fs=require('node:fs/promises'),path=require('node:path');
const core=require('../../../../lib/cursos/index.cjs'),learning=require('../../../../lib/aprendizagem/service.cjs');
const {createCodexSearch}=require('../../../../lib/aprendizagem/search-codex.cjs');
(async()=>{
 const root=path.resolve(__dirname,'real-workspace');await fs.mkdir(root,{recursive:true});
 const {project}=await learning.createLearningProgram({root,name:'Validação real — Forward Deployed Engineer',prompt:'Cursos e formações existentes de Forward Deployed Engineer, com foco em IA e implantação de soluções para clientes.'});
 console.log('REAL PROJECT',project.id);
 const search=createCodexSearch();
 await learning.executeResearch(project,{search:async input=>search({...input,onProgress:async message=>{console.log(message);await input.onProgress(message);}})});
 const report=await learning.getResearch(project);
 await fs.writeFile(path.join(__dirname,'real-research.json'),JSON.stringify(report,null,2));
 console.log('REAL RESULT',report.status,report.latest.referenceIds.length,report.latest.error?.code||'');
 if(report.status!=='completed')process.exitCode=1;
})().catch(e=>{console.error(e.code,e.message);process.exitCode=1;});
