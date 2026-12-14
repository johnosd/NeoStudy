'use strict';
const {test}=require('node:test');
const assert=require('node:assert/strict');
const {spawnSync}=require('node:child_process');
const {fs,path,setup}=require('./helpers.cjs');
const cli=path.resolve(__dirname,'../../scripts/cursos.cjs');
function run(args) {return spawnSync(process.execPath,[cli,...args],{encoding:'utf8'});}
test('CLI exige raiz e aceita criar/retomar sem projeto implícito',async t=>{
  const {root}=await setup(t);
  const invalid=run(['create','--name','Curso']);
  assert.equal(invalid.status,1);assert.equal(JSON.parse(invalid.stderr).code,'INVALID_ROOT');
  const created=run(['create','--root',root,'--name','CLI']);
  assert.equal(created.status,0);
  const p=JSON.parse(created.stdout);
  const resumed=run(['resume','--root',root,'--id',p.id]);
  assert.equal(resumed.status,0);assert.equal(JSON.parse(resumed.stdout).directory,p.directory);
  assert.equal(run(['create','--root',root,'--id',p.id,'--name','Invalid']).status,1);
});
test('CLI report gera JSON/Markdown e códigos distinguem lacuna de erro de entrada',async t=>{
  const {root,project}=await setup(t);
  const input=path.join(root,'empty.json');await fs.writeFile(input,JSON.stringify({referenceIds:[],sources:[]}));
  const collected=run(['collect','--root',root,'--id',project.id,'--input',input]);
  assert.equal(collected.status,2);assert.equal(JSON.parse(collected.stdout).complete,false);
  const markdown=run(['report','--root',root,'--id',project.id,'--format','markdown']);
  assert.equal(markdown.status,0);assert(markdown.stdout.startsWith('# Materiais'));
  assert.equal(run(['report','--root',root,'--id',project.id,'--format','xml']).status,1);
});
