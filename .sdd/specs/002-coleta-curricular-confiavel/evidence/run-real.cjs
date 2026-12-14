'use strict';
const fs=require('node:fs/promises'),path=require('node:path');
const core=require('../../../../lib/cursos/index.cjs');
const {createBrowserAcquirer}=require('../../../../lib/cursos/acquire-browser.cjs');
(async()=>{
 const config=JSON.parse(await fs.readFile(path.join(__dirname,'dsa-config.json'),'utf8'));
 const project=await core.openProject({root:process.cwd(),id:'be57a0ac-343b-4044-be66-f7d9b09cc1cb'});
 const adapter=await createBrowserAcquirer(config);
 try {
  const result=await core.collectCurriculum(project,{...config,referenceId:'dsa',acquirePage:async url=>{
   console.log('Obtendo '+url);
   const page=await adapter.acquirePage(url);
   console.log(JSON.stringify({url,status:page.status,modules:page.modules?.length,topics:page.modules?.reduce((n,m)=>n+m.topics.length,0),
    links:page.links?.length,expectedCourses:page.expectedCourseCount,diagnostics:page.diagnostics}));
   return page;
  }});
  await fs.writeFile(path.join(__dirname,'dsa-run.json'),JSON.stringify(result,null,2));
  console.log(JSON.stringify({status:result.status,id:result.id,expectedCourses:result.expectedCourses,
   verifiedCourses:result.verifiedCourses,courses:result.courses.map(c=>({title:c.title,status:c.status,modules:c.modules.length,topics:c.modules.reduce((n,m)=>n+m.topics.length,0)})),
   gaps:result.gaps,markdownPath:result.markdownPath},null,2));
 }finally{await adapter.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
