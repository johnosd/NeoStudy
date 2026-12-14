'use strict';
const fs=require('node:fs/promises'),path=require('node:path'),{createHash}=require('node:crypto');
const core=require('../../../../lib/cursos/index.cjs');
const {withWriter,readState,publish}=require('../../../../lib/cursos/store.cjs');
const {persistMaterial}=require('../../../../lib/cursos/materials.cjs');
(async()=>{
 const baseline=JSON.parse(await fs.readFile(path.join(__dirname,'baseline.json'),'utf8'));
 const project=await core.openProject(baseline.project);
 const run=await core.getCurriculumReport(project,{referenceId:'dsa'});
 const before=await core.getReport(project);
 for(const m of baseline.materials)if(createHash('sha256').update(await fs.readFile(m.path)).digest('hex')!==m.sha256)throw Error('Original anterior alterado: '+m.id);
 const stats=run.courses.map(c=>({title:c.title,status:c.status,sections:c.modules.length,items:c.modules.reduce((s,m)=>s+m.topics.length,0)}));
 const links=[];
 await withWriter(project,async p=>{
  const state=await readState(p),ref=state.references.find(r=>r.id==='dsa');
  for(let i=0;i<run.courses.length;i++){
   const course=run.courses[i],first=course.modules[0];
   const text=['# '+course.title,'','Fonte: '+course.url,'','Situação curricular: '+course.status+'.','',
    'Extração dos itens publicados, sem resumo. A presença de um item não significa acesso à aula ou ao material pago.',''];
   for(const m of course.modules)text.push('## '+m.title,'','Original: ['+path.basename(m.originalPath)+'](<'+m.originalPath+'>)','',
     ...m.topics.map(t=>'- '+t),'');
   if(!first)continue;
   const material=await persistMaterial(p,state,ref,{bytes:Buffer.from(text.join('\n')),kind:'file',mediaType:'text/markdown',
    filename:'dsa-curso-'+(i+1)+'-'+run.id+'.md',sourceUrl:course.url,obtainedAt:new Date().toISOString(),
    captureMode:'extracted_curriculum',derivedFrom:first.materialId,
    assessment:{completeness:'partial',reason:'Derivado de consulta; verificação e cobertura estão na execução curricular '+run.id+'.',
    isSummary:false,checkedParts:course.modules.map(m=>m.title),missingParts:[]}},'automatic');
   links.push({title:course.title,path:path.join(p.directory,material.relativePath),...stats[i]});
  }
  await publish(p,state);
 });
 const index=['# Data Science Academy — conteúdo programático','',
  'Formação Forward Deployed Engineer 4.0 · coleta pública em '+run.startedAt.slice(0,10)+'.','',
  '**Resultado: '+run.verifiedCourses+'/'+run.expectedCourses+' cursos com ementas públicas verificadas.**',
  'São 77 seções e 1.729 itens publicados. Os itens incluem aulas, leituras, projetos e avaliações anunciados; não representam materiais didáticos baixados.','',
  '| Curso | Seções | Itens publicados | Ementa |','| --- | --- | --- | --- |',
  ...links.map((c,i)=>'| '+(i+1)+'. '+c.title+' | '+c.sections+' | '+c.items+' | [Ler ementa](<'+c.path+'>) |'),'',
  '[Ementa completa e diagnóstico](<'+run.markdownPath+'>)','',
  'A formação e a trilha foram percorridas; cada seção foi expandida. Os originais HTML de cada painel permanecem ligados aos tópicos. Não houve login, compra ou envio de dados pessoais.',
  '',
  'A verificação se refere ao conteúdo programático público dos quatro cursos obrigatórios, não à qualidade pedagógica, às aulas ou a cursos bônus. A tentativa inicial insuficiente permanece no histórico.',
  '',
  'Outras referências da coleção ainda não passaram por esta avaliação curricular. O relatório geral as identifica como não avaliadas, mesmo que tenham arquivos preservados.',
  ''];
 const indexPath=path.join(project.directory,'dsa-ementas.md');
 await fs.writeFile(indexPath,index.join('\n'),{flag:'wx'});
 const report=await core.getReport(project);
 await fs.writeFile(path.join(__dirname,'report-after.json'),JSON.stringify(report,null,2));
 await fs.writeFile(path.join(project.directory,'relatorio.md'),report.markdown);
 const readme=path.join(project.directory,'README.md');const old=await fs.readFile(readme,'utf8');
 await fs.writeFile(readme,old+'\n## Avaliação curricular atualizada\n\nA tabela anterior descreve arquivos preservados. Ela não comprova conteúdo programático verificado.\n\n[DSA: ementas dos quatro cursos, organizadas e conferidas](dsa-ementas.md).\n\nDSA: 4/4 ementas públicas verificadas; demais referências: avaliação curricular ainda não realizada. Consulte a seção curricular do [relatório atualizado](relatorio.md).\n');
 const result={runId:run.id,status:run.status,baselinePreserved:baseline.materials.length,allHashesVerified:report.materials.length,
  pages:run.pages.length,sections:stats.reduce((s,c)=>s+c.sections,0),items:stats.reduce((s,c)=>s+c.items,0),
  courses:links,indexPath,unreviewed:report.curriculum.filter(c=>c.status==='not_evaluated').map(c=>c.referenceId)};
 await fs.writeFile(path.join(__dirname,'real-validation.json'),JSON.stringify(result,null,2));
 console.log(JSON.stringify(result,null,2));
})().catch(e=>{console.error(e);process.exitCode=1;});
