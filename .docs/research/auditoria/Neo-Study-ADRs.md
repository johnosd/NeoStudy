# Neo Study
## Architecture Decision Records (ADRs)

**Status geral:** decisões propostas para aprovação. Nenhuma delas representa arquitetura já implantada.

## ADR-001, Workflow determinístico

**Contexto:** criação de curso tem etapas obrigatórias, opcionais e aprovações.

**Decisão:** software controla estados, transições, permissões e orçamento. LLM propõe resultados.

**Alternativas:** agente gerente autônomo, workflow baseado apenas em prompt.

**Consequências positivas:** previsibilidade, auditabilidade, custo controlado e recuperação.

**Trade-offs:** exige modelar estados e dependências no domínio.

**Confiança:** alta.

**Validação:** testar retomada, alteração de contexto e etapa pulada.

## ADR-002, Agentes como capacidades lógicas

**Contexto:** há agentes de entrevista, pesquisa, currículo, conteúdo, prática e qualidade.

**Decisão:** não criar processo ou serviço por agente. Capacidades compartilham runtime e infraestrutura.

**Alternativas:** microserviço por agente, rede de agentes livres.

**Consequências:** menor custo operacional e menos comunicação não determinística.

**Trade-offs:** fronteiras de domínio precisam ser bem definidas.

**Confiança:** alta.

**Validação:** medir taxa de retrabalho e custo por tarefa.

## ADR-003, PydanticAI e workflow próprio no MVP

**Contexto:** o fluxo inicial é conhecido e as saídas precisam ser tipadas.

**Decisão:** workflow de domínio em código; PydanticAI ou adaptador LLM para tarefas estruturadas.

**Alternativas:** LangGraph, OpenAI Agents SDK, Google ADK, Microsoft Agent Framework, CrewAI.

**Consequências:** menor complexidade inicial e portabilidade de provedores.

**Trade-offs:** a equipe assume persistência de workflow e estados de domínio.

**Confiança:** média-alta.

**Validação:** prova de conceito de geração de currículo, capítulo e citações.

## ADR-004, Adiar LangGraph

**Contexto:** LangGraph oferece runtime de grafos, checkpoints e interrupções.

**Decisão:** não usar no primeiro corte. Reavaliar quando houver grafos agênticos complexos e necessidade de checkpoint interno.

**Alternativas:** adoção imediata, workflow próprio definitivo.

**Consequências:** menos abstrações no MVP.

**Trade-offs:** pode haver refatoração posterior se o fluxo crescer.

**Confiança:** média.

**Validação:** medir complexidade de branching e recuperação.

## ADR-005, Temporal não é framework de agente

**Contexto:** execução longa, timers e sinais podem surgir no produto.

**Decisão:** não adotar Temporal no MVP. Considerar como motor de workflow durável quando a complexidade operacional justificar.

**Alternativas:** Celery, PGMQ, LangGraph, Temporal.

**Consequências:** evita duplicar runtime e fila.

**Trade-offs:** tarefas muito longas exigirão evolução.

**Confiança:** alta.

**Validação:** simular pausa de dias, sinal externo e compensação.

## ADR-006, Postgres como fonte de verdade

**Contexto:** curso, aprovação, tarefa, fonte e billing exigem consistência.

**Decisão:** Postgres guarda estado de negócio. Redis, se existir, é cache/transporte.

**Alternativas:** estado somente em Redis, banco separado por módulo.

**Consequências:** transações e integridade centralizadas.

**Trade-offs:** exigir índices, pool e disciplina de consulta.

**Confiança:** alta.

**Validação:** testes concorrentes e restauração.

## ADR-007, PGMQ antes de Celery/Redis

**Contexto:** MVP tem poucos tipos de job e já depende de Postgres.

**Decisão:** testar Supabase Queues/PGMQ com worker simples.

**Alternativas:** Celery + Redis, Temporal, serviço gerenciado externo.

**Consequências:** menos serviços e transação mais simples entre domínio e fila.

**Trade-offs:** fila e banco compartilham capacidade; carga intensa pode exigir separação.

**Confiança:** média.

**Validação:** carga, visibilidade, retry, arquivamento e recuperação.

## ADR-008, Monólito modular

**Contexto:** equipe e produto ainda pequenos, sem carga medida.

**Decisão:** um backend e workers compartilhados, domínios separados por pacote.

**Alternativas:** microserviços por módulo.

**Consequências:** deploy e depuração mais simples.

**Trade-offs:** disciplina arquitetural para impedir dependência circular.

**Confiança:** alta.

**Validação:** teste de limites de módulo e build.

## ADR-009, pgvector antes de banco vetorial separado

**Contexto:** corpus inicial limitado e metadados já em Postgres.

**Decisão:** Postgres full-text + pgvector, com filtros por tenant e curso.

**Alternativas:** Pinecone, Weaviate, Qdrant, Elasticsearch/OpenSearch.

**Consequências:** menos infraestrutura e joins simples.

**Trade-offs:** precisa benchmark quando corpus crescer.

**Confiança:** média-alta.

**Validação:** recall@k, precisão, latência e custo.

## ADR-010, Fontes versionadas e citações por ID

**Contexto:** URLs e documentos podem mudar.

**Decisão:** fonte, versão, chunk e localizador são entidades persistidas. O modelo não inventa URL ou ID.

**Alternativas:** guardar apenas URL e texto gerado.

**Consequências:** auditoria e reprodutibilidade.

**Trade-offs:** armazenamento e pipeline de atualização.

**Confiança:** alta.

**Validação:** fonte alterada, removida, inacessível e com direitos restritos.

## ADR-011, Publicação imutável

**Contexto:** alterações curriculares podem invalidar capítulos.

**Decisão:** publicação fixa versões de currículo, capítulo e atividade.

**Alternativas:** publicação sempre aponta para a versão mais recente.

**Consequências:** aluno e autor sabem o que foi publicado.

**Trade-offs:** requer criar nova publicação para atualizar curso.

**Confiança:** alta.

**Validação:** edição posterior sem alterar publicação anterior.

## ADR-012, Billing simulado no MVP

**Contexto:** ainda não há custo p95, preço por crédito ou provedor de pagamento.

**Decisão:** registrar uso, custo, teto e saldo simulado. Sem compra real.

**Alternativas:** checkout e assinatura desde o início.

**Consequências:** aprende unit economics sem risco financeiro inicial.

**Trade-offs:** não valida conversão real até piloto pago controlado.

**Confiança:** alta.

**Validação:** medir custo por operação e testar reserva concorrente.

## ADR-013, Ledger append-only

**Contexto:** créditos precisam ser auditáveis e idempotentes.

**Decisão:** ledger imutável, saldo como projeção, reserva e liquidação transacionais.

**Alternativas:** atualizar apenas `wallet.balance`.

**Consequências:** reconciliação e rastreabilidade.

**Trade-offs:** maior complexidade de transações e relatórios.

**Confiança:** alta para cobrança real; média para créditos simulados.

**Validação:** concorrência, retry, falha e reembolso.

## ADR-014, Sem sandbox no primeiro MVP

**Contexto:** executar código não confiável cria riscos de escape, exfiltração, consumo e abuso.

**Decisão:** exercício simples, rubrica e projeto planejado. Sem execução de código.

**Alternativas:** sandbox desde o primeiro lançamento.

**Consequências:** reduz superfície de ataque e custo.

**Trade-offs:** não valida competência por execução real.

**Confiança:** alta.

**Validação:** piloto de exercícios; depois POC isolada de sandbox.

## ADR-015, GitHub App read-only no futuro

**Contexto:** OAuth amplo pode conceder acesso excessivo.

**Decisão:** se necessário, usar GitHub App com acesso a repositórios selecionados e permissão mínima de leitura.

**Alternativas:** OAuth App com escopo `repo`.

**Consequências:** escopo mais granular e tokens de instalação.

**Trade-offs:** implementação e aprovação da instalação.

**Confiança:** alta.

**Validação:** prova de conceito com repositório de teste e revogação.

## ADR-016, Observabilidade sem dependência rígida

**Contexto:** traces de agentes e custos são necessários, mas conteúdo pode conter dados pessoais.

**Decisão:** instrumentação OpenTelemetry e Langfuse opcional, com redação e retenção mínima.

**Alternativas:** Langfuse Cloud obrigatório, logs próprios apenas.

**Consequências:** portabilidade e avaliação.

**Trade-offs:** OTel requer instrumentação e disciplina de cardinalidade.

**Confiança:** média-alta.

**Validação:** traces com dados mascarados e custo correlacionado.

## ADR-017, Provedor de IA por adaptador

**Contexto:** preço, qualidade, região e disponibilidade mudam.

**Decisão:** interface de provedor, registro de modelo e avaliação por tarefa. Não permitir fallback silencioso para modelo mais caro.

**Alternativas:** acoplamento a um único SDK.

**Consequências:** flexibilidade e comparação objetiva.

**Trade-offs:** mais testes de compatibilidade e schemas.

**Confiança:** alta.

**Validação:** benchmark de currículo, capítulo, citações e custo.

## ADR-018, Privacidade e RLS

**Contexto:** cursos, currículos, documentos e progresso podem conter dados pessoais.

**Decisão:** tenant em todas as entidades privadas, RLS testada e autorização no backend.

**Alternativas:** confiar em filtros da interface.

**Consequências:** defesa em profundidade.

**Trade-offs:** políticas complexas precisam de testes e índices.

**Confiança:** alta.

**Validação:** testes positivos e negativos por papel e tenant.

## ADR-019, MVP focado em instrutores técnicos

**Contexto:** o documento descreve múltiplos públicos e jornadas.

**Decisão:** testar primeiro instrutores, consultores e equipes pequenas de treinamento técnico.

**Alternativas:** autodidata geral, marketplace, enterprise amplo.

**Consequências:** problema mais específico e piloto observável.

**Trade-offs:** deixa outros segmentos fora do primeiro lançamento.

**Confiança:** baixa-média, decisão de produto.

**Validação:** entrevistas, piloto e pagamento.


## 20. Impactos financeiros e de implementação por decisão

| ADR | Impacto financeiro esperado | Impacto de implementação |
|---|---|---|
| 001 | Reduz chamadas desnecessárias e tarefas repetidas. | Exige máquina de estados e transições explícitas. |
| 002 | Evita serviços, deploys e observabilidade por agente. | Capacidades compartilham runtime e contratos. |
| 003 | Menor custo de infraestrutura e flexibilidade de modelos. | Implementar workflow de domínio e schemas tipados. |
| 004 | Adia custo operacional e de engenharia do LangGraph. | Pode exigir migração se grafos internos crescerem. |
| 005 | Evita custo de Temporal antes de necessidade. | Mantém fila e worker simples; reavaliar processos longos. |
| 006 | Evita pagamentos, taxas e reembolsos antes da validação. | Criar telemetria e saldo simulado. |
| 007 | Reduz custo de sandbox e risco de abuso. | Prática fica limitada a atividades não executáveis. |
| 008 | Menor custo de deploy e operação. | Exige modularidade e testes de dependência. |
| 009 | Evita serviço vetorial dedicado. | Exige benchmark de Postgres e pgvector. |
| 010 | Reduz custo de correção de citações e disputas. | Implementar versões, chunks, localizadores e resolução. |
| 011 | Evita alteração retroativa de cursos publicados. | Exige manifest e versionamento imutável. |
| 012 | Limita risco financeiro no piloto. | Adia checkout e exige medição de uso. |
| 013 | Reduz fraude e reconciliação manual futura. | Mais constraints e transações no billing. |
| 014 | Evita custo e risco de execução de código. | Não há prova de execução técnica no primeiro corte. |
| 015 | Reduz escopo de acesso e impacto de vazamento. | Exige instalação, escopo por repo e rotação de tokens. |
| 016 | Permite começar grátis e escalar por volume. | Exige instrumentação e política de redação. |
| 017 | Permite selecionar modelos por custo e qualidade. | Exige adaptadores e testes cruzados. |
| 018 | Reduz risco de incidente e custo de resposta. | Exige RLS, testes de isolamento e autorização em cada rota. |
| 019 | Concentra esforço comercial num segmento. | Exige pesquisa e pode restringir expansão inicial. |

