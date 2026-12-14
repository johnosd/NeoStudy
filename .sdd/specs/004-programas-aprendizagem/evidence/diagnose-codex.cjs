const {spawn}=require('node:child_process'),path=require('node:path'),fs=require('node:fs/promises'),os=require('node:os');
const {findExecutable}=require('../../../../lib/aprendizagem/search-codex.cjs');
(async()=>{
 const temp=await fs.mkdtemp(path.join(os.tmpdir(),'neostudy-codex-diagnostic-'));
 const env={...process.env};delete env.OPENAI_API_KEY;delete env.CODEX_API_KEY;delete env.CODEX_THREAD_ID;
 const args=['--search','--ask-for-approval','never','exec','--sandbox','read-only','--skip-git-repo-check','--ephemeral','--ignore-user-config','-c','features.shell_tool=false','--json','--color','never','--output-schema',path.resolve('schemas/pesquisa.json'),'-'];
 const child=spawn(findExecutable(),args,{cwd:temp,env,shell:false,windowsHide:true});
 let stderr='';child.stderr.on('data',b=>stderr+=b);child.stdout.on('data',b=>console.log('STDOUT',b.toString().slice(0,500)));child.stdin.end('Responda sem pesquisar. Não use ferramentas. Retorne JSON com queries[],limitations["diagnóstico sem pesquisa"],programs[].');
 child.on('close',async code=>{console.log('EXIT',code);console.log(stderr.replace(/https?:\/\/\S+/g,'[url]').replace(/sk-[A-Za-z0-9_-]+/g,'[redacted]').replace(/[A-Za-z0-9_-]{60,}/g,'[long-redacted]').slice(0,2500));if(path.dirname(await fs.realpath(temp)).toLowerCase()===(await fs.realpath(os.tmpdir())).toLowerCase())await fs.rm(temp,{recursive:true});});
})();
