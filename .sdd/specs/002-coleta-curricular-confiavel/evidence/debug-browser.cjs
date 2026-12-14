'use strict';
const {chromium}=require('../../../../123456789asd-Foward-Engineer/scripts/linkedin/node_modules/playwright');
(async()=>{const b=await chromium.launch({headless:true}),c=await b.newContext(),p=await c.newPage();
p.on('request',r=>{if(!['GET','HEAD'].includes(r.method()))console.log(JSON.stringify({method:r.method(),url:new URL(r.url()).origin+new URL(r.url()).pathname,keys:(()=>{try{return Object.keys(JSON.parse(r.postData()||'{}'));}catch{return ['non-json'];}})()}));});
p.on('pageerror',e=>console.log('PAGE ERROR '+e.message.slice(0,200)));
await p.goto('https://www.datascienceacademy.com.br/course/inteligencia-aumentada-com-rag-graphrag-e-agentic-rag',{waitUntil:'domcontentloaded'});
await p.waitForSelector('.lw-course-contents-chapter',{timeout:20000}).catch(()=>{});
console.log(JSON.stringify(await p.evaluate(()=>({chapters:document.querySelectorAll('.lw-course-contents-chapter').length,components:document.querySelectorAll('[data-node-type="course-contents"]').length}))));
await b.close();})().catch(e=>{console.error(e);process.exitCode=1});
