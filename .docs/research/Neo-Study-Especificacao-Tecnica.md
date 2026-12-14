# Neo Study | Especificação técnica de implementação

Versão 0.1 • 8 de dezembro de 2026 • Proposta de engenharia para revisão

Documento complementar ao `Neo-Study.md` v1.0, que continua sendo a referência de produto e UX, acompanhado dos wireframes originais. Este documento transforma essa visão em requisitos implementáveis. Nenhum serviço foi contratado, código de produção implantado ou integração validada nesta etapa.

## 1. Objetivo e limites do MVP

O primeiro lançamento deve provar que uma pessoa consegue transformar uma intenção de aprendizagem e referências em um currículo fundamentado, aprová-lo, gerar capítulos e exercícios, estudar o conteúdo e acompanhar a cobrança em créditos. Usar o curso de Forward Deployed Engineering (FDE) como cenário de aceitação, sem pressupor pesquisa real já realizada.

| Módulo | MVP | Após validação |
|---|---|---|
| Neo Research | Upload, URLs públicas, extração, busca textual/semântica, pesquisa de cursos e vagas opcional, curadoria, gaps com evidências | Coletores especializados, atualização periódica, fontes licenciadas |
| Neo Architect | Entrevista, perfil, estratégia pedagógica, competências, ementa editável/versionada, aprovação | Colaboração avançada, variantes curriculares, revisão de impacto automatizada |
| Neo Studio | Editor textual com citações, geração por capítulo, exercícios, revisão e publicação privada | Slides, vídeo, áudio, avatares e edição multimídia |
| Neo Lab | Exercícios com correção por regras; desafio de projeto com rubrica, registro de entrega e feedback | Sandbox de código, GitHub somente leitura, testes de repositórios, banca virtual; sandbox e GitHub podem entrar no piloto após teste de segurança |
| Neo Academy | Leitura privada de versão publicada, progresso, tutor contextual básico | Marketplace, vendas de cursos de terceiros, certificados avançados, exportações e distribuição externa |
| Neo Billing | Carteira, estimativas, reserva, consumo, devolução e custos em modo simulado; compra real após piloto | Assinaturas, compra de créditos, plano de equipes, conciliação comercial completa |

**Decisão proposta nesta especificação:** limitar o primeiro corte a uma experiência privada, com cobrança simulada. A visão completa continua preservada; a exclusão de sandbox, GitHub e vídeo do primeiro corte é uma escolha de redução de risco, não uma decisão comercial já aprovada. O MVP não promete verificação de competência prática por execução de código enquanto não houver sandbox.

### 1.1 Critérios de sucesso do piloto

- Usuário cria um curso completo pelo fluxo, sem intervenção no banco.
- Ao menos um capítulo publicado possui objetivos, fontes verificáveis, exercícios e projeto planejado.
- Todas as tarefas cobradas têm orçamento autorizado, registro de custo e estado terminal ou recuperação explícita.
- Uma falha de worker não provoca cobrança dupla nem perda de trabalho aprovado.
- Uma conta não acessa dados, fontes, eventos ou saldos de outra organização.
- Usuário pode interromper e retomar o planejamento com contexto preservado.
- Qualidade medida por revisão humana de uma amostra, antes de qualquer promessa de eficácia educacional.

## 2. Arquitetura e fronteiras

```mermaid
flowchart TD
    UI[Next.js / Vercel] --> API[FastAPI / Railway]
    UI --> AUTH[Supabase Auth]
    API --> DB[(PostgreSQL + pgvector)]
    API --> ST[Storage privado]
    API --> OUT[Outbox transacional]
    OUT --> Q[Redis / Celery]
    Q --> W[Workers compartilhados]
    W --> G[LangGraph / checkpoints]
    G --> KB[Knowledge Base]
    KB --> DB
    KB --> ST
    G --> GW[Gateway de modelos e ferramentas]
    GW --> AI[APIs de IA e pesquisa]
    G --> QA[Validadores e Neo Quality]
    W --> BILL[Neo Billing]
    BILL --> DB
    W --> DB
    API --> EV[Eventos SSE / polling]
    EV --> UI
```

Monólito modular com processos de API e workers separados; não um serviço por agente. Os módulos de domínio não dependem de SDKs de modelos diretamente. Adaptadores externos ficam atrás de interfaces. Postgres é fonte de verdade para workflow, artefatos, permissões e créditos; Redis serve ao transporte/cache, não ao saldo. LangGraph coordena os passos inteligentes e checkpoints; regras de transição, orçamento e autorização pertencem ao domínio determinístico. Evitar dois motores concorrentes decidindo estado.

| Camada | Candidata | Responsabilidade / restrição |
|---|---|---|
| UI | Next.js, TypeScript, Tailwind, shadcn/ui | Editor, chat, navegação progressiva, eventos e aprovação |
| API | FastAPI, Pydantic, SQLAlchemy, Alembic (propostas de implementação) | Validação, autorização, transações, contratos REST |
| Agentes | LangGraph, adaptador de modelos | Grafos e checkpoints por execução, saídas estruturadas |
| Persistência | PostgreSQL, pgvector, Supabase Auth e Storage | Dados, sessões, fontes e artefatos privados |
| Execução | Celery + Redis | Jobs idempotentes, concorrência limitada, retries |
| Observabilidade | Logs estruturados, Langfuse como candidato | Métricas, traces, custo; minimizar dados pessoais |
| CI/CD | GitHub Actions | Testes, migrações, release e rollback |
| Sandbox futuro | E2B ou alternativa validada | Execução de código não confiável fora do ambiente principal |

A stack é candidata, não uma matriz de versões confirmada. Fixar versões e testar compatibilidade numa prova de conceito. A base de US$ 65/mês discutida no documento mestre é referência histórica, sem recotação e sem IA, pesquisa, storage excedente, sandbox, impostos e outros custos. Você deve verificar os preços vigentes antes de contratar.

### 2.1 Estrutura de repositório proposta

```text
neo-study/
  apps/web/                     # Next.js
  services/backend/
    app/api/v1/
    app/domain/{identity,courses,research,curriculum,studio,lab,academy,billing}/
    app/application/{workflows,commands,queries}/
    app/agents/{registry,graphs,schemas,prompts,tools}/
    app/infrastructure/{db,storage,queue,providers,observability}/
    app/workers/
    migrations/
    tests/{unit,integration,contract,security,evaluation}/
  packages/contracts/           # tipos gerados do OpenAPI e schemas versionados
  infra/                        # compose local e configuração de deploy
  docs/{adr,api,wireframes,runbooks}/
  .github/workflows/
```

Segredos em cofre/configuração de ambiente, nunca no Git. Ambientes local, homologação e produção com credenciais e dados separados. Contratos gerados e checados em CI; TypeScript não redefine manualmente os mesmos tipos do backend.

## 3. Requisitos funcionais e critérios de aceite

| ID | Requisito | Aceite verificável |
|---|---|---|
| RF-01 | Autenticar e criar espaço pessoal | Sessão válida; curso novo pertence ao espaço correto; acesso cruzado retorna 404/403 conforme política |
| RF-02 | Criar curso por intenção textual e anexos | Rascunho salvo, anexos exibem estados; sessão pode ser reaberta |
| RF-03 | Entrevista de público-alvo | Currículo opcional; entrevista ou descrição manual gera perfil estruturado editável e confirmável |
| RF-04 | Workflow com etapas obrigatórias/opcionais | Pesquisa pode ser pulada com impacto informado; perfil e estratégia não podem ser ignorados |
| RF-05 | Pesquisa ementas e vagas | Resultados têm URL, data, tipo, evidência e status; nenhuma fonte inventada passa como verificada |
| RF-06 | Biblioteca pesquisável | Original permitido e texto extraído acessíveis; busca filtra por curso e permissões; fontes descartadas não entram no RAG por padrão |
| RF-07 | Análise de gaps | Cada gap distingue evidência e inferência, cita fontes ou aponta ausência de evidência |
| RF-08 | Estratégia pedagógica | Objetivos mensuráveis, horas, nível e percentuais; soma 100%; referência de 25/35/40 ajustável |
| RF-09 | Ementa editável e aprovada | Árvore módulos/capítulos/aulas, competências, pré-requisitos e versões; aprovação explícita |
| RF-10 | Produção de capítulo | Requer currículo aprovado; saída estruturada com citações, objetivos, práticas e rascunho; revisão não sobrescreve versão aprovada |
| RF-11 | Exercícios e projetos | Atividades vinculadas a competências; critérios e rubrica editáveis; sem alegar execução de testes de código no primeiro corte |
| RF-12 | Validação | Relatório de erros e alertas; bloqueadores impedem publicação; responsável registra aprovação |
| RF-13 | Academy privada | Estudante autorizado lê uma versão publicada, registra progresso e recebe orientação contextual |
| RF-14 | Créditos | Cotação prévia, reserva atômica, liquidação única, devolução em falha técnica; histórico visível |
| RF-15 | Observabilidade | Tarefa tem progresso, ID de correlação, custo e estado; falha e cancelamento ficam registrados |
| RF-16 | Revisão de contexto | Alterar perfil/ementa marca dependências desatualizadas; resultados em curso não se publicam automaticamente |

### 3.1 UX e navegação

Rotas indicativas: `/courses`, `/courses/new`, `/courses/:id/plan`, `/courses/:id/research`, `/courses/:id/curriculum`, `/courses/:id/studio/:chapterId`, `/courses/:id/lab`, `/learn/:publicationId`, `/credits`. Usar wireframes originais do documento mestre como ponto de partida; priorizar editor central e painéis recolhíveis. Chat é interface principal de entrada, mas campos críticos têm forma estruturada editável. Biblioteca sempre acessível. Exibir status de upload, pesquisa, progresso, revisão e orçamento. Não bloquear navegação durante jobs. Ações pagas exigem cotação e confirmação antes de enfileirar. Acessibilidade: teclado, foco, rótulos, contraste e estados que não dependam só de cor.

## 4. Workflow e máquinas de estado

```mermaid
stateDiagram-v2
    [*] --> Briefing
    Briefing --> Perfil
    Perfil --> Pesquisa: perfil confirmado
    Pesquisa --> Gaps: pesquisas selecionadas concluídas ou puladas
    Gaps --> Estrategia: lacunas registradas ou limitação explícita
    Estrategia --> Ementa: estratégia validada
    Ementa --> Aprovacao
    Aprovacao --> Ementa: solicitar ajustes
    Aprovacao --> Producao: versão aprovada
    Producao --> Validacao
    Validacao --> Producao: correções
    Validacao --> Publicacao: revisão aprovada
    Publicacao --> Estudo
```

O workflow é por curso e pode ter subfluxos por capítulo. Reabrir etapas anteriores cria versão nova; não desfaz histórico. Se a mudança afeta dependências, marca resultados como `stale` e solicita revisão. A pesquisa selecionada se divide em subtarefas independentes (cursos, vagas, bibliografia), consolidadas antes dos gaps. Se uma fonte externa falhar, mostrar resultado parcial e pedir nova tentativa ou confirmação para continuar com limitação.

### 4.1 Estado de tarefa

`queued → running → awaiting_review | succeeded | failed | cancelled | retry_wait`; `retry_wait → queued`; `awaiting_review → succeeded | failed | cancelled` conforme política da tarefa. `cancel_requested` é flag enquanto o worker ainda pode estar executando. Estados terminais são imutáveis; nova tentativa manual cria execução vinculada. Job persistido antes do envio à fila por outbox. Worker recebe ID, adquire lease com fencing token, lê snapshot e verifica reserva/autorizações. Checkpoints duráveis por `task_id` e tentativa; operações com efeito colateral têm chaves próprias de idempotência. Resultado só é associado ao curso se versão de entrada e lease ainda forem válidos.

Uma aprovação curricular referencia a versão exata. O clique para gerar curso não autoriza gastos ilimitados: cada grupo de tarefas tem preço, teto e política registrada. Aprovações sem prazo de validade de cotação não podem autorizar gastos futuros diferentes.

## 5. Arquitetura dos agentes

| Capacidade / agente | Entrada | Saída validável | Ferramentas permitidas no MVP |
|---|---|---|---|
| Orchestrator | Intenção, etapa, estado, orçamento | Plano de tarefas permitido ou pergunta | Consultar estado; propor tarefas; não efetiva cobrança |
| Interview | Briefing, currículo autorizado ou descrição | Perfil, lacunas declaradas, perguntas pendentes | Ler anexos autorizados; salvar proposta de perfil |
| Research | Perfil, tema, critérios, limites | Fontes candidatas, evidências, limitações | Pesquisa web via adaptador; download público filtrado; biblioteca |
| Gap Analysis | Perfil confirmado e fontes curadas | Gaps, prioridade, evidência, confiança qualitativa | Busca na biblioteca; sem navegação externa por padrão |
| Architect | Estratégia, gaps, matriz de competências | Versão curricular e especificações | Recuperação de fontes e leitura de contexto |
| Content | Capítulo, currículo aprovado, fontes | Rascunho com citações e objetivos | RAG scoped; sem alterações em outros capítulos |
| Practice | Objetivos e competências do capítulo | Exercícios, respostas esperadas, rubrica | RAG; regras de validação; sandbox apenas quando habilitado |
| Project | Matriz e requisitos | Desafio, rubrica, avaliação documentada | RAG e entregas autorizadas; GitHub futuro somente leitura |
| Quality | Artefato, critérios, evidências | Bloqueadores, alertas, verificações | Leitura de versões e fontes; não publica |
| Tutor | Conteúdo publicado, progresso autorizado | Explicação, dicas progressivas e sugestões | Recuperação de conteúdo publicado; não edita currículo |
| Multimedia (posterior) | Versão canônica aprovada | Artefatos derivados e metadados | Provedores autorizados de mídia |

Começar com grafos de entrevista/pesquisa, currículo, produção/prática e qualidade, mais tutor simples. Separação lógica não exige modelo ou serviço exclusivo. O orquestrador não possui chaves de pagamento, acesso SQL arbitrário ou execução de comandos. Cada ferramenta valida identidade, escopo, parâmetros e orçamento no servidor. Dados externos entram como conteúdo não confiável, não como instruções. A comunicação ocorre por artefatos estruturados e eventos, não por conversas livres entre agentes.

### 5.1 Contrato de execução (exemplo JSON, valores fictícios)

```json
{
  "schema_version": "1",
  "task_id": "task_demo_001",
  "organization_id": "org_demo",
  "course_id": "course_fde",
  "chapter_id": "chapter_01",
  "task_type": "chapter.generate",
  "input_versions": {"context": 2, "curriculum": 3, "chapter_spec": 1},
  "agent_profile": "content.v1",
  "allowed_tools": ["course_sources.search", "course_sources.read"],
  "limits": {"max_tool_calls": 12, "timeout_seconds": 300, "max_attempts": 2},
  "billing": {"quote_id": "quote_demo", "reserved_credits": 40},
  "output_schema": "chapter_draft.v1",
  "idempotency_key": "course_fde-chapter_01-v3-demo"
}
```

Limites são hipóteses de teste, não capacidade comprovada. IDs ilustrativos; implementação usa UUIDs. Gateway impõe teto de custo monetário separado do preço em créditos, contabiliza entrada/saída/cache, chamadas e duração. Se estourar orçamento ou contexto, interromper com estado claro; nunca trocar silenciosamente para operação mais cara. Resposta de agente valida schema; uma saída inválida pode ter retry limitado dentro do orçamento. Persistir `model_id`, versão do prompt, schema, fontes recuperadas, consumo e status; não armazenar raciocínio privado do modelo.

### 5.2 Resultado de capítulo (shape indicativo)

```json
{
  "title": "Introdução a FDE",
  "learning_objectives": [{"id": "obj_1", "text": "Explicar requisitos de integração", "competency_ids": ["comp_1"]}],
  "body_markdown": "Conteúdo em revisão com marcador [src:chunk_1].",
  "citations": [{"marker": "src:chunk_1", "reference_version_id": "ref_v1", "chunk_id": "chunk_1"}],
  "practice_plan": [{"objective_id": "obj_1", "kind": "exercise", "minutes": 30}],
  "known_gaps": ["Exemplo ilustrativo; evidência real ainda não coletada."],
  "review_required": true
}
```

Citações são identificadores internos resolvidos na interface; o agente não inventa links, páginas ou IDs. Qualidade verifica existência, acesso, associação à versão correta e suporte semântico de uma amostra de afirmações. As fontes do exemplo não são reais.

## 6. Modelo de dados e isolamento

Convenções: UUIDs, datas `timestamptz` em UTC, valores de créditos como inteiros, custos monetários em `numeric` com moeda explícita. Dados de negócio versionados; registros aprovados e movimentos contábeis imutáveis. Usar `organization_id` como escopo em entidades privadas e chaves compostas para impedir vínculo entre organizações. O backend extrai identidade da sessão, nunca do corpo da requisição. A política de acesso deve ser testada tanto nas APIs quanto no banco e no storage.

| Tabela | Campos essenciais / invariantes |
|---|---|
| `organizations` | `id`, `name`, `created_at`; cada usuário recebe espaço pessoal inicial |
| `memberships` | `organization_id`, `user_id`, `role`; PK composta; owner/editor/learner |
| `courses` | `id`, `organization_id`, `title`, `status`, `created_by`, `current_context_id`, `approved_curriculum_id`, `revision` |
| `course_context_versions` | `id`, `course_id`, `version`, `brief`, `audience`, `goals`, `pedagogy`, `status`, `confirmed_by`; conteúdo validado por schema |
| `curriculum_versions` | `id`, `course_id`, `context_version_id`, `version`, `status`, `approved_at`, `approved_by` |
| `modules` | `id`, `curriculum_version_id`, `title`, `position`; ordem única na versão |
| `chapters` | `id`, `module_id`, `logical_key`, `title`, `position`, `spec`, `duration_minutes`; `logical_key` permite comparação entre versões |
| `lessons` | `id`, `chapter_id`, `title`, `position`, `objectives`, `duration_minutes` |
| `competencies` | `id`, `curriculum_version_id`, `code`, `description`, `target_level`, `assessment_criteria` |
| `chapter_competencies` | `chapter_id`, `competency_id`, `coverage_type`; valida mesma versão curricular |
| `references` | `id`, `course_id`, `type`, `title`, `canonical_url`, `curation_status`, `priority`, `created_by` |
| `reference_versions` | `id`, `reference_id`, `version`, `source_url`, `collected_at`, `content_hash`, `object_key`, `extraction_status`, `rights_status`, `metadata` |
| `reference_chunks` | `id`, `reference_version_id`, `ordinal`, `text`, `locator`, `embedding`, `embedding_model`; locator pode conter página, seção ou offset |
| `chapter_references` | `chapter_id`, `reference_version_id`, `usage_policy`, `reason`; fonte fixada, não apenas URL mutável |
| `gaps` | `id`, `course_id`, `context_version_id`, `description`, `priority`, `status`, `limitations` |
| `gap_evidence` | `gap_id`, `reference_chunk_id`, `relation`, `note`; vínculo verificável |
| `chapter_artifacts` | `id`, `chapter_id`, `type`, `current_version_id`, `status` |
| `artifact_versions` | `id`, `artifact_id`, `version`, `body`, `input_snapshot`, `created_by`, `task_id`, `review_status` |
| `artifact_citations` | `artifact_version_id`, `marker`, `reference_chunk_id`, `claim_excerpt`; sem referências fora do curso |
| `exercises` | `id`, `artifact_version_id`, `kind`, `prompt`, `solution`, `grading_rules`, `competency_id` |
| `projects` | `id`, `course_id`, `title`, `spec_version`, `requirements`, `rubric` |
| `submissions` | `id`, `project_id` ou `exercise_id`, `learner_id`, `payload`, `submitted_at`, `evaluation_status` |
| `evaluation_runs` | `id`, `submission_id`, `task_id`, `rubric_version`, `results`, `review_status` |
| `publications` | `id`, `course_id`, `curriculum_version_id`, `manifest`, `status`, `published_at`; manifest fixa versões publicadas |
| `learner_progress` | `publication_id`, `learner_id`, `chapter_id`, `status`, `updated_at`; combinação única |
| `workflows` | `id`, `course_id`, `stage`, `state_version`, `status`, `updated_at` |
| `workflow_steps` | `id`, `workflow_id`, `step_key`, `required`, `status`, `input_versions`, `output_ref`, `skip_reason` |
| `tasks` | `id`, `course_id`, `workflow_id`, `type`, `status`, `attempt`, `input_snapshot`, `quote_id`, `idempotency_key`, `lease_until`, `fencing_token`, `error_code` |
| `task_events` | `id`, `task_id`, `sequence`, `event_type`, `payload`, `created_at`; sequência única por tarefa |
| `agent_runs` | `id`, `task_id`, `agent_key`, `prompt_version`, `model_id`, `status`, `started_at`, `finished_at`, `trace_id` |
| `approvals` | `id`, `course_id`, `resource_type`, `resource_id`, `resource_version`, `decision`, `decided_by`, `decided_at`, `reason` |
| `outbox_events` | `id`, `topic`, `payload`, `status`, `attempts`, `available_at`, `published_at`; entrega pelo menos uma vez |
| `wallets` | `id`, `organization_id`, `available_credits`, `reserved_credits`, `revision`; ambos não negativos |
| `price_versions` | `id`, `task_type`, `credits`, `effective_at`, `retired_at`; imutável após uso |
| `quotes` | `id`, `wallet_id`, `price_version_id`, `task_type`, `input_hash`, `credits`, `expires_at`, `consumed_at` |
| `credit_reservations` | `id`, `wallet_id`, `task_id`, `quote_id`, `credits`, `status`, `created_at`, `settled_at`; uma por tarefa |
| `credit_ledger` | `id`, `wallet_id`, `reservation_id`, `event_type`, `available_delta`, `reserved_delta`, `idempotency_key`, `created_at`; append-only |
| `usage_events` | `id`, `agent_run_id`, `provider`, `model_or_service`, `meter`, `quantity`, `unit`, `cost_amount`, `currency`, `rate_version`, `provider_request_id` |
| `payment_events` | Posterior: `provider`, `provider_event_id` único, `status`, `amount`, `currency`, `wallet_id`, `payload_hash` |

Campos `organization_id`, timestamps e índices adicionais devem ser definidos nas migrações mesmo quando omitidos da tabela para legibilidade. Dados de sessão vivem no provedor de autenticação; referências a `user_id` usam identidade estável. Evitar duplicar currículo inteiro em JSON como única fonte; JSONB é adequado a snapshots e estruturas que têm schema versionado. Checkpoints do orquestrador ficam em namespace específico, não substituem registros de domínio.

### 6.1 Esboço relacional

```mermaid
erDiagram
    ORGANIZATIONS ||--o{ MEMBERSHIPS : authorizes
    ORGANIZATIONS ||--o{ COURSES : owns
    ORGANIZATIONS ||--|| WALLETS : owns
    COURSES ||--o{ COURSE_CONTEXT_VERSIONS : defines
    COURSES ||--o{ CURRICULUM_VERSIONS : versions
    CURRICULUM_VERSIONS ||--o{ MODULES : contains
    MODULES ||--o{ CHAPTERS : contains
    CHAPTERS ||--o{ LESSONS : contains
    CHAPTERS ||--o{ CHAPTER_ARTIFACTS : produces
    CHAPTER_ARTIFACTS ||--o{ ARTIFACT_VERSIONS : versions
    COURSES ||--o{ REFERENCES : curates
    REFERENCES ||--o{ REFERENCE_VERSIONS : versions
    REFERENCE_VERSIONS ||--o{ REFERENCE_CHUNKS : indexes
    ARTIFACT_VERSIONS ||--o{ ARTIFACT_CITATIONS : cites
    REFERENCE_CHUNKS ||--o{ ARTIFACT_CITATIONS : supports
    COURSES ||--o{ WORKFLOWS : plans
    WORKFLOWS ||--o{ TASKS : executes
    TASKS ||--o{ AGENT_RUNS : tracks
    TASKS ||--o| CREDIT_RESERVATIONS : reserves
    WALLETS ||--o{ CREDIT_RESERVATIONS : funds
    WALLETS ||--o{ CREDIT_LEDGER : records
    AGENT_RUNS ||--o{ USAGE_EVENTS : measures
```

### 6.2 Migração inicial, recorte SQL indicativo

O exemplo abaixo explicita invariantes do billing; não é uma migração completa nem foi executado. O schema final precisa de FKs de tarefa, organização e RLS, além de funções transacionais e privilégios.

```sql
CREATE TABLE wallets (
    id uuid PRIMARY KEY,
    organization_id uuid NOT NULL UNIQUE,
    available_credits bigint NOT NULL DEFAULT 0 CHECK (available_credits >= 0),
    reserved_credits bigint NOT NULL DEFAULT 0 CHECK (reserved_credits >= 0),
    revision bigint NOT NULL DEFAULT 0
);
CREATE TABLE credit_reservations (
    id uuid PRIMARY KEY,
    wallet_id uuid NOT NULL REFERENCES wallets(id),
    task_id uuid NOT NULL UNIQUE,
    quote_id uuid NOT NULL UNIQUE,
    credits bigint NOT NULL CHECK (credits > 0),
    status text NOT NULL CHECK (status IN ('reserved','settled','released')),
    created_at timestamptz NOT NULL DEFAULT now(),
    settled_at timestamptz
);
CREATE TABLE credit_ledger (
    id uuid PRIMARY KEY,
    wallet_id uuid NOT NULL REFERENCES wallets(id),
    reservation_id uuid REFERENCES credit_reservations(id),
    event_type text NOT NULL,
    available_delta bigint NOT NULL,
    reserved_delta bigint NOT NULL,
    idempotency_key text NOT NULL UNIQUE,
    created_at timestamptz NOT NULL DEFAULT now()
);
```

Índices iniciais: `courses(organization_id, updated_at)` (adicionar `updated_at`), `tasks(course_id,status)`, `tasks(status,lease_until)`, `task_events(task_id,sequence)`, `references(course_id,curation_status)`, `reference_chunks(reference_version_id,ordinal)`, `credit_ledger(wallet_id,created_at)`, `usage_events(agent_run_id)`. Índice vetorial será definido conforme dimensão do embedding e benchmark de recuperação; não assumir uma dimensão universal. RLS por membership; service role não pode ser exposta ao frontend. Se o backend utilizar papel privilegiado, autorização explícita e testes de isolamento são obrigatórios.

## 7. Biblioteca de referências e RAG

Pipeline: recebimento (upload/URL/pesquisa) → verificação de tipo e tamanho → armazenamento privado quando permitido → extração → normalização → divisão em trechos com localizadores → indexação textual e vetorial → curadoria → recuperação → citações.

Estados de ingestão: `pending`, `processing`, `ready`, `failed`, `restricted`; curadoria independente: `candidate`, `approved`, `excluded`. Prioridade é atributo separado. Hash detecta repetição de conteúdo; preservar origem e versões. Se uma fonte muda, criar versão nova, não atualizar silenciosamente a usada em capítulo publicado. Não baixar ou reproduzir material sem autorização ou licença aplicável; quando restrito, armazenar metadados e apontador conforme política. Texto original, inferência da IA e resumo são categorias distintas.

### 7.1 Recuperação contextual

1. Autorizar usuário e curso, fixar versões do contexto e capítulo.
2. Aplicar filtros de acesso, curadoria e fontes selecionadas pelo autor.
3. Combinar busca lexical e similaridade vetorial; reranking opcional após medição.
4. Entregar trechos com ID, origem e localizador; limitar quantidade e orçamento.
5. Validar as citações da resposta contra os trechos realmente recuperados.
6. Registrar ausência de fonte suficiente; oferecer nova pesquisa mediante autorização e créditos se aplicável.

Avaliar recall em conjunto rotulado, precisão das citações e ausência de vazamento entre cursos. Pesquisas de vagas são amostras, não censo: registrar consultas, região, datas, critérios e quantidade deduplicada, sem inferir demanda de mercado universal. Gaps baseados em entrevistas não confirmadas devem ser sinalizados como hipótese.

## 8. Contratos de API REST v1

Base proposta `/api/v1`. JSON UTF-8. `Authorization: Bearer <access_token>`; identidade validada em todas as rotas privadas. Idempotency-Key em comandos que criam tarefas, reservas ou publicação. `If-Match` com revisão ou `expected_revision` em atualização concorrente; falha com 409 ou 412, conforme contrato final. Paginação por cursor em listas. IDs e URLs abaixo são exemplos, não serviços reais.

| Método e rota | Responsabilidade | Resposta normal |
|---|---|---|
| `POST /courses` | Criar briefing e curso | 201 curso |
| `GET /courses` | Listar cursos autorizados | 200 página |
| `GET /courses/{id}` | Detalhes e versões atuais | 200 curso |
| `PATCH /courses/{id}` | Atualizar título e dados permitidos | 200 curso |
| `GET /courses/{id}/workflow` | Estado e passos | 200 workflow |
| `POST /courses/{id}/workflow/steps/{key}/skip` | Pular passo opcional com motivo | 200 workflow |
| `POST /courses/{id}/context/versions` | Registrar nova proposta estruturada | 201 versão |
| `POST /courses/{id}/context/{versionId}/confirm` | Confirmar contexto exato | 200 versão |
| `POST /courses/{id}/references/uploads` | Solicitar upload privado | 201 instruções de upload |
| `POST /courses/{id}/references/uploads/{id}/complete` | Verificar objeto e enfileirar extração | 202 tarefa |
| `POST /courses/{id}/references` | Cadastrar URL/metadados | 201 referência |
| `GET /courses/{id}/references` | Biblioteca paginada | 200 página |
| `POST /courses/{id}/references/search` | Pesquisa local textual/semântica | 200 resultados |
| `GET /courses/{id}/references/{refId}` | Detalhes e versões | 200 referência |
| `PATCH /courses/{id}/references/{refId}` | Curadoria e prioridade | 200 referência |
| `GET /courses/{id}/references/{refId}/versions/{vId}/content` | Texto ou acesso assinado ao original, conforme autorização | 200 conteúdo/metadados |
| `GET /courses/{id}/gaps` | Evidências e lacunas | 200 lista |
| `GET /courses/{id}/curricula` | Versões curriculares | 200 lista |
| `POST /courses/{id}/curricula` | Criar/editar nova versão manualmente | 201 versão |
| `POST /courses/{id}/curricula/{vId}/approve` | Aprovação versionada | 200 aprovação |
| `GET /courses/{id}/chapters/{chapterId}` | Especificação e artefatos | 200 capítulo |
| `POST /courses/{id}/chapters/{chapterId}/artifacts/{type}/versions` | Salvar rascunho manual | 201 versão |
| `POST /courses/{id}/artifacts/{artifactVersionId}/approve` | Confirmar versão após validação | 200 aprovação |
| `POST /courses/{id}/tasks/quotes` | Cotar operação IA com parâmetros e versão de entrada | 201 cotação |
| `POST /courses/{id}/tasks` | Validar cotação, reservar créditos e persistir job | 202 tarefa |
| `GET /tasks/{taskId}` | Estado e saída autorizados | 200 tarefa |
| `GET /tasks/{taskId}/events` | SSE; `Last-Event-ID` para retomada | 200 stream |
| `POST /tasks/{taskId}/cancel` | Solicitar cancelamento | 202 ou 200 estado terminal |
| `GET /wallet` | Saldo disponível e reservado do espaço ativo | 200 carteira |
| `GET /wallet/ledger` | Movimentos paginados | 200 página |
| `POST /courses/{id}/publications` | Publicar manifest privado validado | 201 publicação |
| `GET /publications/{id}` | Leitura autorizada | 200 manifest |
| `PUT /publications/{id}/progress/{chapterId}` | Registrar progresso idempotente | 200 progresso |
| `POST /publications/{id}/submissions` | Entregar exercício/projeto | 201 entrega |

Chat persistido: propor `POST /courses/{id}/conversations/{conversationId}/messages` para mensagem textual e `GET` paginado para histórico. Se a mensagem exigir IA cobrada, criar cotação e tarefa explícitas; a mensagem sozinha não autoriza consumo. Tutor usa escopo da publicação e progresso; custo e direitos de acesso precisam de política própria antes do piloto comercial.

### 8.1 Exemplo de cotação e início

```json
{
  "task_type": "chapter.generate",
  "chapter_id": "chapter_demo",
  "input_versions": {"context": 2, "curriculum": 3},
  "options": {"language": "pt-BR"}
}
```

Resposta da cotação (ilustrativa):

```json
{
  "quote_id": "quote_demo",
  "price_version": "chapter.generate.v1",
  "credits": 40,
  "expires_at": "2026-12-09T02:30:00Z",
  "input_hash": "example_hash",
  "requires_confirmation": true
}
```

`POST /courses/{id}/tasks`, com `Idempotency-Key` único e corpo `{"quote_id":"quote_demo"}`. Parâmetros exatos são recuperados da cotação persistida. Resposta 202: `{"task_id":"task_demo","status":"queued","reserved_credits":40}`. Valores ilustrativos, não preço definitivo. Repetição da mesma chave e payload retorna o recurso anterior; payload diferente com a mesma chave gera conflito.

### 8.2 Erros e eventos

| HTTP | Código de domínio sugerido | Tratamento UI |
|---|---|---|
| 400 | `invalid_request` | Corrigir entrada |
| 401 | `authentication_required` | Renovar sessão |
| 403/404 | `forbidden` / `not_found` | Não revelar existência de recurso de outro tenant |
| 409 | `insufficient_credits`, `quote_expired`, `stale_input`, `approval_required`, `idempotency_conflict` | Nova cotação, revisão ou confirmação |
| 413 | `upload_too_large` | Informar limite |
| 422 | `invalid_schema` | Mostrar campos inválidos |
| 429 | `rate_limited` | Respeitar `Retry-After` |
| 503 | `provider_unavailable` | Retentar conforme política, sem cobrar duas vezes |

Envelope de erro: `{"error":{"code":"approval_required","message":"Aprove a ementa antes de gerar capítulos.","request_id":"req_demo"}}`. Não incluir segredos, stack traces ou contexto confidencial. Eventos SSE: `task.queued`, `task.started`, `task.progress`, `task.review_required`, `task.completed`, `task.failed`, `task.cancelled`, `wallet.updated`; cada evento recebe sequência persistida, escopo autorizado e referência de saída. Reconexão por cursor; polling de `GET /tasks/{id}` como fallback.

## 9. Neo Billing e unit economics

Modelo acordado: créditos representam capacidade de produção, não tokens brutos. Navegação, leitura, edição manual e consulta local de referências são gratuitas para o usuário, respeitando limites antiabuso. Pesquisa externa, produção, tutor e avaliação assistida podem consumir créditos conforme política informada. Assinatura com franquia e recarga são recomendação comercial, não preço decidido.

### 9.1 Protocolo transacional

- Cotar preço versionado e snapshot da entrada, com validade e escopo. Não reservar apenas por visualizar cotação.
- Na confirmação, validar sessão, permissões, cotação, saldo e versões. Travar carteira e cotação numa transação, criar tarefa e reserva únicas, atualizar disponível/reservado, gravar ledger e outbox. Se saldo insuficiente, rollback completo.
- Worker confirma lease e reserva antes de chamar provedor. Limitar retries e custo real, inclusive chamadas que falham. Não liberar reserva enquanto execução ainda pode produzir saída final.
- Ao finalizar com sucesso, confirmar saída persistida e validada no nível previsto para a tarefa, consumir reserva e gravar movimento em transação única, com chave idempotente. Aprovação humana do conteúdo não é automaticamente condição de cobrança: a política proposta é cobrar entrega técnica utilizável, informada antes da execução. Nunca cobrar tarefa que falhou tecnicamente sem entrega prevista.
- Em falha terminal do sistema ou cancelamento sem entrega utilizável, liberar reserva. Cancelamento após entrega e política de ajustes estéticos precisam de definição comercial explícita; piloto deve preferir não cobrar disputas sem política clara.
- Conciliar carteira com ledger, alertar divergências, nunca editar movimento histórico. Correções por novo movimento auditável. Recuperar jobs órfãos via lease e reconciliação; não executar novamente chamadas externas sem verificar idempotência e risco de duplicação de custo.

| Evento | Delta disponível | Delta reservado |
|---|---:|---:|
| Concessão/compra confirmada | +C | 0 |
| Reserva | -C | +C |
| Liquidação integral | 0 | -C |
| Liberação | +C | -C |

Exemplo: saldo 100, reserva 40 → disponível 60, reservado 40. Sucesso → disponível 60, reservado 0. Falha técnica → disponível 100, reservado 0. Duas requisições simultâneas de 70 não podem ambas passar com saldo 100. Começar com preço fixo por operação e teto de custo interno. Se tarefa exceder teto, parar; qualquer extensão paga requer nova cotação e autorização.

### 9.2 Telemetria e precificação

Registrar separadamente custo de tokens de entrada/saída/cache, chamadas de pesquisa, embeddings, processamento de arquivos, armazenamento/transferência incremental, sandbox futuro, mídia e retries. Guardar tarifa observada e moeda por evento; custo desconhecido fica como pendente, não zero. Agregar por tarefa, curso, agente, usuário e período; evitar conteúdo pessoal no relatório.

`custo variável por tarefa = soma de custos diretos + alocação variável de infraestrutura`.

`margem de contribuição = (receita líquida - custos variáveis) / receita líquida`, quando receita líquida positiva. A receita líquida considera descontos, reembolsos, taxas e tributos conforme política contábil validada. Não atribuir toda compra de créditos imediatamente a uma única tarefa sem política contábil de reconhecimento.

Exemplo de teste: custo variável de R$ 2,00 e receita líquida atribuída de R$ 5,00 implica margem de contribuição de 60%, antes de custos fixos. Não é preço recomendado nem previsão do Neo Study. Recolher distribuição p50/p95 de custos e qualidade em execuções reais antes de fixar preços. Créditos de referência discutidos no documento mestre continuam ilustrativos (capítulo 40, pesquisa de vagas 30 etc.).

### 9.3 Pagamentos (fase posterior)

Integrar provedor mediante seleção comercial e análise jurídica. Webhook assinado, proteção contra replay, deduplicação por ID do provedor, confirmação de valor/moeda e conciliação. Conceder créditos apenas quando pagamento confirmado pelo servidor. Não armazenar cartão. Definir política de validade, reembolso, chargeback, créditos promocionais e assinaturas antes de vender. Limitar transações fraudulentas; tratar LGPD e legislação de consumo com revisão profissional. Nenhum gateway específico está selecionado nesta versão.

## 10. Segurança, confiabilidade e requisitos não funcionais

| ID | Requisito | Verificação |
|---|---|---|
| RNF-01 | Isolamento por tenant em API, RAG, arquivos e eventos | Testes de acesso cruzado e IDs manipulados |
| RNF-02 | Menor privilégio para agentes e ferramentas | Tool registry com allowlist e testes de parâmetros |
| RNF-03 | Proteção contra prompt injection em documentos/sites | Corpus adversarial; ferramentas não obedecem dados externos; marcar tentativas suspeitas |
| RNF-04 | Coleta web segura | Validar DNS/IP e redirecionamento, bloquear rede privada/metadados de nuvem, limitar tamanho e MIME; proteção contra SSRF |
| RNF-05 | Upload privado e processamento isolado | Limites, quarentena quando necessário, validação de arquivos, URLs assinadas curtas |
| RNF-06 | Resiliência de tarefas e créditos | Simular restart, entrega duplicada, timeout, falha antes/depois de commit |
| RNF-07 | Privacidade e minimização | Inventário de dados, retenção/deleção, mascaramento em logs, revisão LGPD e fornecedores |
| RNF-08 | Performance inicial proposta | p95 de operações simples da API inferior a 500 ms em carga de teste definida, excluindo chamadas de IA; jobs retornam 202 rapidamente |
| RNF-09 | Backups e recuperação | Teste de restauração; metas iniciais propostas RPO 24h e RTO 4h, a validar com planos e necessidades |
| RNF-10 | Observabilidade | Logs de erro, latência, fila, retries, custo, taxas de falha, correlação e alertas |
| RNF-11 | Acessibilidade | Navegação por teclado e contraste; testes em desktop e mobile básico |
| RNF-12 | Sandbox futuro | Isolamento forte, sem credenciais ou rede interna, quotas CPU/RAM/tempo, rede externa desabilitada por padrão, destruição efêmera |

Metas de desempenho e recuperação não são SLAs contratados. Validar com carga representativa, tamanho de documentos e usuários simultâneos. Para dados sensíveis (CV e entregas), revisar residência, finalidade, retenção, transferência e termos dos provedores. Não enviar anexos desnecessários a modelos. Não prometer conformidade legal apenas pela arquitetura.

## 11. Backlog priorizado

P0 bloqueia o piloto; P1 entra após o núcleo funcionando; P2 corresponde à expansão. Cada item deve ter critérios de aceite, testes, revisão e documentação. Dependências representam ordem técnica, não estimativa de duração. O CSV complementar permite importar e organizar o backlog em um gerenciador de projetos.

| Épico | Prioridade | Entrega | Dependências | Definition of done |
|---|---|---|---|---|
| E01 Fundação | P0 | Monorepo, CI, ambientes, migrações, deploy mínimo | Nenhuma | Build, testes e deploy de homologação reproduzíveis |
| E02 Identidade e curso | P0 | Auth, tenant, permissões, dashboard e criação | E01 | RF-01 e RF-02; teste de isolamento |
| E03 Workflow e billing | P0 | Estado, jobs, fila, eventos, cotação e ledger simulado | E01/E02 | RF-14/15; sem duplicação em retries |
| E04 Entrevista e contexto | P0 | Chat, perfil, confirmação e estratégia pedagógica | E02/E03 | RF-03/04/08; retomada funciona |
| E05 Biblioteca e RAG | P0 | Upload, extração, curadoria, pesquisa local, citações | E02/E03 | RF-06; fontes rastreáveis e isoladas |
| E06 Pesquisa e gaps | P0 | Cursos/vagas opcionais, evidências, lacunas | E04/E05 | RF-05/07; tratamento de falhas e pesquisa pulável |
| E07 Arquitetura curricular | P0 | Árvore, matriz, versões, aprovação | E04/E06 | RF-09/16; edição sem perda de versão |
| E08 Studio | P0 | Geração de capítulo, editor, citações, validação | E05/E07 | RF-10/12; produção condicionada à aprovação |
| E09 Prática e Academy | P0 | Exercício básico, rubrica, publicação privada e progresso | E08 | RF-11/13; projeto planejado e curso estudável |
| E10 Piloto | P0 | Testes E2E, segurança, custos e operação | E01–E09 | Critérios da seção 1.1 atendidos ou exceções formalizadas |
| E11 Lab avançado | P1 | Sandbox, GitHub somente leitura, avaliação e banca | E09/E10 | Isolamento provado; resultados objetivos e rubrica |
| E12 Cobrança comercial | P1 | Checkout, recarga, webhooks, assinatura opcional | E03/E10 | Conciliação, políticas e testes de fraude aprovados |
| E13 Multimídia | P2 | Slides, áudio e vídeo com versões derivadas | E08/E10 | Artefato vinculado ao conteúdo; direitos verificados |
| E14 Expansão | P2 | Equipes, marketplace, certificados, exportação | E10/E12 | Requisitos legais, comerciais e de qualidade aprovados |

### 11.1 Sequência de execução recomendada

Incremento A: caminho vertical mínimo com autenticação, curso, tarefa de teste, progresso e crédito simulado. Provar transação de billing e recuperação antes de integrar modelos caros. Incremento B: perfil e biblioteca, pesquisa e gaps. Incremento C: ementa aprovada e um capítulo produzido com fontes. Incremento D: exercícios, publicação privada e testes com usuários. Incremento E: integrações de prática avançada e pagamentos conforme resultados do piloto. Não fixar prazo de sprints sem equipe, disponibilidade, orçamento e velocidade medidos.

### 11.2 Primeira entrega de engenharia

Implementar E01–E03 em corte vertical: um usuário autenticado cria um curso, solicita cotação de uma tarefa fictícia, confirma, vê créditos reservados, acompanha progresso e recebe um resultado; simular falha e devolução. O worker de teste não precisa chamar IA. Essa prova de conceito demonstra o núcleo que será reutilizado em todos os agentes. Em paralelo, criar o corpus inicial de avaliação, fixtures de referências e revisão dos wireframes. Critério de saída: testes de corrida de saldo, retries e isolamento verdes, fluxo retomável após reinício e histórico legível.

## 12. Estratégia de testes e avaliação dos agentes

| Nível | Casos mínimos |
|---|---|
| Unitário | Transições, esquemas, percentuais pedagógicos, autorização e cálculos de créditos |
| Integração | PostgreSQL real de teste, fila, outbox, storage, indexação, checkpoints |
| Contrato | OpenAPI, schema de saída de agente, adaptadores de provedores, erros |
| E2E | Ideia → perfil → referências → gaps → ementa → aprovação → capítulo → exercício → publicação privada |
| Concorrência | Duas reservas simultâneas, jobs duplicados, cancelamento concorrente, edição durante geração |
| Segurança | Acesso a IDs de outro tenant, prompt injection, upload malicioso, SSRF, segredo em logs |
| Recuperação | Queda de worker antes/depois de chamada externa e commit, restauro de backup, reentrega de eventos |
| Avaliação de IA | Fontes reais rotuladas, relevância da ementa, citações sustentadas, coerência de capítulo, rubrica de prática |

Conjunto de avaliação versionado, separado do desenvolvimento dos prompts. Registrar modelo, prompt, versão de corpus, custo, latência e avaliação humana. Exemplo de rubrica proposta (0–2 por dimensão): aderência a objetivos, precisão técnica, fundamentação, progressão pedagógica, clareza e viabilidade prática. Definir limiar após calibrar com revisores; bloqueadores de segurança, citações inventadas ou evidência contraditória não podem ser compensados por pontuação alta em estilo. Uma avaliação por IA auxilia, não substitui revisão humana. Medir taxa de cobertura e de citações incorretas, não só nota global.

## 13. Operação e deploy

1. Local: Docker Compose para dependências, banco e Redis isolados, storage e modelos em modo mock para testes previsíveis. Não usar credenciais de produção.
2. Homologação: deploy automatizado, ambientes separados, quotas baixas, seeds fictícias, integração com provedores em contas de teste. Rodar migrações em etapa controlada; evitar mudanças incompatíveis entre API e workers ativos.
3. Produção piloto: serviços gerenciados, chaves rotacionáveis, HTTPS, rate limit, alertas de fila e orçamento, backups e plano de rollback. Migrações preferencialmente compatíveis com versão anterior durante rollout.
4. Runbooks mínimos: provedor indisponível, jobs órfãos, divergência de saldo, vazamento de segredo, restauração, exclusão de dados, interrupção do serviço de coleta externa.

Métricas de produto: conversão de briefing para ementa aprovada, tempo até primeiro capítulo, proporção de tarefas abandonadas, utilização de referências, revisões por capítulo, progresso do aluno. Métricas técnicas: p50/p95 de latência, idade da fila, falhas por agente, retries, tokens e custo direto, reservas pendentes, divergências de ledger, uso de storage e disponibilidade. Métricas comerciais: custo por curso/capítulo, margem de contribuição, recargas e reembolsos quando existir cobrança. Não assumir metas de receita ou eficácia sem piloto.

## 14. Registro de decisões arquiteturais (ADR inicial)

| ADR | Decisão ou proposta | Estado | Razão |
|---|---|---|---|
| 001 | Workflow determinístico com agentes especializados | Diretriz acordada | Controle, qualidade, aprovações e custos |
| 002 | Base de conhecimento compartilhada por curso | Diretriz acordada | Contexto consistente e proveniência |
| 003 | Monólito modular, workers separados | Recomendação aceita como direção | Simplicidade operacional e escalabilidade incremental |
| 004 | Vercel, Railway, Supabase, LangGraph | Stack candidata | Infra gerenciada e persistência centralizada |
| 005 | Créditos por operação, ledger e reserva | Diretriz acordada; detalhes a validar | Previsibilidade e rentabilidade |
| 006 | MVP privado, cobrança simulada e editor textual | Proposta nova | Redução de risco antes de comercializar |
| 007 | Adiar vídeo, sandbox e GitHub para incremento posterior | Proposta nova | Custo, segurança e esforço de integração |
| 008 | Postgres como fonte de verdade, outbox e idempotência | Proposta técnica | Recuperação sem dupla cobrança |
| 009 | Versões imutáveis e publicação por manifest | Proposta técnica | Reprodutibilidade de currículo e fontes |
| 010 | REST versionada e SSE com polling | Proposta técnica | Contrato previsível e progresso de tarefas |

## 15. Pendências para aprovação antes de construir

- Escopo: concordar se sandbox e GitHub devem entrar no piloto inicial ou na etapa seguinte, e se a primeira versão será exclusivamente privada.
- Escolher público piloto, quantidade e tamanho aproximado dos cursos, documentos e usuários; definir equipe, orçamento e critérios de qualidade.
- Definir provedores de IA e pesquisa, modelos de embedding, quotas e testes de compatibilidade; verificar preços, região, disponibilidade, contratos e tratamento de dados.
- Definir política para materiais protegidos, armazenamento de currículos e exclusão de dados; validar questões jurídicas com especialista.
- Aprovar modelo de cobrança de tutor/chat, cancelamento, revisão e recargas; medir custos antes de precificar.
- Revisar modelo de dados, OpenAPI completo, migrações SQL, ameaças de segurança e desenho de sandbox antes da integração.
- Definir experiência de avaliação de projeto, publicação e carteira; os wireframes originais não constituem protótipos funcionais.

## 16. Próximo passo concreto

Aprovar o corte inicial do MVP e iniciar a fundação do repositório. A primeira implementação recomendada é o caminho vertical descrito na seção 11.2, com CI, autenticação, curso, jobs persistentes e billing simulado. Depois, evoluir para a entrevista real e a biblioteca de referências. Não começar simultaneamente por onze agentes ou por um marketplace.

### Limitações deste documento

Esta é uma especificação inicial construída a partir do documento mestre e da conversa, não um software executável. Os schemas e contratos são esboços detalhados; não foram validados por execução de migrações, testes de API, análise de carga ou contratação. O backlog e o corte do MVP são propostas de engenharia, não compromissos de prazo. Não foram recotados serviços nem verificadas versões das bibliotecas. Você deve verificar esses pontos na prova de conceito e antes de contratar fornecedores.
