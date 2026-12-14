# Neo Study
## Backlog priorizado e critérios de aceite

**Base:** especificação técnica v0.1 revisada para o MVP v2.  
**Estimativa:** intervalos de esforço, não compromisso contratual.

## 1. Premissas de planejamento

Equipe de referência:
- 1 engenheiro backend/IA sênior.
- 1 engenheiro frontend/full-stack.
- 1 pessoa de produto/design em dedicação parcial.
- QA/segurança em dedicação parcial ou revisão externa.

Estimativa do MVP: **75 a 110 pessoa-dias**, com 8 a 12 semanas de calendário para uma equipe de 2 a 3 pessoas efetivas, considerando integração, revisão e incerteza. Uma pessoa desenvolvendo sozinha pode precisar de 15 a 24 semanas. Não inclui marketplace, sandbox, GitHub, pagamentos reais ou multimídia.

## 2. Épicos

| ID | Épico | Prioridade | Esforço |
|---|---|---|---:|
| E01 | Descoberta e definição do piloto | P0 | 5-8 pd |
| E02 | Fundação, monorepo e CI/CD | P0 | 4-6 pd |
| E03 | Identidade, espaço e curso | P0 | 6-9 pd |
| E04 | Workflow, tarefas e fila | P0 | 7-10 pd |
| E05 | Ingestão e biblioteca de fontes | P0 | 8-12 pd |
| E06 | Perfil, objetivos e competências | P0 | 6-9 pd |
| E07 | Ementa, versão e aprovação | P0 | 7-10 pd |
| E08 | Studio, capítulo e citações | P0 | 8-12 pd |
| E09 | Prática simples e validação | P0 | 6-9 pd |
| E10 | Telemetria, créditos simulados e operação | P0 | 6-9 pd |
| E11 | UX, acessibilidade e E2E | P0 | 8-12 pd |
| E12 | Pesquisa externa e gaps avançados | P1 | 8-14 pd |
| E13 | Academy, tutor e progresso | P1 | 8-14 pd |
| E14 | Pagamentos reais e assinatura | P1 | 8-15 pd |
| E15 | GitHub e sandbox | P1 | 15-25 pd |
| E16 | Multimídia e marketplace | P2 | 20-40+ pd |

Os esforços se sobrepõem em algumas atividades e não devem ser somados mecanicamente sem decomposição por equipe.

## 3. Histórias P0

### E01, Descoberta

- Como instrutor, quero descrever meu curso para que o sistema entenda o resultado esperado.
- Como equipe, queremos escolher um curso piloto e uma rubrica de qualidade.

Aceite:
- Persona e problema definidos.
- 2 a 3 cursos de teste.
- Corpus de fontes com direitos verificados.
- Critérios de qualidade e custo acordados.

### E02, Fundação

- Criar monorepo.
- Configurar ambientes local, homologação e produção.
- Configurar CI, lint, typecheck, testes e migrações.
- Configurar gestão de segredos.

Aceite:
- Build reproduzível.
- Testes executados em PR.
- Deploy de homologação com rollback documentado.
- Segredos ausentes do repositório.

### E03, Identidade e curso

- Criar sessão e espaço pessoal.
- Criar curso, editar título e retomar.
- Listar cursos autorizados.

Aceite:
- Testes de acesso cruzado por ID.
- Toda consulta é escopada por tenant.
- API não confia em `organization_id` enviado pelo navegador.

### E04, Workflow e tarefas

- Criar tarefa persistida.
- Publicar por outbox.
- Consumir com worker e lease.
- Registrar eventos ordenados.
- Retomar e cancelar.

Aceite:
- Worker pode reiniciar sem perder tarefa.
- Entrega duplicada não duplica efeito.
- Timeout e retry limitados.
- Estado terminal não é sobrescrito.

### E05, Biblioteca

- Upload privado.
- URL pública com coleta segura.
- Extração e indexação.
- Curadoria e busca.

Aceite:
- MIME e tamanho validados.
- SSRF testado.
- Fonte tem origem, versão e hash.
- Busca respeita tenant e curso.
- Fonte excluída não é recuperada por padrão.

### E06, Perfil e competências

- Entrevista curta ou descrição manual.
- Campos confirmados e inferidos separados.
- Objetivos mensuráveis e competências.

Aceite:
- Schema validado.
- Usuário pode editar.
- Sem inferência apresentada como fato confirmado.

### E07, Ementa

- Gerar módulos e capítulos.
- Mapear objetivos, competências, pré-requisitos e fontes.
- Editar e aprovar versão.

Aceite:
- Aprovação referencia versão imutável.
- Alteração cria versão nova.
- Dependências ficam `stale`.
- Percentuais somam 100% e são configuráveis.

### E08, Studio

- Gerar capítulo com RAG.
- Mostrar citações.
- Editar e revisar.
- Versionar artefato.

Aceite:
- Cada citação resolve para fonte e localizador.
- Não inventar referência.
- Geração exige ementa aprovada.
- Conteúdo aprovado não é sobrescrito.

### E09, Prática e validação

- Gerar exercício simples.
- Relacionar atividade a objetivo e competência.
- Criar rubrica.
- Validar bloqueadores.

Aceite:
- Autor vê resposta esperada.
- Aluno não recebe gabarito antecipado.
- Sem execução de código no MVP.
- Publicação exige revisão.

### E10, Telemetria e créditos simulados

- Cotar tarefa.
- Reservar créditos de teste.
- Registrar uso real e custo.
- Liberar em falha técnica.

Aceite:
- Duas reservas simultâneas respeitam saldo.
- Retry não duplica cobrança.
- Custo desconhecido não é zero.
- Relatório por tarefa e curso.

### E11, UX e E2E

- Editor central.
- Painéis recolhíveis.
- Estados de upload, job, revisão e publicação.
- Teclado, foco e contraste.
- Teste E2E vertical.

Aceite:
- Usuário completa fluxo sem acesso ao banco.
- Erros são recuperáveis.
- UI não promete GitHub ou sandbox.

## 4. P1 e P2

P1:
- Pesquisa de cursos e vagas limitada.
- Gaps com amostra e método.
- Produção em lote.
- Tutor contextual.
- Progresso de aluno.
- Cobrança real.
- Equipes e revisão.
- GitHub App read-only e sandbox, após prova de segurança.

P2:
- Slides, áudio, vídeo.
- Exportação e SCORM.
- Marketplace.
- Certificados.
- Analytics avançado.
- SSO e governança corporativa.

P3:
- Agentes de longa duração autônomos.
- Banca automatizada.
- Avatares e voz personalizada.
- Execução autônoma em repositórios.

## 5. Dependências críticas

```mermaid
flowchart TD
    A[E01 Descoberta] --> B[E02 Fundação]
    B --> C[E03 Identidade e curso]
    C --> D[E04 Workflow]
    C --> E[E05 Fontes]
    D --> F[E06 Perfil]
    E --> F
    F --> G[E07 Ementa]
    G --> H[E08 Studio]
    E --> H
    H --> I[E09 Prática e qualidade]
    D --> J[E10 Billing simulado]
    I --> K[E11 E2E e piloto]
    J --> K
```

## 6. Estrutura de repositório

```text
neo-study/
  apps/
    web/                     # Next.js
    api/                     # FastAPI
    worker/                  # consumidor de fila
  packages/
    contracts/               # OpenAPI e schemas
    ui/                      # componentes compartilhados
  services/
    domain/
      identity/
      courses/
      sources/
      curriculum/
      studio/
      practice/
      billing/
    application/
      workflows/
      commands/
      queries/
    ai/
      agents/
      prompts/
      providers/
      evaluation/
    infrastructure/
      db/
      storage/
      queue/
      observability/
  migrations/
  tests/
    unit/
    integration/
    contract/
    e2e/
    security/
    evaluations/
  infra/
  docs/
    adr/
    api/
    runbooks/
```

## 7. Convenções

- Python tipado, Pydantic e SQLAlchemy.
- Migrações Alembic revisadas.
- TypeScript com tipos gerados do OpenAPI.
- Nomes de domínio sem dependência de SDK externo.
- Prompt e schema versionados.
- Sem segredos em prompts, logs ou frontend.
- Testes de RLS e tenant em CI.
- Toda tarefa agêntica tem teto de custo e máximo de tentativas.
- Toda publicação referencia versões imutáveis.

## 8. CI/CD

Em cada PR:
1. Format e lint.
2. Typecheck.
3. Testes unitários.
4. Testes de contrato.
5. Testes de migração em banco efêmero.
6. Testes RLS.
7. Scanner de dependências e segredos.
8. Build.

Em homologação:
- Testes de integração com provedores mock.
- Testes de fila, retries e concorrência.
- Testes E2E.
- Testes adversariais de prompt injection e SSRF.

Em produção:
- Migrações compatíveis.
- Deploy gradual.
- Health checks.
- Métricas e alertas.
- Rollback documentado.

## 9. Critérios de saída do MVP

- Fluxo vertical concluído por usuário real.
- Citações rastreáveis.
- Revisão humana satisfatória.
- Custos medidos por tarefa.
- Zero vazamento entre tenants.
- Sem cobrança duplicada.
- Recuperação após restart.
- Evidência de uso recorrente e intenção de pagamento.
