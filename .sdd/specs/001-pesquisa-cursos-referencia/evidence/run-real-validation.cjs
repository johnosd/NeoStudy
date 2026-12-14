'use strict';
// One-time execution evidence for T024. Re-running resumes the recorded project; it never recreates or deletes it.
const fs=require('node:fs/promises');
const path=require('node:path');
const {spawnSync}=require('node:child_process');
const dir=__dirname;
const seeds=[["iiitb","Executive Post Graduate Programme in Forward Deployed AI Engineering","IIIT Bangalore","en","https://www.iiitb.ac.in/executive-post-graduate-programme-in-forward-deployed-ai-engineering","Programa publicado no domínio institucional; cobre engenharia de produção, IA, descoberta e entrega.","https://www.iiitb.ac.in/includefiles/userfiles/images/pdf/IIIT_Bangalore_%20FDE_Program_Brochure_Oct_26.pdf"],["gsdc","Certified Forward Deployed Engineer (CFDE)","Global Skill Development Council","en","https://gsdcdata.gsdcouncil.org/gsdc/pdf/GSDC-Forward-Deployed-Engineer-certificate-Exam-syllabus.pdf","PDF público com currículo de 13 módulos; priorizado por relação direta e transparência do syllabus."],["data-school","Forward Deployed Engineer","The Data School","en","https://www.thedataschool.online/forward-deployed-engineer","Página apresenta 11 módulos e 66 tópicos; priorizada pela disponibilidade de detalhamento."],["dsa","Formação Forward Deployed Engineer 4.0","Data Science Academy","pt","https://www.datascienceacademy.com.br/program/formacao-forward-deployed-engineer-4","Formação diretamente relacionada, em português; detalhamento de cada curso pode exigir navegação adicional."],["alura","Forward Deployed Engineer: da descoberta à entrega de valor","Alura","pt","https://www.alura.com.br/curso-online-forward-deployed-engineer-da-descoberta-a-entrega-de-valor","Curso em português focado em discovery, PoC, testes e handoff; escopo menor que uma formação completa."],["platzi","Curso de Introducción al Rol de Forward Deployed Engineer","Platzi","es","https://platzi.com/cursos/intro-fde/","Introdução em espanhol ao papel e às habilidades; escopo introdutório explicitado."],["datacamp","Forward Deployed Engineer","DataCamp","es","https://www.datacamp.com/es/tracks/forward-deployed-engineer","Trilha diretamente relacionada; a lista de cursos pode exigir navegação adicional para tópicos de cada componente."],["aiu","Certified Forward Deployed Engineer Associate","Artificial Intelligence Uni / AIU.ac","en","https://aiu.ac/training/cfde-associate/","Syllabus público com módulos e capstone; não foi verificada acreditação acadêmica independente."],["iit-patna","Professional Certificate Program in Applied Forward Deployed Engineering with AI","iHUB IIT Patna / Emeritus","en","https://iitpatnaihub.emeritus.org/professional-certificate-program-in-applied-forward-deployed-engineering-with-ai","Página do parceiro apresenta currículo e formulário para brochure; não enviar dados pessoais."],["fdengineer","Forward Deployed Engineer course program","fdengineer.org","en","https://fdengineer.org/program/","Programa público de 27 seções; autoria e reputação independente não verificadas."],["coderhouse","Curso de Forward Deployed Engineer","Coderhouse","es","https://www.coderhouse.com/cursos/forward-deployed-engineer","Curso diretamente relacionado em espanhol; verificar acesso ao programa anunciado."],["infinity","Forward Deployed Engineer Syllabus","Infinity Labs R&D","en","https://infinitylabs.co.il/en/training-programs-en/forward-deployed-engineer/syllabus/?lang=en","Encontrado por pesquisa; a tentativa de consulta direta pela ferramenta web falhou."]];
async function run(command,args,outfile) {
  const child=spawnSync(process.execPath,['scripts/cursos.cjs',command,...args],{cwd:path.resolve(dir,'../../../..'),encoding:'utf8',maxBuffer:20*1024*1024});
  if (child.error) throw child.error;
  if (![0,2].includes(child.status)) throw new Error(child.stderr||child.stdout);
  await fs.writeFile(path.join(dir,outfile),child.stdout);
  return JSON.parse(child.stdout);
}
async function main() {
  const ids=JSON.parse(await fs.readFile(path.join(dir,'projects.json'),'utf8'));
  const args=['--root',ids.main.root,'--id',ids.main.id];
  const now=new Date().toISOString();
  const references=seeds.map(([id,name,provider,language,url,relevance,pdf])=>({
    id,name,provider,language,url,relevance,consultedAt:now,relationship:'direct',prioritized:id!=='infinity',
    reputation: id==='iiitb'?{state:'documented',explanation:'Programa confirmado no domínio da instituição universitária. Isso não é um ranking comparativo de qualidade.',
      evidence:[{url,description:'Página oficial institucional que apresenta o programa.'}]}:
      {state:'insufficient',explanation:'Programa encontrado em fonte do provedor; não foi verificada reputação independente ou superioridade comparativa.',evidence:[]},
    links:pdf?[pdf]:[],
  }));
  const input={topic:'Forward Deployed Engineer',queries:[
    '"forward deployed engineer" course curriculum syllabus',
    '"forward deployed" engineer training program syllabus pdf',
    '"forward deployed engineer" course university',
    '"forward deployed engineer" "curso" programa',
    '"forward deployed engineer" training university syllabus program'
  ],limitations:[
    'Pesquisa por mecanismos de busca e páginas públicas em 2026-12-02; sem promessa de cobertura exaustiva.',
    'Qualidade de ensino, empregabilidade e acreditações não foram comparadas independentemente.',
    'Infinity Labs encontrado, mas a consulta direta pela ferramenta web falhou; referência não priorizada.',
    'Versões públicas e currículos podem mudar; matrícula ou materiais pagos não estão incluídos.'
  ],references};
  const searchFile=path.join(dir,'research-input.json');await fs.writeFile(searchFile,JSON.stringify(input,null,2));
  await run('search',[...args,'--input',searchFile],'research-result.json');
  const sources=seeds.filter(s=>s[0]!=='infinity').map(([id,,,,url,,pdf])=>({
    referenceId:id,mode:'http',url:pdf||url,timeoutMs:20000,
  }));
  const acquisitions={sources};
  const acquisitionFile=path.join(dir,'acquisition-input.json');await fs.writeFile(acquisitionFile,JSON.stringify(acquisitions,null,2));
  console.log('Pesquisa registrada: '+references.length+' referências; iniciando '+sources.length+' aquisições públicas.');
  const report=await run('collect',[...args,'--input',acquisitionFile],'collection-initial.json');
  console.log(JSON.stringify({projectId:report.project.id,materials:report.materials.length,coverage:report.coverage,pending:report.pending,attempts:report.attempts.map(a=>({referenceId:a.referenceId,status:a.status,reason:a.reason}))},null,2));
}
main().catch(e=>{console.error(e.message);process.exitCode=1;});
