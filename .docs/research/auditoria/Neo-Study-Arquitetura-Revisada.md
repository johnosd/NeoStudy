# Neo Study
## Arquitetura revisada e decisões de engenharia

**Versão:** proposta v2.0  
**Data:** 08/12/2026  
**Status:** recomendação para aprovação, não arquitetura implantada.

## 1. Princípios

1. Monólito modular antes de microserviços.
2. Workflow de negócio determinístico.
3. LLMs produzem propostas, não alteram estado crítico diretamente.
4. PostgreSQL é a fonte de verdade de negócio.
5. Fila entrega trabalho, não define saldo ou autorização.
6. Artefatos, fontes, prompts e currículos são versionados.
7. Todo dado externo é não confiável.
8. Custo tem teto antes da execução.
9. Aprovação humana em mudanças curriculares e publicação.
10. Separar capacidades de produto de componentes internos.

## 2. Módulos e fronteiras

### Módulos de produto

- **Neo Research:** entrada de fontes, pesquisa limitada, extração, curadoria, busca e evidências.
- **Neo Architect:** briefing, perfil, objetivos, estratégia, competências e currículo.
- **Neo Studio:** autoria, edição, revisão e geração de capítulos.
- **Neo Lab:** inicialmente apenas atividades, exercícios e rubricas. Execução de código é posterior.
- **Neo Academy:** visualização privada e progresso, após validar o fluxo de autoria. Marketplace é futuro.

### Componentes internos

- **Neo Orchestrator:** máquina de estados e coordenação de tarefas.
- **Neo Knowledge Base:** serviço de fontes, chunks, embeddings, filtros e citações.
- **Neo Quality:** validadores, avaliação e bloqueadores de publicação.
- **Neo Billing:** orçamento, reserva, ledger e telemetria de custos. Não é agente.

## 3. Arquitetura lógica recomendada

```mermaid
flowchart TD
    U[Usuário] --> WEB[Next.js]
    WEB --> API[FastAPI]
    API --> AUTH[Supabase Auth]
    API --> DOMAIN[Monólito modular]
    DOMAIN --> DB[(PostgreSQL)]
    DOMAIN --> STORAGE[Storage privado]
    DOMAIN --> OUTBOX[Outbox transacional]
    OUTBOX --> Q[PGMQ]
    Q --> WORKER[Worker Python]
    WORKER --> WF[Workflow determinístico]
    WF --> LLM[PydanticAI / adaptador LLM]
    WF --> KB[Knowledge Base]
    KB --> DB
    KB --> VECTOR[pgvector e busca lexical]
    LLM --> PROVIDER[Provedores de modelos]
    WORKER --> USAGE[Usage Events]
    USAGE --> BILL[Neo Billing]
    BILL --> DB
    WF --> QUALITY[Neo Quality]
    QUALITY --> DB
    API --> EVENTS[SSE ou polling]
    EVENTS --> WEB
```

## 4. Escolha de runtime e orquestração

### MVP

- Python + FastAPI.
- PydanticAI para chamadas estruturadas e dependências tipadas, ou chamadas diretas atrás de uma interface se o primeiro caso não exigir agente.
- Workflow implementado em código de domínio e estados persistidos no Postgres.
- PGMQ como fila inicial, caso a versão/região do Supabase seja compatível.
- Um worker compartilhado.
- Outbox transacional e idempotência.

### Por que não LangGraph no primeiro corte

LangGraph é uma opção sólida para execução stateful de grafos, checkpoints, interrupções e human-in-the-loop. Mas o workflow do MVP tem sequência conhecida e pontos de aprovação controlados pela aplicação. Um grafo de agente não deve duplicar a máquina de estados do domínio.

Adicionar LangGraph se o piloto demonstrar:
- Ramos complexos e dinâmicos.
- Subgrafos reutilizáveis.
- Pausas e retomadas no interior do grafo.
- Necessidade real de checkpoint de execução de agentes.
- Benefício operacional maior que o custo de duas camadas de estado.

### Quando Temporal faz sentido

Temporal é um motor de workflow durável. Considerar quando tarefas durarem horas ou dias, dependerem de eventos externos, timers, compensações, aprovações demoradas ou orquestração complexa entre sistemas. Não é equivalente a Celery nem a LangGraph.

### Comparação detalhada

| Opção | Categoria real | Pontos fortes documentados | Limitações e trade-offs | Decisão para o Neo Study |
|---|---|---|---|---|
| **PydanticAI** | Framework/runtime de agentes | Saídas estruturadas, ferramentas tipadas, injeção de dependências, múltiplos provedores e integrações com engines de execução durável. | Não substitui o workflow de negócio, o ledger ou o modelo de permissões. A durabilidade depende do mecanismo integrado ou da persistência escolhida. | **Preferido para o MVP**, combinado com workflow determinístico. |
| **OpenAI Agents SDK** | SDK/runtime de agentes | Agentes, ferramentas, handoffs, guardrails, sessões e tracing. Integração direta com o ecossistema OpenAI. | Pode aumentar acoplamento operacional ao fornecedor se os contratos do domínio dependerem do SDK. Não é, por si só, um motor completo de workflows comerciais duráveis. | Alternativa forte se a qualidade e o custo dos modelos OpenAI forem superiores nos testes. |
| **LangGraph** | Orquestração de grafos stateful para aplicações com LLM | Grafo explícito, estado, checkpoints, persistência, interrupções e retomada human-in-the-loop. | Mais conceitos, configuração de checkpointer e risco de duplicar a máquina de estados do produto. Não substitui autorização, billing ou workflow de domínio. | Adiar até haver branching e checkpoint de agente comprovadamente necessários. |
| **Google ADK** | Framework de agentes e workflows | Workflows de grafo com nós determinísticos, ferramentas e agentes; documentação contempla Python, TypeScript, Go, Java e Kotlin. | Integração e operação tendem a ser mais atraentes em stack Google. A documentação atual marca os antigos templates sequenciais como substituídos por workflows de grafo. | POC futura se Gemini/Google Cloud vencerem a avaliação de modelos e infraestrutura. |
| **Microsoft Agent Framework** | Framework de agentes e workflows | Composição de agentes e workflows, middleware, execução tipada e padrões de human-in-the-loop. | Precisa de prova de conceito para maturidade, integração com Python/FastAPI e adequação ao provedor escolhido. | Alternativa se o produto evoluir para clientes Microsoft/Azure. |
| **CrewAI** | Framework de agentes, crews e flows | Flows event-driven, estado compartilhado, ramificação, integração de crews e suporte a feedback humano. | O modelo de papéis e crews pode incentivar agentes demais. A equipe precisa validar persistência e comportamento de execução para o caso real. | Bom para protótipo comparativo, não necessário no MVP. |
| **Temporal** | Motor de workflow durável | Histórico de execução, retries, timers, sinais, recuperação e workflows longos. | É uma camada de workflow, não um agente. Exige operação, versionamento e aprendizagem próprios. | Não usar no MVP; considerar se houver processos de dias, eventos externos e compensações. |
| **Implementação própria** | Orquestração de domínio | Controle explícito, poucas dependências, regras de negócio transparentes e integração direta com Postgres. | A equipe implementa transições, retries, persistência, leases, observabilidade e recuperação. | **Escolha inicial recomendada** para o workflow do produto. |

### Não confundir quatro categorias

| Tecnologia | O que resolve | O que não resolve sozinha |
|---|---|---|
| PydanticAI, OpenAI Agents SDK, ADK, CrewAI | Execução de chamadas inteligentes, ferramentas e comportamento de agentes | Consistência financeira, autorização de tenant e ciclo de vida do curso |
| LangGraph | Estado e transições dentro de um grafo de aplicação com LLM | Fonte de verdade de negócio, pagamento e controle de acesso |
| Celery ou PGMQ | Transporte e execução de tarefas assíncronas | Histórico completo e semântica de workflow durável |
| Temporal | Orquestração durável de processos longos | Qualidade do raciocínio do agente ou segurança das ferramentas |

**Composição recomendada:** workflow de domínio próprio + PydanticAI + PGMQ no MVP. Se surgir necessidade de workflow durável complexo, avaliar Temporal. Se o problema for grafo interno de raciocínio e checkpoints, avaliar LangGraph. Não adotar os dois sem uma fronteira explícita entre workflow de negócio e execução agêntica.

## 5. Fronteiras de confiança

```mermaid
flowchart LR
    subgraph Untrusted["Conteúdo não confiável"]
      PDF[PDF e currículo]
      URL[Site e URL]
      GH[Repositório externo]
    end
    subgraph App["Zona de aplicação"]
      ING[Ingestão isolada]
      SAN[Normalização e sanitização]
      STORE[Fontes versionadas]
      RET[Recuperação autorizada]
      MODEL[LLM sem privilégio direto]
      VALID[Validação de saída]
    end
    subgraph Protected["Zona protegida"]
      DB[(Banco)]
      BILL[Ledger]
      AUTH[Autorização]
      SECRETS[Segredos]
    end
    PDF --> ING
    URL --> ING
    GH --> ING
    ING --> SAN --> STORE --> RET --> MODEL --> VALID
    AUTH --> RET
    VALID --> DB
    MODEL -. sem acesso .-> BILL
    MODEL -. sem acesso .-> SECRETS
```

Texto recuperado nunca pode ganhar autoridade de sistema. A autorização deve ser verificada em cada ferramenta, independentemente do que o modelo pediu.

## 6. Modelo de execução

### Comando de domínio

Uma operação paga deve:
1. Resolver usuário, organização e curso no servidor.
2. Validar permissão e estado atual.
3. Calcular cotação com versão de preço.
4. Confirmar autorização do usuário.
5. Criar tarefa, reserva e evento de outbox na mesma transação.
6. Publicar mensagem na fila.
7. Executar com lease e fencing token.
8. Persistir eventos e uso.
9. Validar a saída.
10. Efetivar ou liberar reserva conforme política.

### Estados

```mermaid
stateDiagram-v2
    [*] --> queued
    queued --> running
    running --> awaiting_review
    running --> succeeded
    running --> retry_wait
    running --> failed
    running --> cancelled
    retry_wait --> queued
    awaiting_review --> succeeded
    awaiting_review --> failed
    awaiting_review --> cancelled
```

Estados terminais são imutáveis. Nova tentativa manual gera execução vinculada à anterior. Uma tarefa só altera o curso se as versões de entrada e o fencing token ainda forem válidos.

## 7. Dados e persistência

### Fonte de verdade

- Postgres: organizações, cursos, contexto, currículo, fontes, artefatos, aprovações, tarefas, eventos, billing e auditoria.
- Storage: arquivos originais e artefatos grandes, privados por padrão.
- pgvector: embeddings e busca semântica.
- PGMQ: mensagens de trabalho.
- Redis: adiar, salvo se medição justificar cache ou coordenação.

### Entidades essenciais

`organizations`, `memberships`, `courses`, `course_context_versions`, `conversations`, `messages`, `curriculum_versions`, `modules`, `chapters`, `lessons`, `competencies`, `sources`, `source_versions`, `source_chunks`, `gaps`, `gap_evidence`, `chapter_artifacts`, `artifact_versions`, `artifact_citations`, `activities`, `submissions`, `publications`, `publication_items`, `learner_progress`, `workflows`, `workflow_steps`, `tasks`, `task_events`, `agent_runs`, `approvals`, `outbox_events`, `wallets`, `quotes`, `credit_reservations`, `credit_ledger`, `usage_events`, `audit_events`.

### Invariantes

- FK composta impede associação entre tenants.
- Cada artefato aponta para versões de contexto, currículo e fontes.
- Cada publicação fixa versões de capítulo e currículo.
- `organization_id` é escopo obrigatório nas entidades privadas.
- Ledger é append-only.
- Saldo disponível é projeção reconciliável.
- Arquivos não podem ser acessados apenas por conhecer o caminho.
- Dados de autorização não vêm de `user_metadata` editável pelo usuário.

## 8. RAG e proveniência

Pipeline:

```mermaid
flowchart LR
    A[Upload ou URL] --> B[Validação de formato, tamanho e acesso]
    B --> C[Quarentena e extração]
    C --> D[Normalização e hash]
    D --> E[Chunks com localizadores]
    E --> F[Curadoria]
    F --> G[Busca lexical e vetorial]
    G --> H[Contexto mínimo]
    H --> I[Geração]
    I --> J[Resolução de citações]
    J --> K[Validação e revisão]
```

A recuperação deve filtrar tenant, curso, curadoria, direitos, versão e escopo do capítulo. O modelo recebe IDs e trechos, não autoridade para inventar referências. A interface resolve cada marcador para fonte, versão, seção, página ou timestamp.

Uma citação válida precisa:
- Existir.
- Ser acessível ao usuário.
- Pertencer à versão usada.
- Ter localizador.
- Dar suporte à afirmação, conforme amostra de verificação.

Se não houver evidência, a saída deve dizer isso. Não preencher lacunas com citações fictícias.

## 9. Segurança e execução de ferramentas

- Ferramentas tipadas e allowlist por tarefa.
- Sem SQL arbitrário, shell ou acesso a segredos por agentes.
- Pesquisa web por serviço intermediário com proteção SSRF.
- Sem downloads para rede privada, localhost, endereços de metadata ou protocolos não permitidos.
- Limites de tamanho, MIME, redirects e tempo.
- Logs com redação de dados pessoais.
- RLS testada e autorização também no backend.
- GitHub futuro por GitHub App com acesso somente leitura e seleção de repositórios.
- Sandbox de código futuro isolado, efêmero, sem credenciais, com quotas e egress bloqueado por padrão.

## 10. Observabilidade

Cada tarefa deve carregar:
- `request_id`, `task_id`, `organization_id`, `course_id`.
- Tipo e versão de tarefa.
- Versão de prompt, schema, modelo, provedor e ferramenta.
- Versões de contexto, currículo e fontes.
- Latência, tokens, custos, retries e estado final.
- Resultado de avaliação e revisão.

Não guardar raciocínio privado. Traces devem ter retenção mínima necessária e redação de dados pessoais. Langfuse é opção, não dependência arquitetural. OpenTelemetry deve permitir trocar backend.

## 11. Infraestrutura por estágio

### MVP

- Railway para web/API/worker, ou Vercel para web se a experiência de deploy justificar.
- Supabase Pro para Postgres, Auth e Storage.
- PGMQ, sem Redis/Celery inicialmente.
- Langfuse Hobby ou OTel.
- Sem E2B.

### Lançamento comercial

- Vercel Pro + Railway Pro + Supabase Pro.
- Langfuse Core ou alternativa OTel.
- Backups e restauração testados.
- Limites e alertas de gasto.
- Ambientes separados.

### Crescimento

- Separar workers por classe de tarefa quando houver gargalo.
- Considerar Temporal para workflows longos e externos.
- Object storage e CDN conforme volume.
- RLS, índices, pool de conexões, read replicas e PITR conforme necessidade.
- E2B apenas quando execução de código fizer parte do produto validado.
- Multi-região somente com requisito de disponibilidade e plano de consistência.

## 12. Decisão final recomendada

A arquitetura de referência para o MVP é um monólito modular Python/TypeScript, Postgres, storage privado, PGMQ e PydanticAI. Não implantar simultaneamente LangGraph, Celery, Redis e Temporal. O produto deve provar o fluxo de conhecimento antes de adicionar infraestrutura de agentes autônomos.

### Referências oficiais

- [LangGraph overview](https://docs.langchain.com/oss/python/langgraph/overview)
- [LangGraph persistence](https://docs.langchain.com/oss/python/langgraph/persistence)
- [PydanticAI](https://pydantic.dev/docs/ai/overview/)
- [OpenAI Agents SDK](https://openai.github.io/openai-agents-python/)
- [Google ADK graph workflows](https://adk.dev/graphs/)
- [Microsoft Agent Framework](https://learn.microsoft.com/agent-framework/overview)
- [CrewAI Flows](https://docs.crewai.com/en/concepts/flows)
- [Temporal durable execution](https://docs.temporal.io/durable-execution)
- [Supabase Queues](https://supabase.com/docs/guides/queues)
- [Celery tasks](https://docs.celeryq.dev/en/latest/userguide/tasks.html)
