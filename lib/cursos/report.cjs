'use strict';
const { createHash } = require('node:crypto');
const { fs, validateProject, readState, safePath, error } = require('./store.cjs');
const { renderReferences } = require('./references.cjs');
async function getReport(project) {
  project=await validateProject(project);
  const state=await readState(project);
  const materials=[];
  for (const m of state.materials) {
    const absolute=await safePath(project.directory,m.relativePath);
    const bytes=await fs.readFile(absolute);
    if (createHash('sha256').update(bytes).digest('hex')!==m.sha256 || bytes.length!==m.byteLength)
      throw error('INTEGRITY_FAILED','Material persistido foi alterado: '+m.id);
    materials.push({...m,path:absolute});
  }
  const selectedReferenceIds=[...new Set(state.collections.flatMap(c=>c.referenceIds))];
  const pendingMap=new Map();
  for (const attempt of state.attempts) {
    if (attempt.status==='pending_manual') pendingMap.set(attempt.referenceId,{
      referenceId:attempt.referenceId,actionUrl:attempt.actionUrl,reason:attempt.reason,nextAction:attempt.nextAction,attemptId:attempt.id,
    });
    if (attempt.status==='obtained') {
      const material=materials.find(m=>m.id===attempt.materialId);
      const publicAccessRechecked=material?.method==='automatic' && material.accessReviewed && !material.accessRestriction;
      const integralObtained=material?.completeness==='integral' && (material.method==='automatic' || material.assessment.verified);
      if (material && !material.derivedFrom && (publicAccessRechecked || integralObtained)) pendingMap.delete(attempt.referenceId);
    }
  }
  const coverage={integral:0,partial:0,pending_manual:0,unavailable:0,failed:0,not_attempted:0};
  const current=[];
  for (const id of selectedReferenceIds) {
    const latestMaterial=materials.filter(m=>m.referenceId===id && !m.derivedFrom).at(-1);
    const latestAttempt=state.attempts.filter(a=>a.referenceId===id).at(-1);
    const status=pendingMap.has(id)?'pending_manual':latestMaterial?latestMaterial.completeness:
      latestAttempt?.status==='unavailable'?'unavailable':latestAttempt?'failed':'not_attempted';
    coverage[status]++;
    current.push({referenceId:id,status,materialId:latestMaterial?.id,latestAttemptId:latestAttempt?.id});
  }
  const pending=[...pendingMap.values()];
  const complete=selectedReferenceIds.length>0 && coverage.integral===selectedReferenceIds.length && pending.length===0;
  const notSelected=state.references.filter(r=>!selectedReferenceIds.includes(r.id));
  const limitations=state.searches.flatMap(s=>s.limitations);
  const curriculum=state.references.map(r=>{
    const run=state.curriculumRuns?.filter(c=>c.referenceId===r.id).at(-1);
    return {referenceId:r.id,status:run?.status||'not_evaluated',runId:run?.id,
      expectedCourses:run?.expectedCourses??null,verifiedCourses:run?.verifiedCourses||0,
      gaps:run?.gaps||[{url:r.url,reason:'Conteúdo curricular não avaliado; preservação de arquivo não comprova ementa.',nextAction:'Executar coleta/revisão curricular.'}],
      markdownPath:run?.markdownPath};
  });
  const lines=['# Materiais e cobertura do curso','', 'Curso: '+project.name, 'GUID: '+project.id,'',
    'Cobertura da seleção: '+(complete?'integral em relação às fontes verificadas':'incompleta, parcial ou pendente')+'.',
    'Esta conclusão não representa cobertura de toda a internet.','',
    ...Object.entries(coverage).map(([key,value])=>'- '+({partial:'parcial',pending_manual:'pendente de ação manual',not_attempted:'não tentada',unavailable:'indisponível',failed:'falha',integral:'integral'})[key]+': '+value),'',
    '## Materiais preservados',''];
  if (!materials.length) lines.push('Nenhum material obtido.','');
  for (const m of materials) lines.push('### '+m.originalFilename,'',
    '- Referência: '+m.referenceId,'- Origem: '+m.sourceUrl,'- Arquivo: '+m.path,'- SHA256: '+m.sha256,
    '- Obtenção: '+m.method+' em '+m.obtainedAt,'- Natureza: '+(m.derivedFrom?'derivado de '+m.derivedFrom:'original obtido'),
    '- Cobertura: '+(m.completeness==='partial'?'parcial':'integral em relação à fonte')+' — '+m.assessment.reason,'');
  lines.push('## Avaliação do conteúdo programático','',
    'A cobertura de arquivos acima é independente da utilidade e da verificação curricular.','',
    '| Referência | Conteúdo curricular | Cursos verificados / total | Lacunas |','| --- | --- | --- | --- |',
    ...curriculum.map(c=>'| '+c.referenceId+' | '+({verified:'verificado',partial:'parcial',insufficient:'insuficiente',not_evaluated:'não avaliado'})[c.status]+' | '+c.verifiedCourses+' / '+(c.expectedCourses??'desconhecido')+' | '+c.gaps.length+' |'),'');
  for(const c of curriculum) {
    if(c.markdownPath)lines.push('- '+c.referenceId+': [Ementa e diagnóstico](<'+c.markdownPath+'>)');
    for(const g of c.gaps)lines.push('- '+c.referenceId+': '+g.reason+' '+g.url+' — '+g.nextAction);
  }
  lines.push('','## Pendências manuais','');
  for (const p of pending) lines.push('- '+p.referenceId+': '+p.reason+' '+p.actionUrl+' — '+p.nextAction);
  if (!pending.length) lines.push('Nenhuma pendência manual ativa.');
  lines.push('','## Histórico de tentativas','',...state.attempts.map(a=>'- '+a.referenceId+': '+a.status+' — '+a.reason),'',
    '## Fontes não selecionadas','',...(notSelected.length?notSelected.map(r=>'- '+r.name+': '+r.url):['Nenhuma.']),'',
    renderReferences(state.references,limitations));
  return {project,curriculum,references:state.references,materials,attempts:state.attempts,selectedReferenceIds,notSelected,pending,coverage,current,complete,markdown:lines.join('\n')};
}
module.exports={getReport};
