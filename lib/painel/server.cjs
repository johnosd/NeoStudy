'use strict';
const http=require('node:http');
const fs=require('node:fs/promises');
const path=require('node:path');
const {openProject}=require('../cursos/index.cjs');
const {error}=require('../cursos/store.cjs');
const service=require('./service.cjs');
const learning=require('../aprendizagem/service.cjs');
const {createResearchWorker}=require('../aprendizagem/worker.cjs');
const staticRoot=path.resolve(__dirname,'../../web/painel');
const CSP="default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data:; connect-src 'self'; object-src 'none'; base-uri 'none'; frame-ancestors 'none'; form-action 'self'";
function json(res,status,data){res.writeHead(status,{'Content-Type':'application/json; charset=utf-8'});res.end(JSON.stringify(data));}
async function body(req) {
 if(!/^application\/json(?:;|$)/i.test(req.headers['content-type']||''))throw error('INVALID_BODY','Envie dados em JSON.');
 const chunks=[];let size=0;
 for await(const chunk of req){size+=chunk.length;if(size>36*1024*1024)throw error('TOO_LARGE','Envio acima do limite de 25 MiB por arquivo.');chunks.push(chunk);}
 let value;
 try{value=JSON.parse(Buffer.concat(chunks).toString('utf8'));}catch{throw error('INVALID_BODY','Dados JSON inválidos.');}
 if(!value||typeof value!=='object'||Array.isArray(value))throw error('INVALID_BODY','Envie um objeto JSON.');
 return value;
}
function createPanelServer({root,researchSearch}={}) {
 const worker=createResearchWorker({search:researchSearch});
 const server=http.createServer(async(req,res)=>{
  await server.researchReady;
  res.setHeader('X-Content-Type-Options','nosniff');res.setHeader('Content-Security-Policy',CSP);
  res.setHeader('Referrer-Policy','no-referrer');res.setHeader('Cache-Control','no-store');
  const host='127.0.0.1:'+server.address().port;
  const origin='http://'+host;
  try {
   if(req.headers.host!==host)throw error('FORBIDDEN','Acesse o painel pelo endereço local informado no terminal.');
   if(req.headers['sec-fetch-site']==='cross-site')throw error('FORBIDDEN','Requisição externa recusada.');
   if(!['GET','POST'].includes(req.method))throw error('METHOD','Método não permitido.');
   if(req.method==='POST'&&(req.headers.origin!==origin||req.headers['x-neostudy']!=='local'))throw error('FORBIDDEN','Origem da alteração não autorizada. Reabra o painel local.');
   const pathname=new URL(req.url,origin).pathname;
   if(req.method==='GET'&&['/','/index.html','/app.js','/style.css','/learning.css','/learning.js'].includes(pathname)){
    const name=pathname==='/'?'index.html':pathname.slice(1);
    res.writeHead(200,{'Content-Type':({'index.html':'text/html; charset=utf-8','app.js':'text/javascript; charset=utf-8','style.css':'text/css; charset=utf-8','learning.css':'text/css; charset=utf-8','learning.js':'text/javascript; charset=utf-8'})[name]});
    res.end(await fs.readFile(path.join(staticRoot,name)));return;
   }
   if(pathname==='/api/projects'&&req.method==='GET'){json(res,200,{...await service.listProjects(root),researchAvailable:worker.available});return;}
   if(pathname==='/api/projects'&&req.method==='POST'){
    if(!worker.available)throw error('ENGINE_UNAVAILABLE','A pesquisa automática ainda não está configurada. Seus programas existentes continuam disponíveis.');
    const created=await learning.createLearningProgram({...await body(req),root});
    if(created.run?.status==='queued')worker.enqueue(created.project);
    json(res,202,created);return;
   }
   const parts=pathname.split('/').filter(Boolean).map(decodeURIComponent);
   if(parts[0]!=='api'||parts[1]!=='projects'||!parts[2])throw error('NOT_FOUND','Página não encontrada.');
   const project=await openProject({root,id:parts[2]});
   if(parts[3]==='research'&&parts.length===4&&req.method==='GET'){json(res,200,await learning.getResearch(project));return;}
   if(parts[3]==='research'&&parts.length===4&&req.method==='POST'){
    if(!worker.available)throw error('ENGINE_UNAVAILABLE','Pesquisa automática não configurada.');
    const run=await learning.queueResearch(project);worker.enqueue(project);json(res,202,{project,run});return;
   }
   if(parts[3]==='research-evidence'&&parts.length===5&&req.method==='GET'){
    const {bytes,material}=await learning.readEvidence(project,parts[4]);res.writeHead(200,{'Content-Type':'application/json; charset=utf-8','Content-Disposition':'attachment; filename="pesquisa-'+material.id+'.json"','X-Content-SHA256':material.sha256});res.end(bytes);return;
   }
   if(parts.length===3&&req.method==='GET'){json(res,200,await service.getDashboard(project));return;}
   if(parts[3]==='programs'&&parts.length===5&&req.method==='GET'){json(res,200,await service.getProgram(project,parts[4]));return;}
   if(parts[3]==='materials'&&parts.length===5&&req.method==='GET'){
    const {material,bytes}=await service.readMaterial(project,parts[4]);
    const name=material.originalFilename.replace(/[^\x20-\x7e]|["\\]/g,'_');
    res.writeHead(200,{'Content-Type':material.mediaType==='application/pdf'?'application/pdf':'application/octet-stream',
     'Content-Disposition':'attachment; filename="'+name+'"; filename*=UTF-8\'\''+encodeURIComponent(material.originalFilename),
     'Content-Length':bytes.length,'X-Content-SHA256':material.sha256});
    res.end(bytes);return;
   }
   if(parts[3]==='programs'&&parts.length===4&&req.method==='POST'){json(res,201,await service.addProgram(project,await body(req)));return;}
   if(parts[3]==='import'&&parts.length===4&&req.method==='POST'){json(res,201,await service.importFile(project,await body(req)));return;}
   throw error('NOT_FOUND','Página não encontrada.');
  }catch(e){
   const statuses={ENGINE_UNAVAILABLE:503,FORBIDDEN:403,NOT_FOUND:404,PROJECT_NOT_FOUND:404,PROJECT_BUSY:409,INTEGRITY_FAILED:422,TOO_LARGE:413,METHOD:405};
   const status=statuses[e.code]||(/^(INVALID_|PATH_|PROJECT_AMBIGUOUS)/.test(e.code||'')?400:500);
   json(res,status,{code:status===500?'READ_FAILED':e.code,error:status===500?'Não foi possível ler ou salvar os dados. Preserve os arquivos e consulte o terminal.':e.message});
  }
 });
 server.requestTimeout=120000;server.headersTimeout=15000;
 server.researchWorker=worker;
 return server;
}
module.exports={createPanelServer};
