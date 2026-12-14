'use strict';
const fs=require('node:fs');
const edits=[
  [
    "lib/cursos/index.cjs",
    "module.exports = { createProject, openProject, recordSearch, collectReferences, importManual, getReport };",
    "module.exports = { createProject, openProject, recordSearch, collectReferences, importManual, getReport, ...require('./curriculum.cjs') };"
  ],
  [
    "scripts/cursos.cjs",
    "report:['root','id','format'],",
    "report:['root','id','format'], curriculum:['root','id','reference','input'], 'curriculum-report':['root','id','reference','format'],"
  ],
  [
    "scripts/cursos.cjs",
    "  if (command==='report') {",
    "  if (command==='curriculum') {\n    const config=await json(v.input);\n    const state=await require('../lib/cursos/store.cjs').readState(project);\n    const ref=state.references.find(r=>r.id===v.reference);\n    if (!ref) throw error('INVALID_REFERENCE','Referência inexistente.');\n    const allowedHosts=config.allowedHosts||[new URL(ref.url).hostname];\n    const adapter=await require('../lib/cursos/acquire-browser.cjs').createBrowserAcquirer({...config,allowedHosts});\n    try {\n      const report=await core.collectCurriculum(project,{...config,allowedHosts,referenceId:v.reference,acquirePage:adapter.acquirePage});\n      return {result:report,exitCode:report.status==='verified'?0:2};\n    } finally { await adapter.close(); }\n  }\n  if (command==='curriculum-report') {\n    if(v.format&&!['json','markdown'].includes(v.format))throw error('INVALID_INPUT','Formato deve ser json ou markdown.');\n    const report=await core.getCurriculumReport(project,{referenceId:v.reference});\n    return {result:v.format==='markdown'?report.markdown:report,exitCode:0};\n  }\n  if (command==='report') {"
  ],
  [
    "lib/cursos/report.cjs",
    "  const lines=['# Materiais e cobertura do curso'",
    "  const curriculum=state.references.map(r=>{\n    const run=state.curriculumRuns?.filter(c=>c.referenceId===r.id).at(-1);\n    return {referenceId:r.id,status:run?.status||'not_evaluated',runId:run?.id,\n      expectedCourses:run?.expectedCourses??null,verifiedCourses:run?.verifiedCourses||0,\n      gaps:run?.gaps||[{url:r.url,reason:'Conteúdo curricular não avaliado; preservação de arquivo não comprova ementa.',nextAction:'Executar coleta/revisão curricular.'}],\n      markdownPath:run?.markdownPath};\n  });\n  const lines=['# Materiais e cobertura do curso'"
  ],
  [
    "lib/cursos/report.cjs",
    "  lines.push('## Pendências manuais','');",
    "  lines.push('## Avaliação do conteúdo programático','',\n    'A cobertura de arquivos acima é independente da utilidade e da verificação curricular.','',\n    '| Referência | Conteúdo curricular | Cursos verificados / total | Lacunas |','| --- | --- | --- | --- |',\n    ...curriculum.map(c=>'| '+c.referenceId+' | '+({verified:'verificado',partial:'parcial',insufficient:'insuficiente',not_evaluated:'não avaliado'})[c.status]+' | '+c.verifiedCourses+' / '+(c.expectedCourses??'desconhecido')+' | '+c.gaps.length+' |'),'');\n  for(const c of curriculum) {\n    if(c.markdownPath)lines.push('- '+c.referenceId+': [Ementa e diagnóstico](<'+c.markdownPath+'>)');\n    for(const g of c.gaps)lines.push('- '+c.referenceId+': '+g.reason+' '+g.url+' — '+g.nextAction);\n  }\n  lines.push('','## Pendências manuais','');"
  ],
  [
    "lib/cursos/report.cjs",
    "return {project,references:state.references,materials,",
    "return {project,curriculum,references:state.references,materials,"
  ],
  [
    "lib/cursos/curriculum-dom.cjs",
    "const source=document.querySelector('.entry-content, .post-content, article, main, [role=\"main\"]')||document.body;",
    "const source=['.entry-content','.post-content','article','main','[role=\"main\"]'].map(s=>document.querySelector(s)).find(Boolean)||document.body;"
  ]
];
for(const [file,from,to] of edits){const t=fs.readFileSync(file,'utf8');if(!t.includes(from))throw Error('Trecho ausente '+file);fs.writeFileSync(file,t.replace(from,to));console.log(file);}
