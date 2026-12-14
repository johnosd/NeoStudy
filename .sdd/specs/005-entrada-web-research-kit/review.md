# Specification Review — 005

Date: 2026-12-02
Method: sdd-specify
Result: Especificada; pronta para sdd-plan, com dependências formais de planejamento explícitas.

## Evidence

- Entrevista e decisões do usuário registradas em spec.md, seção Clarifications.
- Plano mestre: ../../../.docs/plano.md, incluindo Decisões aprovadas — interface e kit do curso.
- Constitution: ../../../.planning/memory/constitution.md.
- Gate check-prerequisites.ps1 -Stage specify aprovado.

## Ambiguity Coverage

| Categoria | Resultado |
| --- | --- |
| Escopo funcional | Research Kit completo; vagas opcionais, bibliografia, perfil e análises curriculares futuros. |
| Domínio/dados | Kit contínuo; origem dos insumos; indicação bibliográfica distinta de arquivo e de leitura. PDF aceito agora como contexto; EPUB futuro. |
| Interação/UX | Criação, anexos, seleção de referências, novas buscas, lista/detalhe e complemento manual testáveis. |
| Não funcional | Isolamento por conta, acessibilidade e integridade explícitos; prova real separada de simulação. |
| Integração | Google real e agente autorizado; login Google não concede autorização de consumo do Codex. |
| Casos de borda | Falhas, recarga, entradas inválidas, coleta superficial, cadastro externo e legado tratados. |
| Restrições/terminologia | Kit não é somente currículo final; avaliação de coleta não é análise curricular. Sem deploy nesta entrega. |
| Conclusão | 34 requisitos e 12 critérios de aceite; entregável da análise de cada entrada e persistência verificáveis. |

Não foram necessárias novas perguntas: respostas anteriores cobrem as decisões de produto. A revisão não escolheu stack ou desenho técnico.

## Changes

- Esclarecidos FR-011, FR-023 e SC-003/SC-011.
- Acrescentados FR-031–FR-034 e SC-012 para origem dos insumos, seleção de referências, entregável da análise e persistência após criação.
- Esclarecida a aceitação atual de PDF de contexto sem antecipar gestão bibliográfica/EPUB.
- Preservadas as respostas históricas e explicitada a terminologia que as atualiza.
- Plano mestre recebeu seção de decisões aprovadas, preservando seu texto existente.

## Planning Gates

- Conciliar formalmente a restrição histórica de operação local individual com contas privadas; esta revisão não emenda a constitution.
- Definir operação/autorização do agente por conta antes de habilitar consumo de outras pessoas.
- Definir configuração Google, limites operacionais e contratos pertinentes.
- Planejar testes de isolamento e evidências reais das integrações; esta revisão documental não comprova implementação.

## Validation

Revisão documental de IDs únicos/sequenciais, referências locais e alinhamento das seções. Sem execução de testes de aplicação: nenhum código foi alterado.

