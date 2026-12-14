'use strict';
const fs=require('node:fs/promises'),path=require('node:path');
const core=require('../../../../lib/cursos/index.cjs');
(async()=>{const project=await core.openProject({root:process.cwd(),id:'be57a0ac-343b-4044-be66-f7d9b09cc1cb'});
const report=await core.getReport(project);
const target=path.join(__dirname,'baseline.json');
await fs.writeFile(target,JSON.stringify({date:new Date().toISOString(),project,materials:report.materials.map(m=>({id:m.id,path:m.path,sha256:m.sha256}))},null,2),{flag:'wx'});
console.log('Baseline: '+report.materials.length+' materiais');})().catch(e=>{console.error(e);process.exitCode=1});
