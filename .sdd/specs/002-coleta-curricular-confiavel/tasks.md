# Tasks: Coleta curricular confiável
## Path Conventions
Núcleo lib/cursos; CLI scripts/cursos.cjs; testes tests/cursos; contratos tests/contracts; evidências nesta feature.

## Phase 1 - Setup
### Goal
Confirmar gates e preservar baseline.
### Contrato da fase
Travas 001/002 íntegras.
### Implementation
- [X] T001 Verificar baseline, gates e contratos; registrar hashes antigos em evidence/baseline.json (FR006).
### Tests
Regressão 001 com stub 002 ainda não integrado.
### Critério de Conclusão
001 verde; trava 002 íntegra; baseline salvo.
### Registro da Fase
Status: Setup concluído
Feito: Baseline de 24 materiais preservados.
Contrato: 001 5/5 verdes; ambas travas íntegras.
Testes executados: node --test tests/contracts/001-pesquisa-cursos-referencia.test.cjs
Pendências: Implementação das stories.

## Phase 2 - US1 e US2
### Goal
Avaliar e coletar currículo com cobertura por partes.
### Contrato da fase
node --test tests/contracts/002-coleta-curricular-confiavel.test.cjs → 5/5 verdes.
### Implementation
- [X] T002 Implementar curriculum.cjs, avaliação com evidências, BFS/limites, snapshots e Markdown (FR001-004/006-009; contratos C01-C05).
- [X] T003 Implementar curriculum-dom.cjs e acquire-browser.cjs, captura por painel e lacunas de documentos (FR005/012; C02).
- [X] T004 Integrar API, CLI e relatórios com status curricular distinto inclusive legado (FR009/011; C05).
### Tests
- [X] T005 Adicionar regressões de layout/links, limites, PDF, retomada e E2E com navegador local fictício.
### Critério de Conclusão
5 contratos verdes, travas íntegras, regressão e navegador local aprovados.
### Registro da Fase
Status: Núcleo e navegador local validados
Feito: Avaliação, BFS, painel por original, API/CLI e status separado.
Contrato: 001 e 002 10/10 verdes, travas íntegras.
Testes executados: curriculum.test 8/8; curriculum-browser 5/5; consulta pública 1/1.
Pendências: Validar rede real e gate final. Iterações: separação de blocos no DOM e charset da fixture corrigidos.

## Phase 3 - US3 e Polish
### Goal
Entregar materiais reais da DSA e instruções reproduzíveis.
### Contrato da fase
Todos contratos 001/002 verdes e travas íntegras.
### Implementation
- [X] T006 Recoletar DSA e reavaliar referências legadas, preservar hashes e publicar índice/ementa/qualidade (FR010; SC003-006).
- [X] T007 Atualizar README, skill, quickstart e evidências; executar regressão completa (FR011).
- [X] T008 Permitir consulta pública de catálogo LearnWorlds com parâmetros estritos; testar rejeição de dados pessoais e nova validação real (descoberta em T006).
### Tests
CLI em nova sessão, hashes, coleta real e suite final.
### Critério de Conclusão
Cada componente DSA com ementa ou lacuna específica, dados antigos íntegros e docs verificadas.
### Registro da Fase
Status: Concluída
Feito: DSA 4/4, 77 seções, 1729 itens; 24 hashes anteriores preservados, 119 materiais verificados. Legado explicitamente não avaliado curricularmente. README, skill e índice atualizados.
Contrato: 10/10 verdes; ambas travas íntegras.
Testes executados: node .sdd/specs/002-coleta-curricular-confiavel/evidence/final-check.cjs → 54/54; sintaxe e CLI nova sessão aprovadas.
Pendências: Nenhuma da implementação. Outras 11 referências aguardam avaliação curricular; layouts não suportados/PDFs indicam revisão em vez de completude.

## Checklist de Release
- [X] Setup concluído.
- [X] US1/US2 concluídas.
- [X] Coleta DSA validada e limitações apresentadas.
- [X] Contratos verdes e travas íntegras.
- [X] E2E local e rede real identificados separadamente.
- [X] Documentação e retomada verificadas.
