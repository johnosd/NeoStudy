'use strict';
const fs=require('node:fs/promises'),path=require('node:path');
(async()=>{
 const r=JSON.parse(await fs.readFile(path.join(__dirname,'real-research.json'),'utf8'));
 const p=await require('../../../../lib/cursos/index.cjs').openProject({root:path.join(__dirname,'real-workspace'),id:r.projectId});
 const ev=await require('../../../../lib/aprendizagem/service.cjs').readEvidence(p,r.latest.evidence.id);
 const raw=JSON.parse(ev.bytes),parsed=require('../../../../lib/aprendizagem/search-codex.cjs').parseCodexOutput(raw.events.map(e=>JSON.stringify(e)).join('\n'));
 const result={projectId:r.projectId,observedQueries:parsed.queries,sourceUrlsVerified:parsed.references.length,
  programs:parsed.references.map(r=>({name:r.name,url:r.url})),engine:'codex-cli 0.173.0 with connected ChatGPT',
  originalEvidenceHash:ev.material.sha256,mode:'offline validation of preserved real transcript; no new inference; tracking parameters ignored, resource IDs retained'};
 await fs.writeFile(path.join(__dirname,'real-query-review.json'),JSON.stringify(result,null,2));console.log(JSON.stringify(result));
})().catch(e=>{console.error(e.code,e.message);process.exitCode=1;});
