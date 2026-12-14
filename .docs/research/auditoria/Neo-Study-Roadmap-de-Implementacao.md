# Neo Study
## Roadmap revisado de implementação

**Data:** 08/12/2026  
**Status:** plano proposto, dependente de aprovação de escopo, equipe e orçamento.

## 1. Estratégia

Construir uma fatia vertical completa antes de expandir os módulos horizontalmente. O roadmap original começa por fundação e billing, mas a prova de valor precisa aparecer cedo: uma fonte real deve resultar em currículo fundamentado e capítulo revisável.

## 2. Fases

| Fase | Duração indicativa | Entrega | Critério de saída |
|---|---|---|---|
| 0. Decisões e descoberta | 1-2 semanas | Persona, curso piloto, corpus, rubrica, limites de custo | Hipótese e piloto aprovados |
| 1. Fundação | 1-2 semanas | Repo, Auth, DB, storage, CI, logs, tarefa simples | Curso privado persistido e retomável |
| 2. Fonte e currículo | 2-3 semanas | Upload, extração, busca, perfil, objetivos, ementa | Ementa com evidência aprovada |
| 3. Studio vertical | 2-3 semanas | Capítulo, citações, atividade, validação e editor | Capítulo revisado e privado |
| 4. Piloto | 2-3 semanas | 8-12 participantes, métricas, custo e feedback | Decisão de continuar, alterar ou interromper |
| 5. Comercial inicial | 3-6 semanas | Billing real, políticas e checkout, se houver demanda | Pagamento conciliado e custo previsível |
| 6. Expansão | Por evidência | Pesquisa avançada, tutor, equipes, GitHub, sandbox, multimídia | Cada capacidade aprovada por ROI |

As durações se sobrepõem em parte e dependem de equipe. Estimativa P0: 75 a 110 pessoa-dias. Para 2 a 3 pessoas efetivas, 8 a 12 semanas é uma janela de planejamento razoável, não garantia.

## 3. Marcos de entrega

### M0, Aprovação de produto
- Público inicial escolhido.
- Problema e fluxo documentados.
- Limites do MVP aprovados.
- Rubrica de qualidade definida.
- Política inicial de dados e fontes.

### M1, Fundação
- Monorepo.
- Ambientes.
- Auth e tenant.
- Banco e migrações.
- Storage privado.
- CI e deploy de homologação.
- Tarefa persistente de teste.

### M2, Fonte e planejamento
- Upload e URL.
- Extração.
- Curadoria.
- Busca.
- Perfil e objetivos.
- Competências e ementa.
- Aprovação humana.

### M3, Primeiro capítulo
- Geração estruturada.
- RAG com fontes autorizadas.
- Citações verificáveis.
- Editor.
- Atividade e rubrica.
- Validação e publicação privada.

### M4, Piloto
- Testes E2E.
- Corpus de avaliação.
- Revisão humana.
- Custos e latência.
- Feedback de usuário.
- Entrevistas de disposição a pagar.

### M5, Decisão comercial
- Rever custo p95.
- Rever preço por tarefa.
- Definir créditos e reembolso.
- Integrar pagamento somente se necessário.

## 4. Provas de conceito obrigatórias

1. Extração confiável de PDF com localizadores.
2. Busca híbrida lexical e vetorial.
3. Geração de ementa com schemas e evidências.
4. Resolução de citações sem IDs inventados.
5. Worker idempotente e recuperável.
6. Reserva concorrente de créditos simulados.
7. Testes de isolamento por tenant.
8. Coleta de URL protegida contra SSRF.
9. Avaliação humana e automatizada de qualidade.
10. Medição de custo por tarefa.

## 5. Plano de testes

- Unitários: transições, cálculos, schemas e regras.
- Integração: Postgres, storage, fila, provedores mock.
- Contrato: OpenAPI, schemas e eventos.
- E2E: briefing até publicação privada.
- Segurança: RLS, prompt injection, SSRF, upload e segredo.
- Concorrência: duas reservas, duas edições, job duplicado e cancelamento.
- Recuperação: reinício do worker, indisponibilidade de modelo e restauração.
- Pedagogia: revisão de objetivo, prática, feedback e evidência.

## 6. CI/CD

PR:
- lint, format, typecheck.
- testes unitários.
- testes de contrato.
- migrações em banco efêmero.
- testes de RLS.
- scanner de dependências e segredos.
- build.

Homologação:
- deploy automatizado.
- migrations compatíveis.
- E2E.
- provedor mock e sandbox de testes.
- carga inicial.
- alertas.

Produção:
- deploy gradual.
- backup e restore testados.
- limites de gasto.
- rotação de chaves.
- rollback.
- runbooks.

## 7. Observabilidade

Produto:
- briefing para ementa aprovada.
- tempo até primeiro capítulo.
- taxa de revisão e retrabalho.
- uso de fontes.
- retorno em 30 dias.
- disposição a pagar.

Técnico:
- p50/p95 de latência.
- idade da fila.
- taxa de erro por tarefa.
- retries.
- tokens e custo.
- reservas pendentes.
- falhas de citações.
- falhas de RLS.
- consumo por tenant.

Pedagógico:
- cobertura de objetivos.
- acerto em exercícios.
- qualidade de rubrica.
- pré/pós-teste.
- retenção posterior.
- desempenho em tarefa nova.

## 8. Estrutura inicial do repositório

```text
neo-study/
  apps/web/
  apps/api/
  apps/worker/
  packages/contracts/
  packages/ui/
  services/domain/
  services/application/
  services/ai/
  services/infrastructure/
  migrations/
  tests/unit/
  tests/integration/
  tests/contract/
  tests/e2e/
  tests/security/
  tests/evaluations/
  infra/
  docs/adr/
  docs/runbooks/
```

## 9. Riscos do roadmap

| Risco | Mitigação |
|---|---|
| Segmento inicial muda | Entrevistas antes de ampliar produto |
| Geração não é confiável | Corpus rotulado e revisão humana |
| Custo explode | Cotações, teto, modelos por tarefa e limite de retries |
| Fontes não podem ser armazenadas | Política de direitos e metadados sem cópia |
| RAG mistura tenants | RLS e filtros antes da recuperação |
| Equipe tenta construir todos os módulos | Gate formal de P0/P1/P2 |
| Cobrança confusa | Simulação, teste de compreensão e preço explícito |
| Sandbox atrasa | Manter fora do caminho crítico |

## 10. Gates de decisão

**Gate A:** usuários reconhecem o problema e aceitam testar.  
**Gate B:** fontes e citações são confiáveis.  
**Gate C:** currículo e capítulo passam em revisão.  
**Gate D:** custo p95 cabe no teto econômico.  
**Gate E:** usuários retornam e demonstram intenção de pagamento.  
**Gate F:** somente então ampliar Academy, Lab, multimídia ou marketplace.

## 11. Parecer de prontidão

O projeto está pronto para iniciar descoberta final, provas de conceito e MVP vertical. Não está pronto para desenvolvimento simultâneo de todos os módulos. A prioridade é transformar a visão em uma experiência demonstrável e mensurável, não em uma coleção de serviços sofisticados.
