'use strict';
const path=require('node:path');
const {createPanelServer}=require('../lib/painel/server.cjs');
const {createCodexSearch}=require('../lib/aprendizagem/search-codex.cjs');
const {recoverResearch}=require('../lib/aprendizagem/service.cjs');
const args=process.argv.slice(2);
function option(name,fallback){const i=args.indexOf(name);return i<0?fallback:args[i+1];}
const root=path.resolve(option('--root',path.resolve(__dirname,'..'))),port=Number(option('--port','4317'));
if(!Number.isInteger(port)||port<0||port>65535)throw new Error('Porta inválida.');
let researchSearch;
if(!args.includes('--no-research')){
 try{researchSearch=createCodexSearch();}
 catch(e){console.error('Pesquisa automática indisponível ('+(e.code||'RESEARCH_CONFIG')+'). Consulta dos programas permanece disponível.');}
}
const server=createPanelServer({root,researchSearch});
server.on('error',e=>{console.error(e.code==='EADDRINUSE'?'Porta em uso. Abra o painel existente ou escolha --port 4318.':e.message);process.exitCode=1;});
let resolveReady;server.researchReady=new Promise(resolve=>{resolveReady=resolve;});
server.listen(port,'127.0.0.1',async()=>{
 try{await recoverResearch(root,{skipLiveProcesses:true});}catch(e){console.error('Não foi possível reconciliar pesquisas interrompidas ('+(e.code||'RESEARCH_FAILED')+').');}
 resolveReady();
 console.log('NeoStudy: http://127.0.0.1:'+server.address().port+'\nRaiz: '+root+'\nPesquisa: '+(researchSearch?'Codex local conectado':'não configurada')+'\nCtrl+C para encerrar.');
});
let stopping=false;
async function stop(){
 if(stopping)return;stopping=true;
 researchSearch?.close?.();
 const closed=new Promise(resolve=>{server.close(resolve);server.closeAllConnections();});
 const limit=setTimeout(()=>process.exit(1),5000);limit.unref();
 await Promise.all([closed,server.researchWorker.idle()]);clearTimeout(limit);process.exit(0);
}
process.on('SIGINT',stop);process.on('SIGTERM',stop);
