# Implementation Plan: Pesquisa de cursos de referência

**Feature**: 001-pesquisa-cursos-referencia | **Date**: 2026-12-02 | **Stage**: Planejamento
**Spec**: [spec.md](spec.md)

## Summary

Entregar uma skill local que inicia projetos de curso, pesquisa referências com as ferramentas do agente e obtém conteúdos programáticos reais. Um núcleo Node.js recebe entradas estruturadas, aplica regras e preserva evidências; adaptadores separados adquirem bytes por HTTP público ou importam capturas do navegador. O agente interpreta relevância e conteúdo publicado, mas essa interpretação, suas fontes e suas limitações ficam persistidas, sem depender da conversa.

Não há servidor web, banco, autenticação, fornecedor de IA ou pesquisa de vagas nesta feature. A aplicação web poderá chamar a mesma interface pública posteriormente, mas terá design próprio.

## Technical Context

| Aspecto | Evidência / decisão |
| --- | --- |
| Ambiente real | Windows, PowerShell, J:/NeoStudy; Node.js instalado v22.16.0. |
| Linguagem/convenção | JavaScript CommonJS, arquivos .cjs; coletor existente usa node:fs/promises, node:crypto, node:util e node:test. |
| Dependências existentes | Somente o subprojeto 123456789asd-Foward-Engineer/scripts/linkedin/package.json: Node >=22, Playwright 1.65.2 fixado. Não há package.json na raiz. |
| Dependências novas | Nenhuma dependência de runtime externa ao Node.js para o núcleo, CLI e HTTP. Ferramentas de pesquisa/navegação pertencem ao agente. |
| Storage | Diretórios de curso na raiz configurada; JSON versionado e artefatos imutáveis; SHA256 de bytes. Uso local individual. |
| Testes | node:test + node:assert/strict. Contratos novos separados dos três testes existentes de vagas. |
| Rede | Somente adaptadores; núcleo recebe acquire injetado. HTTP público por fetch; páginas dinâmicas via captura das ferramentas de navegador disponíveis ao agente. |
| Plataforma futura | Aplicação web desejada; framework, hosting e banco permanecem fora desta decisão. |
| Limites operacionais | Uma mutação por projeto; referências adquiridas sequencialmente. HTTP: timeout padrão 60 s, máximo 5 redirecionamentos e 100 MiB por artefato; exceder limite gera falha explícita, sem arquivo truncado apresentado como original integral. |
| Performance | Sem SLA de descoberta/download, que dependem das fontes. Relatório local não realiza rede. |
| Escala | Projetos locais de uma pessoa; sem multi-tenancy, scheduler ou filas. |
| Git / ADRs | Diretório não é um repositório Git; branch não disponível. Nenhuma ADR existente encontrada. Não executar git init por consequência deste plano. |
| Bootstrap SDD | Constitution, templates mínimos, gate de pré-requisitos, status e adaptador de trava criados neste planejamento. new-feature.ps1 não foi criado: não é necessário para planejar a spec existente. |
| Build/tipos/lint | Nenhum comando/configuração correspondente na raiz. Usar node --check e testes; não inventar npm test na raiz. |

Documentação consultada via Context7: /nodejs/node, versão solicitada 22, documentação servida v22.23.4; runtime real permanece 22.16.0. APIs escolhidas já existem no runtime verificado. Referências: [node:test](https://github.com/nodejs/node/blob/v22.23.4/doc/api/test.md), [fs](https://github.com/nodejs/node/blob/v22.23.4/doc/api/fs.md), [globals/fetch](https://github.com/nodejs/node/blob/v22.23.4/doc/api/globals.md). Não atualizar o runtime nem a dependência do coletor existente para implementar esta feature.

## Decisões Invariantes

- D-001: Base inicial Node.js/CommonJS sem dependência externa nova; núcleo não importa ferramentas do agente nem chama rede.
- D-002: Raiz explícita por comando; projeto retomado por GUID, nunca pelo nome ou por estado implícito da conversa. Pastas novas usam UUID v4 e nome normalizado, preservando o nome informado.
- D-003: data/vaga é criada somente em projetos novos; data/vagas e a pasta 123456789asd-Foward-Engineer existentes não são migradas nem renomeadas.
- D-004: Evidência original é imutável. Bytes adquiridos, URL final, URL de referência, data, método e SHA256 são registrados. Derivados são identificados separadamente.
- D-005: Sucesso HTTP, extração de um DOM ou hash correto não provam integralidade. A avaliação de cobertura é explícita, conservadora e vinculada às partes verificadas.
- D-006: E-mail/cadastro/login produzem pending_manual com link e próximo passo. O fluxo não preenche formulários, usa cookies pessoais nem compra acesso.
- D-007: Um arquivo manual não encerra uma pendência automaticamente: exige vínculo à referência e avaliação verificada; versões anteriores permanecem.
- D-008: Seleção explícita do usuário prevalece sobre priorização. Sem seleção, usar as referências marcadas como prioritárias na lista persistida e apresentada; seleção vazia não equivale a todas.
- D-009: Snapshots JSON imutáveis e gravação exclusiva por projeto; preservar commits anteriores e artefatos órfãos em interrupção. Não iniciar banco/serviço para esta fase.
- D-010: Testes de contrato existentes e lock não são editáveis pelo executor. Futuro endpoint web exige revisão própria de autenticação, isolamento, acesso de rede e concorrência antes de exposição.

## Constitution Check

| Princípio real | Pré-Design | Pós-Design | Evidência de atendimento no design |
| --- | --- | --- | --- |
| I. Originais e proveniência | PASS | PASS | Artefatos imutáveis com SHA256, metadados, C03/C05, modelo de dados e T013–T019. |
| II. Cobertura honesta | PASS | PASS | Estados separados, avaliação conservadora, relatório por referência, C04 e T014/T017/T020. |
| III. Regras independentes das ferramentas | PASS | PASS | API CommonJS, acquire injetado, adaptadores/CLI separados, T005/T010/T015/T016. |
| IV. Preservação e retomada | PASS | PASS | GUID, contenção de caminhos, snapshots e writer lock, C01/C02/C05, T004/T006/T007/T018. |
| V. Qualidade verificável | PASS | PASS | Cinco contratos vermelhos travados; regressão 3/3; T021–T026 e quickstart exigem evidência real separada. |

PASS avalia o design; não afirma que os stubs implementam os princípios. Nenhuma exceção à constitution ou ADR necessária.

## Project Structure

Estrutura observada antes do design, preservada:

~~~text
J:/NeoStudy/
  .agents/skills/                  skills locais, incluindo sdd-*
  .claude/                        cópias de skills existentes
  .docs/Plano.md                  visão de produto
  .playwright-mcp/                artefatos existentes de navegação
  .planning/backlog.md
  .sdd/specs/001-pesquisa-cursos-referencia/spec.md
  123456789asd-Foward-Engineer/
    data/vagas/2026-12-02/vagas.md
    scripts/linkedin/
      package.json
      package-lock.json
      coletar.cjs
      coletar.test.cjs
      README.md
      urls-vagas.txt
      node_modules/
~~~

Arquivos adicionados neste planejamento: .planning/memory/constitution.md; .planning/templates/{constitution,plan,tasks}-template.md; .planning/scripts/powershell/{check-prerequisites,check-contract-tests,update-feature-status}.ps1; scripts/check-contract-tests.cjs; tests/contracts/001-pesquisa-cursos-referencia.test.cjs; lib/cursos/index.cjs (stubs); documentação e lock desta feature.

Estrutura proposta para a execução, ainda não implementada:

~~~text
lib/cursos/
  index.cjs                       API pública já semeada por stubs
  project.cjs                     identidade e retomada
  store.cjs                       validação de caminhos e snapshots
  references.cjs                  validação e seleção
  materials.cjs                   bytes, hash, versões e avaliação
  report.cjs                      projeção JSON/Markdown
  acquire-http.cjs                 aquisição HTTP pública isolada
  acquire-capture.cjs              importação de capturas locais
scripts/cursos.cjs                 CLI
.agents/skills/neostudy-cursos/SKILL.md
tests/cursos/                     testes complementares e E2E local
  project.test.cjs
  references.test.cjs
  materials.test.cjs
  adapters.test.cjs
  cli.test.cjs
  e2e.test.cjs
README.md                         documentação operacional nova na raiz
{guid}-{nome-curso}/
  project.json
  state/00000001.json              snapshots imutáveis; sequência crescente
  data/cursos/{materialId}-{nome-original-seguro}
  data/vaga/
~~~

Não colocar o código reutilizável dentro da pasta de um curso. Não copiar node_modules nem depender do coletor LinkedIn para pesquisar cursos.

## Complexity Tracking

Nenhuma violação justificada. Snapshots cumulativos e um writer lock são suficientes para a escala aprovada; banco transacional, servidor e coordenação distribuída foram adiados. Duplicação de metadados entre snapshots é o custo aceito para permitir retomada local auditável sem dependência extra.

## Estratégia de Testes

Ordem: testes unitários de regras e store → cinco contratos/integração de filesystem → E2E local por CLI → coleta real com ferramentas do agente. Os contratos são fixtures fictícias sem rede. Não usar a aprovação local para declarar coleta externa comprovada.

**Contratos**: tests/contracts/001-pesquisa-cursos-referencia.test.cjs, 5/5 casos, SHA256 em contract-tests.lock.

| Caso | Origem / fase | Saída vermelha confirmada em 2026-12-02 |
| --- | --- | --- |
| C01 — cria projetos distintos e ambas as pastas | US1; FR-001/002; SC-001; Fase 1 | not ok 1 — not implemented: createProject |
| C02 — retoma por identidade e rejeita saída da raiz | US1/AC3; FR-003; Constitution IV; Fase 1 | not ok 2 — not implemented: createProject |
| C03 — conserva bytes e continua após pendência e falha | FR-009/010/011/013/016; SC-004; Fase 3 | not ok 3 — not implemented: createProject |
| C04 — resumo nunca conta como integral | FR-012/015; SC-006; Constitution II; Fase 3 | not ok 4 — not implemented: createProject |
| C05 — arquivo manual exige verificação e preserva versões | FR-014; SC-003/005; Constitution I/IV; Fase 3 | not ok 5 — not implemented: createProject |

Execução vermelha real: tests 5, pass 0, fail 5, skipped 0, todo 0; cada falha foi no stub, sem erro de importação/sintaxe. O verificador de escrita rodou o runner e confirmou os cinco motivos antes de gravar a trava. C03–C05 passam por createProject na preparação; sua falha inicial nessa pré-condição é esperada, e o restante permanece executável para a fase correspondente.

Comandos existentes, copiáveis da raiz:

~~~powershell
powershell.exe -NoProfile -ExecutionPolicy Bypass -File .planning/scripts/powershell/check-prerequisites.ps1 -Stage plan -Slug 001-pesquisa-cursos-referencia -Json
node --check lib/cursos/index.cjs
node --test --test-reporter=tap tests/contracts/001-pesquisa-cursos-referencia.test.cjs
powershell.exe -NoProfile -ExecutionPolicy Bypass -File .planning/scripts/powershell/check-contract-tests.ps1 -Slug 001-pesquisa-cursos-referencia
node --test --test-reporter=tap 123456789asd-Foward-Engineer/scripts/linkedin/coletar.test.cjs
~~~

A suíte existente executada após os stubs ficou 3/3 verde, incluindo Chromium local com conteúdo fictício. Nenhuma vaga real foi consultada. O pacote existente contém sua instalação do Playwright; se faltante numa nova máquina, seguir seu README sem mudar a versão travada.

Comandos adicionais, disponíveis somente após as tasks correspondentes:

~~~powershell
node --check scripts/cursos.cjs
node --test tests/cursos/project.test.cjs
node --test tests/cursos/references.test.cjs
node --test tests/cursos/materials.test.cjs tests/cursos/adapters.test.cjs
node --test tests/cursos/cli.test.cjs tests/cursos/e2e.test.cjs
~~~

O adaptador da trava conta o formato usado nestes contratos (test(...) no início da linha) e confirma a contagem real no TAP durante a criação. Não é um parser JavaScript geral. Na verificação, compara hashes dos arquivos travados; não é uma assinatura contra adulteração simultânea da trava. Nunca executar -Write durante sdd-execute. Integridade das ferramentas de checagem também deve ser preservada pelo executor.

Zero scripts de build, TypeScript ou lint na raiz: não aplicáveis nesta fase. A sintaxe dos .cjs criados deve ser validada por node --check. Registre resultados por fase e mantenha evidência real separada conforme quickstart.

## Estado Atual

| Área | Estado |
| --- | --- |
| Execução | Implementada; execução em modo contínuo concluída. |
| Tasks | 29/29 concluídas. |
| Fase atual | 4 — concluída. |
| Contratos | 5/5 verdes; trava íntegra. |
| Validação | Suíte integrada 35/35 (5 contratos, 27 complementares, 3 legados), zero skip/todo; sintaxe e skill aprovadas; retomada real e hashes dos 24 artefatos conferidos. |
| Próximo | sdd-converge 001-pesquisa-cursos-referencia. A coleta tem 4 integrais/5 parciais/2 pendências de conteúdo, registradas em evidence/real-validation.md. |

## Riscos e Decisões

- R-001: Páginas públicas podem omitir módulos ou exigir navegação dinâmica. Capturar todas as partes conhecidas e marcar parcial quando não verificável; HTTP 200 não comprova íntegra.
- R-002: Ferramentas de pesquisa/navegação variam por sessão. Skill deve descobrir ferramentas disponíveis e registrar limitação quando ausentes; não exigir API paga para funcionar localmente.
- R-003: Falha durante persistência pode deixar lock ou bytes órfãos. Snapshots anteriores são conservados; recuperação explícita após verificar que não há writer ativo, sem remoção automática de evidência.
- R-004: Nome/data de curso e pastas legadas divergem do padrão novo. Não migrar automaticamente; novos projetos usam somente o padrão aprovado.
- R-005: Reputação e completude exigem avaliação humana/agente com evidência. Registrar avaliação e incerteza; não prometer validação automática universal.
- R-006: Testes verdes com fixtures não comprovam pesquisa/coleta real. O gate de pronto exige a passada real prevista em quickstart; bloqueios externos ficam pendentes e impedem declarar conclusão integral.

- R-007 (resolvido no Setup/T003): update-feature-status.ps1 criado no bootstrap exigia -Status e não aceitava -Json, impedindo o checkpoint do sdd-execute. Correção inline: status opcional preservado e progresso por tasks Txxx, coluna Progresso e JSON; idempotência e status explícito verificados, sem alteração da definição de pronto.

- R-008 (resolvido/T027): coleta real revelou falsos positivos de restrição em páginas com formulários auxiliares. Refinar detecção por conteúdo e contexto do formulário, preservar página pública com pendência de brochure separada e encerrar restrição anterior apenas quando novo acesso público foi efetivamente revisto; conteúdo pode continuar parcial. Importação manual continua exigindo integralidade verificada.

- R-009 (resolvido/T028): arquivo manual sem verified=true não pode tornar cobertura integral mesmo sem pendência prévia; regressão incluída.
- R-010 (resolvido/T029): máscaras IPv4 especiais estavam amplas demais em 192.0 e 198.51; restringidas aos blocos do registro IANA (https://www.iana.org/assignments/iana-ipv4-special-registry/), mantendo a recusa de destinos privados/reservados e permitindo faixas públicas vizinhas.

## Execution Notes

| Data | Fase/Story | Resumo | Pendência Principal |
| --- | --- | --- | --- |
| 2026-12-02 | Setup — T001/T002 | Handoff, spec, plan, tasks, constitution, modelo, contratos, lógica e quickstart relidos; check-prerequisites.ps1 -Stage execute -Slug 001-pesquisa-cursos-referencia -Json aprovado; check-contract-tests.ps1 íntegro; seis stubs conferidos. | T003: baseline e suporte a progresso. |
| 2026-12-02 | Setup — T003 / checkpoint | Contratos 0/5 verdes e 5/5 vermelhos pelos stubs; regressão legada 3/3 verde; node --check em index.cjs e check-contract-tests.cjs aprovados; trava íntegra no fechamento. R-007 corrigido dentro de T003; -Json, preservação de status e recálculo idempotente aprovados. | Iniciar US1 somente após continuação explícita, conforme modo pausado. |
| 2026-12-02 | Fase 1 | T004–T009: store, identidade e CLI create/resume implementados. Testes sem rede, com colisão e junction. 2/5 verdes (C01/C02); C03–C05 vermelhos por recordSearch ainda em stub; trava íntegra. node --test tests/cursos/project.test.cjs: 5/5; node --test --test-reporter=tap tests/contracts/001-pesquisa-cursos-referencia.test.cjs: 2/5, esperado. | Prosseguir US2/T010–T012 em modo contínuo. |
| 2026-12-02 | Fase 2 | T010–T012: pesquisa estruturada, validação de reputação, histórico e seleção; skill local criada. C01/C02 verdes; C03–C05 seguem em stub de coleta; trava íntegra. node --test tests/cursos/references.test.cjs: 3/3 verdes; validação oficial da skill pendente de PyYAML no Python padrão. | Prosseguir US3; resolver dependência do validador da skill no Polish. |
| 2026-12-02 | Fase 3 | T013–T023: coleta, materiais originais, versões, pendências, importação e relatório implementados; validador oficial da skill aprovado em uv temporário. 5/5 verdes; trava íntegra. Materiais 5/5, adaptadores 6/6, CLI/E2E local 3/3; skill: Skill is valid!. Sem rede nos testes. | Polish/T024–T026: documentação final e evidência externa real. |
| 2026-12-02 | Fase 4 | Polish concluído: T024–T029, incluindo três correções descobertas e registradas. README, skill, quickstart, handoff e evidências sincronizados. Pesquisa real de 12 programas, originais de 10, dois PDFs e 10 derivados de texto. 5/5 verdes; trava íntegra. Suíte integrada 35/35 (5 contratos, 27 complementares, 3 legados), zero skip/todo; sintaxe e skill aprovadas; retomada real e hashes dos 24 artefatos conferidos. | sdd-converge 001-pesquisa-cursos-referencia. A coleta tem 4 integrais/5 parciais/2 pendências de conteúdo, registradas em evidence/real-validation.md. |

PRÓXIMO: sdd-converge 001-pesquisa-cursos-referencia. A coleta tem 4 integrais/5 parciais/2 pendências de conteúdo, registradas em evidence/real-validation.md.

Comandos executados neste checkpoint, a partir de J:/NeoStudy:

~~~powershell
powershell.exe -NoProfile -ExecutionPolicy Bypass -File .planning/scripts/powershell/check-prerequisites.ps1 -Stage execute -Slug 001-pesquisa-cursos-referencia -Json
node --test --test-reporter=tap tests/contracts/001-pesquisa-cursos-referencia.test.cjs
node --test --test-reporter=tap 123456789asd-Foward-Engineer/scripts/linkedin/coletar.test.cjs
node --check lib/cursos/index.cjs
node --check scripts/check-contract-tests.cjs
powershell.exe -NoProfile -ExecutionPolicy Bypass -File .planning/scripts/powershell/check-contract-tests.ps1 -Slug 001-pesquisa-cursos-referencia
powershell.exe -NoProfile -ExecutionPolicy Bypass -File .planning/scripts/powershell/update-feature-status.ps1 -Slug 001-pesquisa-cursos-referencia -Json
~~~

## Arquivos Principais

- lib/cursos/ — núcleo e adaptadores.
- scripts/cursos.cjs — interface CLI.
- tests/cursos/ — testes complementares locais.
- .agents/skills/neostudy-cursos/SKILL.md — fluxo operacional, quando criada.
- .sdd/specs/001-pesquisa-cursos-referencia/tasks.md — progresso e registros.

## Cuidados para Retomada

- Handoff atualizado ao fim da execução; em divergência, priorizar Estado Atual e tasks.md. Não há stubs restantes.
- Progresso conta somente checkboxes de tasks Txxx; o Checklist de Release não infla a porcentagem. Atualizar com -Slug e -Json sem informar -Status preserva Em Execução.
- Não executar -Write/--write nem alterar contratos/verificador. Modo contínuo foi explicitamente autorizado pelo usuário; execução concluída.
- Suíte integrada final 35/35 verde; feature implementada e coleta parcial são estados distintos. Não marcar pendências de material como se tivessem sido obtidas.
