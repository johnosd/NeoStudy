const fs=require('node:fs');
let p='web/painel/index.html',s=fs.readFileSync(p,'utf8');
s=s.replaceAll('+ Cadastrar programa','+ Incluir referência').replaceAll('Cadastrar programa','Incluir referência').replaceAll('Salvar programa','Salvar referência').replace('Incluir um programa','Incluir um curso de referência').replace('Acervo de programas','Cursos encontrados').replace('Buscar programa ou instituição','Buscar curso ou instituição').replace('Por que este programa é relevante?','Por que este curso é relevante?');
fs.writeFileSync(p,s);
p='web/painel/app.js';s=fs.readFileSync(p,'utf8');
s=s.replace("?'Cadastrar programa':'Importar arquivo original'", "?'Incluir curso de referência':'Importar arquivo original'").replace("kind==='program'?'Cadastrar programa'", "kind==='program'?'Incluir curso de referência'");
s=s.replace("'Coleção: '+state.dashboard.project.name","'Programa de aprendizagem: '+state.dashboard.project.name").replace("' · Programa: '+state.detail.reference.name","' · Referência: '+state.detail.reference.name");
s=s.replace("['total','programas']","['total','cursos de referência']").replace('Programa cadastrado nesta coleção. Você já pode importar um arquivo.','Referência incluída neste programa de aprendizagem. Você já pode importar um arquivo.');
fs.writeFileSync(p,s);
for(p of ['scripts/test-painel-browser.cjs']){s=fs.readFileSync(p,'utf8').replaceAll('+ Cadastrar programa','+ Incluir referência').replaceAll('Salvar programa','Salvar referência');fs.writeFileSync(p,s);}
