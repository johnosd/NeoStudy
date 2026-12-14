'use strict';
const fs=require('node:fs'),path=require('node:path'),{spawnSync}=require('node:child_process');
const tests=['tests/contracts','tests/cursos'].flatMap(dir=>fs.readdirSync(dir).filter(n=>n.endsWith('.test.cjs')).map(n=>dir+'/'+n));
tests.push('123456789asd-Foward-Engineer/scripts/linkedin/coletar.test.cjs');
const run=spawnSync(process.execPath,['--test','--test-reporter=tap',...tests],{encoding:'utf8',maxBuffer:16*1024*1024});
fs.writeFileSync(path.join(__dirname,'final-tests.tap'),run.stdout+(run.stderr||''));
console.log(run.stdout.split('\n').filter(l=>/^# (tests|pass|fail|cancelled|skipped|todo|duration_ms)/.test(l)).join('\n'));
if(run.status!==0)throw Error('Suite falhou; ver final-tests.tap');
for(const slug of ['001-pesquisa-cursos-referencia','002-coleta-curricular-confiavel']){
 const check=spawnSync(process.execPath,['scripts/check-contract-tests.cjs','--slug',slug],{encoding:'utf8'});
 console.log(check.stdout.trim());if(check.status!==0)throw Error(check.stderr);
}
const args=['scripts/cursos.cjs','curriculum-report','--root','.', '--id','be57a0ac-343b-4044-be66-f7d9b09cc1cb','--reference','dsa'];
const resumed=spawnSync(process.execPath,args,{encoding:'utf8',maxBuffer:16*1024*1024});
if(resumed.status!==0)throw Error(resumed.stderr);
const data=JSON.parse(resumed.stdout);if(data.status!=='verified'||data.verifiedCourses!==4)throw Error('Retomada diverge');
fs.writeFileSync(path.join(__dirname,'resume-check.json'),JSON.stringify({runId:data.id,status:data.status,verifiedCourses:data.verifiedCourses,expectedCourses:data.expectedCourses,process:'nova sessão CLI',exitCode:resumed.status},null,2));
for(const file of fs.readdirSync('lib/cursos').filter(n=>n.endsWith('.cjs')).map(n=>'lib/cursos/'+n).concat(['scripts/cursos.cjs'])){
 const syntax=spawnSync(process.execPath,['--check',file],{encoding:'utf8'});
 if(syntax.status!==0)throw Error(syntax.stderr);
}
console.log('Retomada CLI, sintaxe e contratos íntegros.');
