'use strict';
const fs=require('node:fs');
const base='.sdd/specs/002-coleta-curricular-confiavel/';
let tasks=fs.readFileSync(base+'tasks.md','utf8');
for(const id of ['T006','T007','T008'])tasks=tasks.replace('- [ ] '+id,'- [X] '+id);
tasks=tasks.replace(/- \[ \] (Setup concluído\.|US1\/US2 concluídas\.|Coleta DSA validada e limitações apresentadas\.|Contratos verdes e travas íntegras\.|E2E local e rede real identificados separadamente\.|Documentação e retomada verificadas\.)/g,'- [X] $1');
tasks=tasks.replace(/Status: Validação real em andamento[\s\S]*?(?=## Checklist de Release)/,
 'Status: Concluída\nFeito: DSA 4/4, 77 seções, 1729 itens; 24 hashes anteriores preservados, 119 materiais verificados. Legado explicitamente não avaliado curricularmente. README, skill e índice atualizados.\nContrato: 10/10 verdes; ambas travas íntegras.\nTestes executados: node .sdd/specs/002-coleta-curricular-confiavel/evidence/final-check.cjs → 54/54; sintaxe e CLI nova sessão aprovadas.\nPendências: Nenhuma da implementação. Outras 11 referências aguardam avaliação curricular; layouts não suportados/PDFs indicam revisão em vez de completude.\n\n');
fs.writeFileSync(base+'tasks.md',tasks);
let plan=fs.readFileSync(base+'plan.md','utf8');
plan=plan.replace(/## Estado Atual[\s\S]*?(?=## Riscos e Decisões)/,'## Estado Atual\n| Área | Estado |\n| --- | --- |\n| Implementação | Implementada, 8/8 tasks |\n| Contratos | 10/10 e ambas travas íntegras |\n| Regressão | 54/54 |\n| DSA | 4/4, 77 seções, 1729 itens |\n| Preservação | 24 hashes anteriores e 119 materiais verificados |\n| Demais fontes | Não avaliadas curricularmente, sinalização explícita |\n\n');
plan=plan.replace('| --- | --- | --- | --- |\n\nPRÓXIMO: Setup.','| --- | --- | --- | --- |\n| 2026-12-02 | Setup | 24 hashes de baseline e contratos preservados | Stories |\n| 2026-12-02 | US1/US2 | Núcleo, DOM, CLI e 5 contratos verdes | Rede real |\n| 2026-12-02 | US3/Polish | DSA 4/4, exceção pública de catálogo, 54 testes e docs | Convergência |\n\nPRÓXIMO: sdd-converge 002-coleta-curricular-confiavel.');
plan=plan.replace('## Arquivos Principais\n','## Arquivos Principais\nlib/cursos/curriculum.cjs; curriculum-dom.cjs; acquire-browser.cjs; report.cjs; scripts/cursos.cjs; tests/cursos/curriculum*.test.cjs; evidence/real-validation.md.\n');
plan=plan.replace('PRÓXIMO: validar DSA, publicar leitura útil e rodar suite completa.','Checkpoint resolvido: DSA 4/4, índice publicado e suite 54/54. Próximo: convergência.');
fs.writeFileSync(base+'plan.md',plan);
fs.appendFileSync(base+'quickstart.md','\n## Resultado real\n2026-12-02: DSA 4/4, 77 seções, 1729 itens; 24 hashes anteriores preservados, 119 materiais verificados. Evidência em evidence/real-validation.md. CLI em processo novo confirmada. Consulte dsa-ementas.md na coleção principal. Demais fontes explicitamente não avaliadas curricularmente.\n');
fs.appendFileSync(base+'handoff.md','\n## Execução concluída\n8/8 tasks; suite 54/54; ambas travas íntegras. DSA e46b7d2e-6856-4770-b45c-995d038bb834 com 4/4 componentes, 77 seções, 1729 itens. Consulte evidence/real-validation.md. Próximo: sdd-converge 002-coleta-curricular-confiavel. Não repetir scripts de integração ou coleta automaticamente: criam novas versões e alguns são de uso único.\n');
// The human index is not an evidence artifact; normalize its links for Markdown readers.
const index='be57a0ac-343b-4044-be66-f7d9b09cc1cb-forward-deployed-engineer/dsa-ementas.md';
fs.writeFileSync(index,fs.readFileSync(index,'utf8').replaceAll('\\','/'));
console.log('8/8 tasks, docs e índice atualizados.');
