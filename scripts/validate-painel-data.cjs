'use strict';
// Read-only verification of registered originals, derivatives and historical baseline.
const fs=require('node:fs/promises');
const path=require('node:path');
const {createHash}=require('node:crypto');
const assert=require('node:assert/strict');
const core=require('../lib/cursos/index.cjs');
const service=require('../lib/painel/service.cjs');
(async()=>{
 const root=path.resolve(__dirname,'..'),listing=await service.listProjects(root);
 const project=await core.openProject({root,id:listing.defaultProjectId});
 const dashboard=await service.getDashboard(project);
 const report=await core.getReport(project); // verifies every registered material's bytes and hashes
 let historical=0;
 const manifest=JSON.parse(await fs.readFile(path.join(project.directory,'operacao/historico-preservado.json'),'utf8'));
 for(const m of manifest.materials){
  assert.equal(createHash('sha256').update(await fs.readFile(m.path)).digest('hex'),m.sha256);
  historical++;
 }
 const details=[];
 for(const p of dashboard.programs){
  const detail=await service.getProgram(project,p.id);
  if(['verified','documento_conferido'].includes(detail.status))assert(detail.syllabus&&!detail.syllabusError,p.id+' missing readable syllabus');
  details.push({id:p.id,status:p.status,hasSyllabus:!!detail.syllabus,materials:detail.materials.length,pending:detail.pending.length});
 }
 const result={at:new Date().toISOString(),projectId:project.id,revision:dashboard.revision,dataWrittenAt:dashboard.writtenAt,
  counts:dashboard.counts,registeredHashesVerified:report.materials.length,historicalBaselineVerified:historical,
  details,mode:'read-only; no new collection or modifications to real projects'};
 await fs.writeFile(path.join(root,'.sdd/specs/003-painel-cursos/evidence/real-data.json'),JSON.stringify(result,null,2));
 console.log(JSON.stringify({counts:result.counts,registeredHashesVerified:report.materials.length,historicalBaselineVerified:historical,revision:dashboard.revision}));
})().catch(e=>{console.error(e);process.exitCode=1;});
