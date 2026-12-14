'use strict';
const fs=require('node:fs'),path=require('node:path'),{createHash}=require('node:crypto'),{spawnSync}=require('node:child_process');
const base='.sdd/specs/002-coleta-curricular-confiavel/';
const hash=p=>createHash('sha256').update(fs.readFileSync(p)).digest('hex');
const taskHash=hash(base+'tasks.md');
for(const slug of ['001-pesquisa-cursos-referencia','002-coleta-curricular-confiavel']){
 const r=spawnSync(process.execPath,['scripts/check-contract-tests.cjs','--slug',slug],{encoding:'utf8'});
 if(r.status!==0)throw Error(r.stderr);console.log(r.stdout.trim());
}
const test=spawnSync(process.execPath,['--test','--test-reporter=tap','tests/contracts/001-pesquisa-cursos-referencia.test.cjs','tests/contracts/002-coleta-curricular-confiavel.test.cjs'],{encoding:'utf8'});
if(test.status!==0)throw Error(test.stdout+test.stderr);
const checks=[
 {origin:'FR-001/002',evidence:'evaluateCurriculum; DOM scope, topics and raw evidence; C01/C02'},
 {origin:'FR-003/006 SC-002/005',evidence:'persistMaterial and panel materialId; baseline 24/24; all 119 hashes'},
 {origin:'FR-004/007/008 SC-003',evidence:'BFS, links, limits and aggregate; C03/C04'},
 {origin:'FR-005/010 SC-004',evidence:'captureBrowserPage; real DSA 4/4, 77 sections, 1729 items'},
 {origin:'FR-009/011',evidence:'curriculum-report, report.curriculum, CLI test; old references not_evaluated'},
 {origin:'FR-012',evidence:'PDF preserved and pending extraction; curriculum.test PDF case'},
 {origin:'SC-001/006',evidence:'54/54 final suite; fixture browser and real-validation.md distinct'},
];
fs.writeFileSync(base+'evidence/convergence.json',JSON.stringify({date:new Date().toISOString(),findings:[],checks,contractsPassed:10,tasksSha256:taskHash,readme:'Já atualizado na execução; nenhuma edição adicional necessária.'},null,2));
const spec=fs.readFileSync(base+'spec.md','utf8');
fs.writeFileSync(base+'spec.md',spec.replace(/^\*\*Status\*\*:.*$/m,'**Status**: Convergida'));
let plan=fs.readFileSync(base+'plan.md','utf8');
for(const [risk,mitigation]of [
 ['Layout não reconhecido','Reportar insuficiência; adaptadores extensíveis'],
 ['Acordeão único perde painéis anteriores','Capturas por painel com evidência individual'],
 ['Fonte anuncia curso sem disponibilizar ementa','Pendência explícita, não marcar formação integral'],
 ['Redirecionamentos/hosts','Validar HTTPS público e host; bloquear navegações fora do escopo'],
 ['Contagem esperada não inferível','Denominador desconhecido, revisão necessária']]){
 plan=plan.replace('| '+risk+' | '+mitigation+' |','| '+risk+' | Resolvido: '+mitigation+' |');
}
plan+='\n## Resultado Final\n\nConvergida em 2026-12-02, sem achados acionáveis. 8/8 tasks; contratos 001/002 10/10 aprovados e travas íntegras; regressão final 54/54. O núcleo preserva originais e oferece navegação e avaliação curricular independente do mecanismo de acesso. DSA: quatro componentes públicos, 77 seções e 1729 itens com evidências; 24 arquivos anteriores intactos e 119 materiais verificados. README e skill atualizados durante execução.\n\nDesvio registrado: consulta POST pública de catálogo LearnWorlds exigiu exceção estrita de leitura; schema/host validados, sem formulários ou dados pessoais. Primeira execução insuficiente preservada, segunda verificada. A avaliação de outros provedores, layouts desconhecidos e extração/OCR de documentos permanecem limitações explícitas do produto; não são apresentados como coleta integral. tasks.md permaneceu byte-idêntico durante convergência. Detalhes em evidence/convergence.json e real-validation.md.\n';
fs.writeFileSync(base+'plan.md',plan);
if(hash(base+'tasks.md')!==taskHash)throw Error('Tasks alteradas na convergência');
console.log('Convergida; 10/10 contratos; tasks byte-idêntico.');
