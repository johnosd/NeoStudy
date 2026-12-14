# Tasks: Pesquisa de cursos de referência

**Feature**: 001-pesquisa-cursos-referencia
**Ordem**: Setup → US1/P1 → US2/P2 → US3/P3 → Polish. Nenhuma task autoriza alterar contratos ou dados legados.

## Path Conventions

- Documentos: .sdd/specs/001-pesquisa-cursos-referencia/.
- Núcleo: lib/cursos/*.cjs; API pública em lib/cursos/index.cjs, já criada com stubs.
- CLI: scripts/cursos.cjs. Skill de produto: .agents/skills/neostudy-cursos/SKILL.md.
- Contratos travados: tests/contracts/001-pesquisa-cursos-referencia.test.cjs e contract-tests.lock da feature. Não escrever nem editar esses testes durante execução.
- Complementares: tests/cursos/*.test.cjs. Nenhum teste usa rede por padrão.
- Cursos novos: {guid}-{nome-curso}/project.json, state/*.json, data/cursos e data/vaga, conforme data-model.md.
- Legado preservado: 123456789asd-Foward-Engineer/data/vagas e scripts/linkedin.
- Tasks sem [P] são sequenciais; [P] só permite trabalho em arquivos independentes depois de seus pré-requisitos. Não há autorização implícita para subagentes.
- Ler contracts/core.md e logic/persistencia-e-coleta.md antes de implementar. Ao criar a skill de produto, seguir a skill skill-creator disponível no ambiente, sem ampliar escopo.

## Phase 0 - Setup

### Goal

Confirmar os pré-requisitos e a linha de base sem confundir planejamento com implementação.

### Contrato da fase

Os cinco contratos já existem e devem permanecer vermelhos no começo. Não é uma task escrevê-los.

### Implementation

- [X] T001 Conferir .planning/memory/constitution.md e rodar o gate execute; registrar a leitura em plan.md → Execution Notes.
- [X] T002 Verificar lib/cursos/index.cjs e a trava com scripts/check-contract-tests.cjs; confirmar que somente os stubs estão implementados e não executar --write.
- [X] T003 Registrar em plan.md → Execution Notes os comandos reais e o baseline: contratos 0/5 e legado 3/3; verificar sintaxe dos scripts .planning/scripts/powershell e scripts/check-contract-tests.cjs sem mudar as definições de pronto.

### Tests

Não criar novos testes nesta fase. Rodar os contratos e a suíte legada existentes; erro de importação/sintaxe não é o vermelho esperado.

### Critério de Conclusão

Gate execute aprovado, trava íntegra, cinco falhas por not implemented nos stubs e três testes legados verdes. Nenhuma aquisição externa ou modificação de dados legados.

### Registro da Fase

Status: Concluída em 2026-12-02. Modo pausado; US1 ainda não iniciada.
Feito: T001–T003 concluídas; contexto e gate execute conferidos, stubs e lock inspecionados, baseline executado. Script de status compatibilizado com -Json sem -Status e progresso idempotente calculado somente pelas tasks Txxx, sem duplicar o checklist.
Contrato: node --test --test-reporter=tap tests/contracts/001-pesquisa-cursos-referencia.test.cjs → 0/5 verdes, 5/5 vermelhos esperados por not implemented: createProject, sem skip/todo ou erro de importação/sintaxe; powershell.exe -NoProfile -ExecutionPolicy Bypass -File .planning/scripts/powershell/check-contract-tests.ps1 -Slug 001-pesquisa-cursos-referencia → LOCK OK: 5 contratos, trava íntegra.
Testes executados: baseline dos contratos em uma execução; node --test --test-reporter=tap 123456789asd-Foward-Engineer/scripts/linkedin/coletar.test.cjs → 3/3 verdes com conteúdo fictício local; node --check lib/cursos/index.cjs e node --check scripts/check-contract-tests.cjs → código 0. Scripts PowerShell exercitados por invocação real. Recálculo e status explícito verificados uma vez cada; -Json preserva Em Execução e repetir o recálculo não altera o backlog.
Pendências: nenhuma no Setup. US1–US3 e coleta real ainda pendentes, conforme fases seguintes. Não houve mudança de contratos/verificador nem de dados legados.

## Phase 1 - US1 / P1: Iniciar e retomar projetos

### Goal

Criar projetos distintos com pastas corretas e retomar por GUID sem perda.

### Contrato da fase

C01 — cria projetos distintos e ambas as pastas.
C02 — retoma por identidade e rejeita saída da raiz.

~~~powershell
node --test --test-reporter=tap tests/contracts/001-pesquisa-cursos-referencia.test.cjs
powershell.exe -NoProfile -ExecutionPolicy Bypass -File .planning/scripts/powershell/check-contract-tests.ps1 -Slug 001-pesquisa-cursos-referencia
~~~

### Implementation

- [X] T004 Implementar lib/cursos/store.cjs: contenção por realpath, snapshots cumulativos versionados, schema e writer lock, seguindo logic/persistencia-e-coleta.md. Validar projeto em cada operação pública → contratos: C02, C05.
- [X] T005 Conectar a API pública de lib/cursos/index.cjs a lib/cursos/project.cjs; manter as seis assinaturas de contracts/core.md. Não implementar rede no núcleo → contratos: C01, C02.
- [X] T006 Implementar createProject em lib/cursos/project.cjs: nome preservado, slug Windows seguro, UUID v4, mkdir exclusivo, data/cursos e data/vaga, estado inicial, colisão sem sobrescrita → contrato: C01.
- [X] T007 Implementar openProject em lib/cursos/project.cjs: GUID validado, projeto único dentro da raiz, metadados conferidos, diretório real e dados preservados → contrato: C02.
- [X] T008 Criar scripts/cursos.cjs com create/resume, root e GUID explícitos, saída JSON e erros públicos conforme contracts/core.md → contratos: C01, C02.

### Tests

- [X] T009 Criar tests/cursos/project.test.cjs para nome vazio/reservado/separadores, colisão, raiz/projeto com junction ou symlink quando a plataforma permitir, lock ocupado e snapshot corrompido. Testar sem rede, em diretórios temporários exclusivos.

### Critério de Conclusão

node --test --test-reporter=tap tests/contracts/001-pesquisa-cursos-referencia.test.cjs → C01/C02 verdes; C03–C05 podem continuar vermelhos por stubs de pesquisa/coleta. A contagem total deve continuar cinco e a trava íntegra. node --test tests/cursos/project.test.cjs → verde; CLI cria/retoma e preserva dados. O retorno não zero da suíte completa nesta fase é esperado somente por funcionalidades posteriores.

### Registro da Fase

Status: Concluída em 2026-12-02; modo contínuo autorizado pelo usuário.
Feito: T004–T009: store, identidade e CLI create/resume implementados. Testes sem rede, com colisão e junction.
Contrato: 2/5 verdes (C01/C02); C03–C05 vermelhos por recordSearch ainda em stub; trava íntegra.
Testes executados: node --test tests/cursos/project.test.cjs: 5/5; node --test --test-reporter=tap tests/contracts/001-pesquisa-cursos-referencia.test.cjs: 2/5, esperado.
Pendências: Prosseguir US2/T010–T012 em modo contínuo.

## Phase 2 - US2 / P2: Pesquisar e selecionar referências

### Goal

Persistir resultados reais de pesquisa, apresentar links e justificar prioridade sem inventar reputação.

### Contrato da fase

Não há contrato novo nesta fase. O orçamento priorizou US1 e preservação/cobertura em US3. recordSearch é a preparação pública dos contratos C03–C05.

### Implementation

- [X] T010 Implementar recordSearch e seleção em lib/cursos/references.cjs e lib/cursos/index.cjs: validação de metadados/evidências, referências diretas/adjacentes, atualização com histórico, seleção explícita sobre prioridade, busca vazia e aliases sem fusão especulativa. Seguir logic/persistencia-e-coleta.md → preparação dos contratos: C03, C04, C05.
- [X] T011 Implementar search em scripts/cursos.cjs e criar .agents/skills/neostudy-cursos/SKILL.md com iniciar/retomar/pesquisar/listar/selecionar: consultar fontes mundiais, usar ferramentas disponíveis, registrar consultas e limites, apresentar em português e persistir pesquisa.json via CLI. Explicar como selecionar todas ou outras referências; não exigir confirmação redundante da seleção padrão priorizada.

### Tests

- [X] T012 Criar tests/cursos/references.test.cjs: metadados/evidências ausentes, reputação insufficient explícita, idiomas variados, resultados vazios, aliases, IDs inexistentes e seleção vazia diferente de todas. Confirmar persistência com nova sessão.

### Critério de Conclusão

node --test tests/cursos/references.test.cjs → verde. C01/C02 continuam verdes e a trava íntegra. Com referências fornecidas a skill/CLI produz lista rastreável em português; pesquisa externa real será comprovada no Polish. Nenhum programa pode ser chamado de conceituado sem evidência.

### Registro da Fase

Status: Concluída em 2026-12-02; modo contínuo autorizado pelo usuário.
Feito: T010–T012: pesquisa estruturada, validação de reputação, histórico e seleção; skill local criada.
Contrato: C01/C02 verdes; C03–C05 seguem em stub de coleta; trava íntegra.
Testes executados: node --test tests/cursos/references.test.cjs: 3/3 verdes; validação oficial da skill pendente de PyYAML no Python padrão.
Pendências: Prosseguir US3; resolver dependência do validador da skill no Polish.

## Phase 3 - US3 / P3: Coletar, incorporar e relatar

### Goal

Preservar materiais reais e suas versões, registrando cobertura, falhas e pendências acionáveis.

### Contrato da fase

C03 — conserva bytes e continua após pendência e falha.
C04 — resumo nunca conta como integral e pendências são explícitas.
C05 — arquivo manual exige verificação e preserva versões.

~~~powershell
node --test --test-reporter=tap tests/contracts/001-pesquisa-cursos-referencia.test.cjs
powershell.exe -NoProfile -ExecutionPolicy Bypass -File .planning/scripts/powershell/check-contract-tests.ps1 -Slug 001-pesquisa-cursos-referencia
~~~

### Implementation

- [X] T013 Implementar lib/cursos/materials.cjs: persistir bytes completos, SHA256, tamanho, origem, data, método e nome seguro; separar originais de derivados e preservar versões conforme data-model.md → contratos: C03, C05.
- [X] T014 Implementar avaliação de cobertura em lib/cursos/materials.cjs: resumo e partes faltantes impedem integralidade; avaliação ausente vira parcial, integral exige justificativa/partes verificadas; entrega manual não verificada não encerra pendência → contratos: C04, C05.
- [X] T015 Criar lib/cursos/acquire-http.cjs: GET público por fetch, timeout, limite de bytes/redirecionamentos, validação de URL/destino e tipo, sem autenticação, com resultados restrito/indisponível/falha. Sem retries ilimitados nem arquivo truncado apresentado como original → contrato: C03, via porta acquire.
- [X] T016 Criar lib/cursos/acquire-capture.cjs e completar .agents/skills/neostudy-cursos/SKILL.md: exportar/importar captura integral de página dinâmica, verificar abas/links, guardar ementa derivada com vínculo ao original; se ferramenta não exportar íntegra, registrar limite e pendência → contratos: C03, C04.
- [X] T017 Implementar collectReferences em lib/cursos/index.cjs com lib/cursos/references.cjs e lib/cursos/store.cjs: seleção explícita/padrão, lote sequencial, salvar cada tentativa, continuidade após falha externa e interrupção em falha de storage; registrar link e próximo passo de pending_manual → contratos: C03, C04.
- [X] T018 Implementar importManual em lib/cursos/index.cjs e lib/cursos/materials.cjs: vínculo ao programa, bytes preservados, avaliação explícita, resolução apenas verificada e histórico sem sobrescrita → contrato: C05.
- [X] T019 Acrescentar collect/import-manual a scripts/cursos.cjs, validar aquisicoes.json/avaliacao.json e compor os adaptadores; saídas/retornos conforme contracts/core.md → contratos: C03, C05.
- [X] T020 Implementar getReport em lib/cursos/report.cjs e lib/cursos/index.cjs, comando report em scripts/cursos.cjs e apresentação na skill: originais, derivados, fontes não selecionadas, histórico, cobertura conservadora e pendências em português → contratos: C03, C04, C05.

### Tests

- [X] T021 Criar tests/cursos/materials.test.cjs: falha durante escrita, artefatos órfãos preservados, nome inseguro, versões repetidas/alteradas, tentativas persistidas e retomada após erro; dados manuais sem origem não resolvem pendência.
- [X] T022 Criar tests/cursos/adapters.test.cjs com transporte injetado/fixtures locais: timeout, limite de tamanho, redirect inválido/loop, destinos privados, login disfarçado de PDF, HTML dinâmico parcial e preservação de bytes. Não acessar rede externa nos testes.
- [X] T023 Criar tests/cursos/cli.test.cjs e tests/cursos/e2e.test.cjs: fluxo de CLI em workspace temporário, pesquisa estruturada, arquivo/captura/restrição fictícios, retorno 0/1/2, relatório, nova sessão e arquivo manual. Marcar fixtures como fictícias.

### Critério de Conclusão

node --test --test-reporter=tap tests/contracts/001-pesquisa-cursos-referencia.test.cjs → 5/5 verdes, e check-contract-tests.ps1 íntegro. Os testes complementares de materials/adapters/cli/e2e devem passar. CLI e skill não podem dizer que houve coleta externa real por causa das fixtures locais.

### Registro da Fase

Status: Concluída em 2026-12-02; modo contínuo autorizado pelo usuário.
Feito: T013–T023: coleta, materiais originais, versões, pendências, importação e relatório implementados; validador oficial da skill aprovado em uv temporário.
Contrato: 5/5 verdes; trava íntegra.
Testes executados: Materiais 5/5, adaptadores 6/6, CLI/E2E local 3/3; skill: Skill is valid!. Sem rede nos testes.
Pendências: Polish/T024–T026: documentação final e evidência externa real.

## Phase 4 - Polish e validação real

### Goal

Comprovar o fluxo operacional e registrar com precisão a cobertura realmente alcançada.

### Contrato da fase

Todos os cinco contratos permanecem verdes e travados.

### Implementation

- [X] T029 Ad-hoc da revisão final: ajustar em lib/cursos/acquire-http.cjs a máscara de blocos IPv4 especiais para não recusar faixas públicas vizinhas; adicionar regressão em tests/cursos/adapters.test.cjs, conforme registro IANA. Nenhum acesso adicional à rede é necessário para os testes.
- [X] T028 Ad-hoc da revisão de T024: impedir que importação manual não verificada seja contada como integral mesmo sem pendência prévia, em lib/cursos/materials.cjs; adicionar regressão em tests/cursos/materials.test.cjs e sincronizar data-model.md. → contrato: C05.
- [X] T027 Ad-hoc descoberta durante T024: corrigir detecção de formulário auxiliar em lib/cursos/acquire-http.cjs, preservar conteúdo programático público e distinguir restrição de brochure; persistir acesso revisado em lib/cursos/materials.cjs e projetar em lib/cursos/report.cjs sem apagar tentativas. Acrescentar regressão em tests/cursos/adapters.test.cjs e tests/cursos/materials.test.cjs. → contratos: C03, C04.

- [X] T025 Criar README.md e revisar .agents/skills/neostudy-cursos/SKILL.md com instalação mínima, comandos, formatos, estados, preservação/retomada, recuperação conservadora, limites e futura reutilização web sem stack presumida. Atualizar somente as seções de execução de plan.md ao registrar progresso.
- [X] T026 Conferir cobertura desta matriz, atualizar registros de fase em tasks.md e notas de execução em plan.md, e preparar handoff atualizado para sdd-converge; não registrar Convergida ou conclusão integral com gate real pendente.

### Tests

- [X] T024 Executar quickstart.md: pesquisar Forward Deployed Engineer, coletar página pública real e arquivo original real quando disponível, registrar restrição real se encontrada e entrega manual se fornecida, retomar e gerar relatório. Salvar datas, URLs, GUID, caminhos, hashes e limitações em evidence/real-validation.md. Gate não atendido deve ficar explicitamente pendente; nunca fabricar material para simular coleta real.

### Critério de Conclusão

Contratos 5/5 verdes e trava íntegra; testes complementares e legado verdes; sintaxe dos .cjs validada; quickstart ponta a ponta realizado com evidências reais pertinentes às integrações alteradas. Pendências externas continuam explícitas e impedem afirmar conclusão integral quando faltarem evidências obrigatórias. Nenhum deploy ou hardware físico específico é exigido.

### Registro da Fase

Status: Concluída em 2026-12-02; modo contínuo autorizado pelo usuário.
Feito: Polish concluído: T024–T029, incluindo três correções descobertas e registradas. README, skill, quickstart, handoff e evidências sincronizados. Pesquisa real de 12 programas, originais de 10, dois PDFs e 10 derivados de texto.
Contrato: 5/5 verdes; trava íntegra.
Testes executados: Suíte integrada 35/35 (5 contratos, 27 complementares, 3 legados), zero skip/todo; sintaxe e skill aprovadas; retomada real e hashes dos 24 artefatos conferidos.
Pendências: sdd-converge 001-pesquisa-cursos-referencia. A coleta tem 4 integrais/5 parciais/2 pendências de conteúdo, registradas em evidence/real-validation.md.

## Checklist de Release

- [X] Setup confirmado com baseline registrado e constitution atendida.
- [X] US1 pronta: criação distinta, pastas corretas e retomada por GUID.
- [X] US2 pronta: pesquisa/lista e seleção rastreáveis com prioridades justificadas.
- [X] US3 pronta: materiais preservados, cobertura honesta e importação manual sem perda.
- [X] Todos os cinco contratos verdes e check-contract-tests.ps1 íntegro.
- [X] Testes complementares, E2E local e regressão legada aprovados.
- [X] Integrações externas alteradas com evidência real conforme quickstart; limitações e pendências declaradas.
- [X] Nenhum dado pessoal enviado nem serviço pago usado sem autorização; nenhum dado legado alterado.
- [X] README, skill e registros de fase atualizados.
- [X] Analyze/handoff relidos e caminho pronto para sdd-converge.

## Traceability

| Origem | Tasks |
| --- | --- |
| FR-001 | T005, T006, T008, T009 |
| FR-002 | T006, T009 |
| FR-003 | T004, T007, T008, T009, T023 |
| FR-004 | T010, T011, T012, T024 |
| FR-005 | T010, T011, T012 |
| FR-006 | T011, T020, T023, T025 |
| FR-007 | T010, T011, T012, T024 |
| FR-008 | T010, T011, T012, T017, T019 |
| FR-009 | T013, T014, T016, T024 |
| FR-010 | T013, T015, T016, T024 |
| FR-011 | T013, T018, T020, T021 |
| FR-012 | T014, T017, T020, T022 |
| FR-013 | T015, T016, T017, T019, T024 |
| FR-014 | T018, T019, T021, T023 |
| FR-015 | T020, T023, T024 |
| FR-016 | T004, T017, T021, T023 |
| FR-017 | T005, T010, T020, T025 |
| SC-001 | T006, T009, T023, T024 |
| SC-002 | T010, T011, T012, T024 |
| SC-003 | T013, T018, T020, T021, T024 |
| SC-004 | T013, T015, T016, T017, T022, T023, T024 |
| SC-005 | T018, T021, T023, T024 |
| SC-006 | T014, T020, T023, T024 |

T024 comprova o cenário externo quando as condições reais existem; ausência de arquivo público/restrição/arquivo manual deve constar da evidência como limitação ou pendência, conforme quickstart e constitution.
