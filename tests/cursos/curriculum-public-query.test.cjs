'use strict';
const {test}=require('node:test'),assert=require('node:assert/strict');
const {publicCatalogRead}=require('../../lib/cursos/acquire-browser.cjs');
function request(url='https://school.example/api/learner/products',data={ids:'curso-publico',type:'course',fields:'id,title,settings',offset:'0'}){
 return {url:()=>url,method:()=>'POST',postData:()=>JSON.stringify(data)};
}
test('consulta pública de catálogo aceita apenas o schema de leitura e host autorizado',()=>{
 assert.equal(publicCatalogRead(request(),['school.example']),true);
 assert.equal(publicCatalogRead(request('https://other.example/api/learner/products'),['school.example']),false);
 assert.equal(publicCatalogRead(request('https://school.example/api/enroll'),['school.example']),false);
 assert.equal(publicCatalogRead(request(undefined,{ids:'curso-publico',type:'course',fields:'id',email:'person@example.com'}),['school.example']),false);
 assert.equal(publicCatalogRead(request(undefined,{ids:'curso-publico',type:'course',fields:{token:'x'}}),['school.example']),false);
});
