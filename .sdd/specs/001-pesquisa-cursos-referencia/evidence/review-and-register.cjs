'use strict';
const fs=require('node:fs/promises');
const path=require('node:path');
const core=require('../../../../lib/cursos/index.cjs');
const {acquireCapture}=require('../../../../lib/cursos/acquire-capture.cjs');
const {createHash}=require('node:crypto');
async function main(){
 const ids=JSON.parse(await fs.readFile(path.join(__dirname,'projects.json'),'utf8'));
 const project=await core.openProject({root:ids.main.root,id:ids.main.id});
 const entries=JSON.parse(await fs.readFile(path.join(__dirname,'extraction-index.json'),'utf8'));
 const checked={
  iiitb:{parts:['PDF de 26 páginas preservado','Currículo a partir da página 10','Cinco cursos com semanas e tópicos','Capstone e páginas finais'],reason:'Cópia original pública de 26 páginas conferida; currículo e estrutura completos em relação ao PDF publicado, sem afirmar acesso às aulas.'},
  gsdc:{parts:['PDF de 14 páginas preservado','Página 10: módulos 1 a 13 e seus tópicos','Páginas finais de certificação e condições'],reason:'PDF original conferido, incluindo a tabela de 13 módulos e tópicos da página 10. Integralidade refere-se ao syllabus publicado, sem reproduzir alegações de reputação como validação independente.'},
  'data-school':{parts:['Module 01: The Forward Deployed Engineer Role','11 módulos e 66 tópicos presentes no HTML','Module 11: capstone e Final client-style demo and handover'],reason:'Os 11 módulos e 66 tópicos publicados na página foram preservados e conferidos até o tópico final; o eventual PDF anunciado não foi obtido.'},
  fdengineer:{parts:['Seção 01 e seus tópicos','27 seções com objetivos e tópicos','Seção 27: opções do projeto final'],reason:'Programa público de 27 seções e seus tópicos conferido do início ao projeto final. Não inclui as aulas e não valida reputação do provedor.'},
 };
 const before=await core.getReport(project);
 const hashes=new Map(before.materials.map(m=>[m.path,m.sha256]));
 const reviewing=entries.filter(e=>checked[e.referenceId]);
 await core.collectReferences(project,{referenceIds:reviewing.map(e=>e.referenceId),acquire:async ref=>{
  const entry=reviewing.find(e=>e.referenceId===ref.id);
  const metadata={kind:entry.kind,mediaType:entry.mediaType,sourceUrl:entry.sourceUrl,obtainedAt:entry.obtainedAt,
    captureMode:entry.captureMode,accessReviewed:true,assessment:{completeness:'integral',reason:checked[ref.id].reason,
    isSummary:false,checkedParts:checked[ref.id].parts,missingParts:[],verified:true}};
  return acquireCapture(ref,{file:entry.originalPath,metadata});
 }});
 await core.collectReferences(project,{referenceIds:entries.map(e=>e.referenceId),acquire:async ref=>{
  const entry=entries.find(e=>e.referenceId===ref.id);
  return acquireCapture(ref,{file:entry.textPath,metadata:{kind:'file',mediaType:'text/plain',sourceUrl:entry.sourceUrl,
    obtainedAt:new Date().toISOString(),captureMode:'extracted_text',derivedFrom:entry.originalId,
    assessment:{completeness:'partial',reason:'Texto extraído automaticamente de toda a publicação, sem resumo ou corte de tamanho. Pode incluir navegação; imagens e diagramação permanecem nos originais.',
      isSummary:false,checkedParts:['Todos os textos extraíveis da publicação'],missingParts:['Elementos visuais preservados somente no original']}}});
 }});
 const resumed=await core.openProject({root:ids.main.root,id:ids.main.id});
 const report=await core.getReport(resumed);
 for(const [file,hash] of hashes) if(createHash('sha256').update(await fs.readFile(file)).digest('hex')!==hash) throw new Error('Evidência anterior alterada');
 await fs.writeFile(path.join(__dirname,'report-final.json'),JSON.stringify(report,null,2));
 await fs.writeFile(path.join(project.directory,'relatorio.md'),report.markdown);
 const search=JSON.parse(await fs.readFile(path.join(__dirname,'research-result.json'),'utf8'));
 await fs.writeFile(path.join(project.directory,'referencias.md'),search.markdown);
 const lines=['# Forward Deployed Engineer — referências','',
   'Projeto: '+project.id,'','[Lista pesquisada](referencias.md) · [Relatório de coleta e pendências](relatorio.md)','',
   'Foram pesquisados 12 programas. Há materiais originais de 10 programas; duas pendências de acesso permanecem.',
   'Integralidade significa cobertura da publicação consultada, sem assegurar acesso às aulas.','','## Materiais por programa','',
   '| Programa | Original preservado | Texto extraído | Cobertura atual |','| --- | --- | --- | --- |'];
 for(const entry of entries){
  const reference=report.references.find(r=>r.id===entry.referenceId);
  const original=report.materials.find(m=>m.id===entry.originalId);
  const derived=report.materials.find(m=>m.derivedFrom===entry.originalId);
  const current=report.current.find(c=>c.referenceId===entry.referenceId);
  lines.push('| '+reference.name+' | [Arquivo](<'+original.relativePath+'>) | [Texto](<'+derived.relativePath+'>) | '+current.status+' |');
 }
 lines.push('','## Downloads pendentes','',...report.pending.map(p=>'- ['+p.referenceId+']('+p.actionUrl+'): '+p.reason+' '+p.nextAction),
   '','O arquivo PDF da The Data School é anunciado na página, mas não foi obtido; o HTML com os 66 tópicos foi preservado.',
   'Infinity Labs foi encontrado, mas não foi selecionado após falha na consulta. Qualidade de ensino e reputação comparativa não foram verificadas.',
   '','Os arquivos de texto são derivados integrais da extração possível, sem resumo ou truncamento; elementos visuais e diagramação ficam nos originais.');
 await fs.writeFile(path.join(project.directory,'README.md'),lines.join('\n'));
 console.log(JSON.stringify({projectId:project.id,materials:report.materials.length,originals:report.materials.filter(m=>!m.derivedFrom).length,
  derived:report.materials.filter(m=>m.derivedFrom).length,coverage:report.coverage,pending:report.pending,previousHashesPreserved:hashes.size},null,2));
}
main().catch(e=>{console.error(e);process.exitCode=1;});
