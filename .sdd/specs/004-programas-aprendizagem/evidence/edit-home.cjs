const fs=require('node:fs');
let p='lib/painel/server.cjs',s=fs.readFileSync(p,'utf8');s=s.replace('learning.createLearningProgram({root,...await body(req)})','learning.createLearningProgram({...await body(req),root})');fs.writeFileSync(p,s);
p='web/painel/index.html';s=fs.readFileSync(p,'utf8');
s=s.replace('<main id="main">','<main id="main">\n'+fs.readFileSync('web/painel/home.html','utf8')+'\n<section id="project-view" hidden>\n<nav class="project-nav"><button id="back-home" class="quiet">Meus programas de aprendizagem</button><span id="project-name"></span></nav>');
s=s.replace('<h1>Programas de referência</h1>','<h1>Cursos de referência</h1>');
s=s.replace('<label for="project">Coleção</label>','<label for="project">Programa de aprendizagem</label>');
s=s.replace('<div id="global-message" role="status" aria-live="polite"></div>','<div id="global-message" role="status" aria-live="polite"></div>\n<section id="research-panel" class="research-panel" aria-labelledby="research-title"></section>');
s=s.replace('<footer>','</section>\n<footer>');
fs.writeFileSync(p,s);
