# Implementation Plan: Coleta curricular confiável

## Summary
Acrescentar uma camada curricular ao armazenamento existente, com navegação limitada, adaptador de navegador opcional, provas por item e relatórios separados. Não alterar contratos 001.

## Technical Context
Windows, Node.js >=22, CommonJS, node:test; snapshots JSON imutáveis e materiais com SHA256. Sem manifest npm raiz. Playwright 1.65.2 já existe no coletor legado; adaptador aceita módulo explicitamente configurado, sem alterar dependências legadas. Núcleo não importa Playwright.
Documentação atual consultada via Context7 /microsoft/playwright: contextos isolados, page.evaluate/content, locators, browser lifecycle.

## Decisões Invariantes
- curriculum.cjs expõe evaluateCurriculum, collectCurriculum, getCurriculumReport.
- Persistir originais/derivados pelo persistMaterial com lock e snapshots; curriculumRuns é campo opcional aditivo, sem migração destrutiva.
- Uma execução publica progresso página por página. Retomada de leitura conserva execução parcial; nova coleta é nova versão, sem reciclar completude antiga.
- Status curricular verified/partial/insufficient/not_evaluated independente de status de download.
- visited por URL canônica sem fragmento. BFS limitado: 12 páginas, profundidade 3; host explicitamente permitido; até 100 expansões por página. Links pendentes registrados.
- Módulo exige scope=curriculum, título, locator e evidência no texto e original. Verificação exige todos os tópicos e enumeração completa. Não usar tamanho do arquivo como indicador.
- Descoberta heurística conservadora: região principal/artigo, links de ementa/trilha/saiba mais/componentes; excluir menu, footer, comentários e bônus. Perfil LearnWorlds genérico e estruturas HTML semânticas; layout não suportado fica explícito.
- PDF acessível é preservado; extração curricular exige revisão específica quando não suportada. Nenhuma ausência é transformada em ementa vazia verificada.
- Snapshot renderizado representa DOM, não resposta HTTP. Quando acordeão fecha outros, capturar cada painel expandido em original próprio e manter a evidência de todos.
- Sem autenticação, credenciais, compras ou contornar bloqueios.

## Constitution Check
| Princípio | Pré-Design | Pós-Design | Evidência |
| --- | --- | --- | --- |
| Originais/proveniência | OK | OK | Hashes, originais e derivados vinculados |
| Cobertura honesta | OK | OK | Diagnósticos, status separado, denominador desconhecido |
| Regras independentes | OK | OK | Adaptador acquirePage injetado |
| Preservação/retomada | OK | OK | Snapshots imutáveis, novas execuções |
| Qualidade verificável | OK | OK | 5 contratos, E2E local e coleta real separados |

## Project Structure
lib/cursos/{curriculum,curriculum-dom,acquire-browser}.cjs novos; index.cjs/report.cjs existentes.
scripts/cursos.cjs CLI; tests/contracts/002-coleta-curricular-confiavel.test.cjs travado;
tests/cursos/curriculum*.test.cjs complementares.
.sdd/specs/002-coleta-curricular-confiavel/evidence/ para validação; coleção real GUID be57a0ac-343b-4044-be66-f7d9b09cc1cb.

## Complexity Tracking
Nenhuma violação. Adaptador opcional evita dependência de navegador no núcleo e preserva a stack futura em aberto.

## Estratégia de Testes
Contratos: node --test tests/contracts/002-coleta-curricular-confiavel.test.cjs
Travas: node scripts/check-contract-tests.cjs --slug 002-coleta-curricular-confiavel
e --slug 001-pesquisa-cursos-referencia.
Vermelho confirmado: C01/C02 not implemented: evaluateCurriculum; C03/C04 not implemented: collectCurriculum; C05 not implemented: getCurriculumReport. 5/5 falhas esperadas, sem skip.
C01 FR001/002; C02 FR003/005; C03 FR004/008; C04 FR006/007; C05 FR009/011.
Regressão final: node --test tests/contracts/*.test.cjs tests/cursos/*.test.cjs 123456789asd-Foward-Engineer/scripts/linkedin/coletar.test.cjs
Windows: runner será invocado com lista explícita descoberta, sem depender da expansão do shell.
Unitários → contratos → navegador local fictício → rede real DSA. Sem build/lint configurado; node --check nos arquivos alterados.
Validar todos hashes antigos e novos, retomada e CLI report. Não repetir rede sem motivo.

## Estado Atual
| Área | Estado |
| --- | --- |
| Implementação | Implementada, 8/8 tasks |
| Contratos | 10/10 e ambas travas íntegras |
| Regressão | 54/54 |
| DSA | 4/4, 77 seções, 1729 itens |
| Preservação | 24 hashes anteriores e 119 materiais verificados |
| Demais fontes | Não avaliadas curricularmente, sinalização explícita |

## Riscos e Decisões
| ID | Risco | Mitigação |
| --- | --- | --- |
| R-001 | Layout não reconhecido | Resolvido: Reportar insuficiência; adaptadores extensíveis |
| R-002 | Acordeão único perde painéis anteriores | Resolvido: Capturas por painel com evidência individual |
| R-003 | Fonte anuncia curso sem disponibilizar ementa | Resolvido: Pendência explícita, não marcar formação integral |
| R-004 | Redirecionamentos/hosts | Resolvido: Validar HTTPS público e host; bloquear navegações fora do escopo |
| R-005 | Contagem esperada não inferível | Resolvido: Denominador desconhecido, revisão necessária |

## Execution Notes
| Data | Fase/Story | Resumo | Pendência Principal |
| --- | --- | --- | --- |
| 2026-12-02 | Setup | 24 hashes de baseline e contratos preservados | Stories |
| 2026-12-02 | US1/US2 | Núcleo, DOM, CLI e 5 contratos verdes | Rede real |
| 2026-12-02 | US3/Polish | DSA 4/4, exceção pública de catálogo, 54 testes e docs | Convergência |

PRÓXIMO: sdd-converge 002-coleta-curricular-confiavel.

## Arquivos Principais
lib/cursos/curriculum.cjs; curriculum-dom.cjs; acquire-browser.cjs; report.cjs; scripts/cursos.cjs; tests/cursos/curriculum*.test.cjs; evidence/real-validation.md.

## Cuidados para Retomada
Não modificar contratos/travas existentes; não sobrescrever arquivos da coleção. Scripts de coleta antiga não devem ser reexecutados.
R-006: Descoberto em T006: LearnWorlds carrega ementas por POST público /api/learner/products. Permitir somente consulta de curso com chaves de catálogo validadas, rejeitando dados pessoais e POSTs arbitrários. Primeira tentativa insuficiente preservada.


## Checkpoint de execução — 2026-12-02
Setup: 24 hashes anteriores salvos em evidence/baseline.json. Núcleo e CLI implementados; contratos 001/002 10/10 verdes. Testes complementares: 8 núcleo e 5 navegador; consulta pública 1 adicional.
Primeira rede DSA preservou seis páginas e diagnosticou ementas ausentes. A consulta POST pública de catálogo, necessária à renderização, foi identificada e recebeu exceção estrita. Nova coleta em andamento. Nenhum dado pessoal fornecido.
Checkpoint resolvido: DSA 4/4, índice publicado e suite 54/54. Próximo: convergência.

## Resultado Final

Convergida em 2026-12-02, sem achados acionáveis. 8/8 tasks; contratos 001/002 10/10 aprovados e travas íntegras; regressão final 54/54. O núcleo preserva originais e oferece navegação e avaliação curricular independente do mecanismo de acesso. DSA: quatro componentes públicos, 77 seções e 1729 itens com evidências; 24 arquivos anteriores intactos e 119 materiais verificados. README e skill atualizados durante execução.

Desvio registrado: consulta POST pública de catálogo LearnWorlds exigiu exceção estrita de leitura; schema/host validados, sem formulários ou dados pessoais. Primeira execução insuficiente preservada, segunda verificada. A avaliação de outros provedores, layouts desconhecidos e extração/OCR de documentos permanecem limitações explícitas do produto; não são apresentados como coleta integral. tasks.md permaneceu byte-idêntico durante convergência. Detalhes em evidence/convergence.json e real-validation.md.
