# Tasks: Painel local de cursos
## Path Conventions
lib/painel, web/painel, tests/painel e scripts na raiz existente.
## Phase 1 - Setup
### Goal
Fixar escopo e invariantes.
### Contrato da fase
Cinco contratos travados; todos vermelhos por stubs.
### Implementation
- [X] T001 Especificar MVP, planejar e travar contratos; constitution pré/pós conforme.
### Tests
Saída vermelha registrada pela trava.
### Critério de Conclusão
Plano executável sem ambiguidade bloqueante.
### Registro da Fase
Status: concluída. Feito: documentos e contratos. Pendências: nenhuma.
## Phase 2 - US1 e US2: Consulta e pendências
### Goal
Projeção fiel e leitura de materiais.
### Contrato da fase
Contratos 1 e 5.
### Implementation
- [X] T002 Implementar serviço de coleções/detalhes, revisão vinculada, pendências e integridade.
- [X] T003 Implementar API local de leitura e UI de lista, busca, filtros, abas e guia.
### Tests
Contratos e integração HTTP, leitura da coleção real.
### Critério de Conclusão
20 programas visíveis sem confundir cobertura e conclusão.
### Registro da Fase
Status: concluída. Evidências: evidence/validation.md; contratos e fluxos aprovados.
## Phase 3 - US3 e US2: Inclusão manual
### Goal
Cadastro e importação persistentes.
### Contrato da fase
Contratos 2, 3 e 4.
### Implementation
- [X] T004 Implementar cadastro e upload com validação, lock e proveniência.
- [X] T005 Implementar formulários e feedback de gravação, falha e revisão pendente.
### Tests
Contratos, HTTP e E2E em coleção fictícia isolada.
### Critério de Conclusão
Reabertura conserva bytes, referências e lacunas.
### Registro da Fase
Status: concluída. Evidências: evidence/validation.md; contratos e fluxos aprovados.
## Phase 4 - Polish e entrega
### Goal
Verificar experiência e documentar operação.
### Implementation
- [X] T006 Executar suíte, travas, E2E e inspeção desktop/celular; corrigir falhas.
- [X] T007 Documentar uso, armazenamento e limitações; conferir preservação real e iniciar painel.
### Tests
Comandos do plano e evidências em evidence/.
### Critério de Conclusão
MVP utilizável e verificável, sem dados reais alterados por testes.
### Registro da Fase
Status: concluída. Evidências: evidence/validation.md; contratos e fluxos aprovados.
## Checklist de Release
Travas íntegras, testes verdes, fluxo manual demonstrado em fixture, consulta real e README atualizados.
