# Neo Study
## Especificação técnica v2.0

**Data:** 08/12/2026  
**Status:** proposta para aprovação. Não é código executável nem contrato já implantado.

## 1. Objetivo

Entregar uma experiência privada que transforma uma intenção e referências em uma estrutura curricular fundamentada, aprovada por uma pessoa e capaz de produzir ao menos um capítulo com citações verificáveis e uma atividade prática.

## 2. Limites do primeiro MVP

Incluído:
- Autenticação e espaço pessoal.
- Criação de curso.
- Upload de PDF e cadastro de URL pública.
- Extração e indexação de texto.
- Entrevista ou descrição manual do público.
- Objetivos e competências.
- Proposta curricular editável e versionada.
- Aprovação humana.
- Geração de um capítulo a partir de fontes selecionadas.
- Citações resolvidas no servidor.
- Exercício simples ou desafio com rubrica.
- Pré-visualização privada.
- Telemetria de custo, limites e créditos simulados.

Excluído:
- Marketplace.
- Pagamentos reais e assinaturas.
- Sandbox de código.
- GitHub.
- Videoaulas, avatar, voz clonada e multimídia.
- Certificação com reconhecimento externo.
- Equipes complexas e administração enterprise.
- Scraping amplo de vagas e sites.
- Autonomia irrestrita de agentes.

## 3. Personas e permissões iniciais

Hipótese de piloto: instrutor, consultor ou pequeno time que cria treinamento técnico.

Papéis:
- `owner`: cria curso, edita, aprova e publica em privado.
- `reviewer`: revisa artefatos e currículo, sem gerenciar billing.
- `learner`: lê publicação privada e registra progresso. Pode ser o próprio owner no primeiro piloto.

Não criar matriz de papéis complexa antes de validar compartilhamento. Toda operação verifica organização e recurso no backend.

## 4. Requisitos funcionais

| ID | Requisito | Critério de aceite |
|---|---|---|
| RF-001 | Criar conta e espaço | Curso fica associado ao espaço resolvido pelo servidor. |
| RF-002 | Criar curso | Briefing persiste e pode ser retomado. |
| RF-003 | Ingerir fonte | Arquivo/URL passa por validação, extração e estado de processamento. |
| RF-004 | Curar fonte | Usuário aprova, exclui ou mantém como candidata. |
| RF-005 | Definir público | Perfil estruturado editável, com campos confirmados e inferidos separados. |
| RF-006 | Definir estratégia | Nível, objetivos, horas e distribuição configuráveis. |
| RF-007 | Pesquisar fontes | Resultados têm URL, data, tipo e estado de verificação. |
| RF-008 | Gerar gaps | Cada gap aponta evidência, inferência ou falta de evidência. |
| RF-009 | Gerar ementa | Currículo contém módulos, capítulos, objetivos, competências e pré-requisitos. |
| RF-010 | Aprovar ementa | Aprovação referencia versão exata. |
| RF-011 | Gerar capítulo | Exige ementa aprovada e fontes permitidas. |
| RF-012 | Citar fontes | Marcadores resolvem para fonte e localizador reais. |
| RF-013 | Criar prática | Atividade ligada a objetivo, competência e rubrica. |
| RF-014 | Validar conteúdo | Bloqueadores impedem publicação. |
| RF-015 | Pré-visualizar | Leitor acessa somente versão privada autorizada. |
| RF-016 | Medir custo | Cada execução tem uso, modelo, custo conhecido/desconhecido e estado. |
| RF-017 | Créditos simulados | Cotação, reserva, liquidação e liberação são idempotentes. |
| RF-018 | Retomar tarefa | Usuário acompanha progresso e retoma após reload/restart. |
| RF-019 | Invalidar dependências | Mudança de contexto marca artefatos dependentes como desatualizados. |
| RF-020 | Excluir dados | Solicitação é registrada e processada conforme política de retenção. |

## 5. Requisitos não funcionais

| ID | Requisito | Teste |
|---|---|---|
| RNF-001 | Isolamento de tenant | Acesso cruzado por IDs, API, storage, RAG e eventos negado. |
| RNF-002 | Menor privilégio | Ferramentas autorizadas por tipo de tarefa. |
| RNF-003 | Prompt injection | Conteúdo externo não muda política nem ganha ferramenta. |
| RNF-004 | SSRF | Bloquear IPs privados, metadata, redirects inseguros e protocolos não permitidos. |
| RNF-005 | Upload seguro | Limites, MIME real, validação, storage privado e extração isolada. |
| RNF-006 | Idempotência | Reentrega não gera cobrança nem publicação duplicada. |
| RNF-007 | Auditabilidade | Aprovação, alteração, publicação e billing têm eventos. |
| RNF-008 | Privacidade | Dados mínimos, retenção definida, logs mascarados e revisão de fornecedores. |
| RNF-009 | Performance | p95 de API simples inferior a 500 ms em carga definida, excluindo LLM. |
| RNF-010 | Recuperação | Backups restaurados em ensaio; RPO/RTO definidos após validação. |
| RNF-011 | Acessibilidade | Teclado, foco, rótulos, contraste e responsividade básica. |
| RNF-012 | Observabilidade | Latência, fila, retries, custos e erros correlacionados. |

## 6. Máquina de estados do curso

```mermaid
flowchart TD
    A[Briefing] --> B[Perfil]
    B --> C[Fontes]
    C --> D[Gaps e estratégia]
    D --> E[Ementa]
    E --> F{Aprovação humana}
    F -->|Ajustar| E
    F -->|Aprovar| G[Produção de capítulo]
    G --> H[Validação]
    H -->|Corrigir| G
    H -->|Aprovar| I[Publicação privada]
    I --> J[Estudo]
```

Pesquisa de mercado é opcional. Pular uma etapa deve registrar motivo e impacto. Mudança de contexto, fonte ou ementa cria nova versão e marca dependências como `stale`.

## 7. Estado de tarefa

Estados:
`queued`, `running`, `retry_wait`, `awaiting_review`, `succeeded`, `failed`, `cancelled`.

Regras:
- Estados terminais não são reabertos.
- Retry manual cria nova tentativa.
- Worker adquire lease e fencing token.
- Job é persistido antes da publicação na fila.
- Resultado só é associado se versões de entrada e lease continuam válidos.
- Operações externas não têm garantia universal de execução exatamente uma vez. Usar idempotência de domínio e reconciliação.

## 8. Modelo de dados v2

### Identidade e curso
- `organizations(id, name, created_at)`
- `memberships(organization_id, user_id, role)`
- `courses(id, organization_id, title, status, created_by, revision)`
- `course_context_versions(id, course_id, version, audience, goals, level, pedagogy, status)`

### Conversa
- `conversations(id, course_id, organization_id, status)`
- `messages(id, conversation_id, role, content, created_at)`
- `message_attachments(id, message_id, source_id)`
- `conversation_events(id, conversation_id, sequence, type, payload)`

### Currículo
- `curriculum_versions(id, course_id, context_version_id, version, status, approved_by, approved_at)`
- `modules(id, curriculum_version_id, title, position)`
- `chapters(id, module_id, logical_key, title, spec, position)`
- `lessons(id, chapter_id, title, position, objectives)`
- `competencies(id, curriculum_version_id, code, description, target_level, criteria)`
- `chapter_competencies(chapter_id, competency_id, coverage_type)`

### Fontes e RAG
- `sources(id, course_id, type, title, canonical_url, curation_status, rights_status)`
- `source_versions(id, source_id, version, content_hash, collected_at, object_key, extraction_status)`
- `source_chunks(id, source_version_id, ordinal, text, locator, embedding, embedding_model)`
- `gap_evidence(gap_id, source_chunk_id, relation, note)`
- `chapter_sources(chapter_id, source_version_id, usage_policy)`

### Artefatos e aprendizagem
- `chapter_artifacts(id, chapter_id, type, current_version_id)`
- `artifact_versions(id, artifact_id, version, body, input_snapshot, review_status)`
- `artifact_citations(id, artifact_version_id, marker, source_chunk_id, claim_excerpt)`
- `activities(id, artifact_version_id, kind, prompt, solution_policy, rubric_version)`
- `submissions(id, activity_id, learner_id, payload, submitted_at)`
- `evaluation_runs(id, submission_id, rubric_version, results, review_status)`
- `publications(id, course_id, curriculum_version_id, status, published_at)`
- `publication_items(id, publication_id, chapter_id, artifact_version_id)`
- `learner_progress(publication_id, learner_id, publication_item_id, status)`

### Workflow e billing
- `workflows(id, course_id, current_stage, status, revision)`
- `workflow_steps(id, workflow_id, step_key, required, status, input_versions, output_ref)`
- `tasks(id, course_id, workflow_id, type, status, attempt, input_snapshot, quote_id, idempotency_key, lease_until, fencing_token)`
- `task_events(id, task_id, sequence, event_type, payload)`
- `agent_runs(id, task_id, agent_key, prompt_version, model_id, status, trace_id)`
- `approvals(id, resource_type, resource_id, resource_version, decision, decided_by, decided_at)`
- `outbox_events(id, topic, payload, status, attempts, available_at)`
- `wallets(id, organization_id, available_credits, reserved_credits, revision)`
- `quotes(id, wallet_id, task_type, input_hash, price_version_id, credits, expires_at, status)`
- `credit_reservations(id, wallet_id, task_id, quote_id, credits, status)`
- `credit_ledger(id, wallet_id, reservation_id, event_type, available_delta, reserved_delta, idempotency_key)`
- `usage_events(id, task_id, agent_run_id, provider, model, meter, quantity, unit, cost_amount, currency, rate_version)`
- `audit_events(id, organization_id, actor_id, action, resource_type, resource_id, metadata, created_at)`

Todas as tabelas privadas devem ter chaves compostas ou constraints que garantam tenant. A lista é conceitual e requer migrações completas.

## 9. API REST v1 proposta

Base `/api/v1`. JSON. Bearer token. Identidade e tenant resolvidos no servidor.

| Método | Rota | Finalidade |
|---|---|---|
| POST | `/courses` | Criar curso |
| GET | `/courses` | Listar cursos autorizados |
| GET | `/courses/{id}` | Obter curso e versões |
| POST | `/courses/{id}/conversations` | Criar conversa |
| POST | `/conversations/{id}/messages` | Enviar mensagem e anexos |
| GET | `/conversations/{id}/events` | SSE com `Last-Event-ID` |
| POST | `/courses/{id}/sources` | Criar fonte |
| POST | `/courses/{id}/sources/uploads` | Solicitar upload |
| POST | `/courses/{id}/sources/{sourceId}/curation` | Aprovar/excluir fonte |
| GET | `/courses/{id}/sources` | Listar fontes |
| POST | `/courses/{id}/research` | Iniciar pesquisa cotada |
| GET | `/courses/{id}/gaps` | Listar lacunas e evidências |
| POST | `/courses/{id}/curricula` | Criar versão curricular |
| POST | `/courses/{id}/curricula/{versionId}/approve` | Aprovar versão |
| POST | `/courses/{id}/chapters/{chapterId}/generate` | Cotar e iniciar geração |
| GET | `/tasks/{taskId}` | Estado e saída autorizados |
| POST | `/tasks/{taskId}/cancel` | Solicitar cancelamento |
| POST | `/artifact-versions/{id}/approve` | Aprovar artefato |
| POST | `/courses/{id}/publications` | Criar publicação privada |
| GET | `/publications/{id}` | Ler publicação autorizada |
| POST | `/tasks/quotes` | Gerar cotação |
| GET | `/wallet` | Ver saldo simulado |
| GET | `/wallet/ledger` | Histórico |
| GET | `/usage` | Relatório de consumo |

Cada endpoint precisa de OpenAPI, schema, erros, permissões, limites, idempotência e testes de contrato. `Idempotency-Key` em comandos pagos e de publicação. `If-Match` ou `expected_revision` em atualizações concorrentes.

## 10. Contrato de execução

Cada tarefa deve incluir:
- ID de tarefa e tenant.
- Tipo de tarefa.
- Curso/capítulo.
- Versões de contexto, currículo e fontes.
- Perfil de agente e versão de prompt.
- Ferramentas permitidas.
- Timeout, número máximo de tentativas e teto de custo.
- Cotação e reserva autorizadas.
- Schema de saída.
- Chave de idempotência.

Não colocar chaves de API, segredo ou SQL no contexto do agente.

## 11. Qualidade e citações

A validação deve combinar:
- Schema Pydantic.
- Verificação de IDs de fontes.
- Checagem de tenant e acesso.
- Localizador real.
- Checagem de cobertura dos objetivos.
- Verificação amostral de suporte semântico.
- Revisão humana antes de publicar.

Citações não podem ser geradas como texto livre e aceitas sem resolução.

## 12. Billing simulado

- Cotação tem validade, escopo, hash de entrada e versão de preço.
- Reserva ocorre na mesma transação que cria tarefa e outbox.
- Liquidação e liberação são idempotentes.
- Falha técnica devolve créditos ao usuário, mas custo externo continua contabilizado internamente.
- Tarefa parcial só é cobrada conforme política comunicada.
- Não aceitar saldo negativo.
- Ledger append-only e reconciliação diária.

## 13. Critérios de aceite do piloto

1. Usuário cria curso e reabre o fluxo.
2. Fonte é extraída e pesquisável.
3. Currículo apresenta objetivos e fontes.
4. Aprovação fixa versão.
5. Capítulo inclui citações resolvíveis.
6. Atividade é ligada a competência e rubrica.
7. Usuário revisa e publica privadamente.
8. Falha de worker não perde aprovação.
9. Retry não cobra duas vezes.
10. Acesso cruzado falha em API, RAG, storage e eventos.
11. Custo real é registrado.
12. Resultados passam por amostra de revisão humana.

## 14. Decisões pendentes

- Provedor de modelos e pesquisa.
- Região de dados e termos.
- Versão e dimensão de embeddings.
- Tamanho máximo de upload.
- Política de retenção e direitos de uso.
- Alvo de disponibilidade e recuperação.
- Preço e valor de crédito.
- Público e curso piloto.
