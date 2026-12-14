# Proposta de arquitetura — NeoStudy

Date: 2026-12-02
Status: Em discussão; ADRs propostas, sem contratação, deploy ou alteração de implementação.

## Direção

Definir arquitetura antes do sdd-plan da 005. A transição agora é de ferramenta local para produto web multiusuário com APIs da plataforma e créditos do criador. Esse escopo muda persistência, autorização, execução e controle de consumo.

Decisões confirmadas pelo usuário:
- LangChain para modelos; DeepSeek inicial; Claude/Anthropic e OpenAI possíveis depois.
- Priorizar serviços gerenciados para poucos usuários; avaliar custos antes de contratar.
- Contas de API da plataforma; o CRIADOR consome créditos.
- Preservar acervo e histórico; sem deploy autorizado nesta fase.

Recomendações de stack abaixo ainda são propostas técnicas, não escolhas ratificadas.

## Componentes recomendados

| Responsabilidade | Proposta | Racional |
| --- | --- | --- |
| Web e API de interação | Next.js, React, TypeScript | Landing e workspace no mesmo produto; base próxima ao Node.js atual. |
| Dados do sistema | PostgreSQL gerenciado via Supabase | Relações, transações, propriedade, execuções e créditos. |
| Arquivos | Supabase Storage privado | Originais e derivados persistidos, separados dos metadados. |
| Login | Supabase Auth com Google | Identidade gerenciada integrada ao ecossistema proposto. |
| Modelos | LangChain atrás de interface própria; DeepSeek primeiro | Evolução para outros provedores sem acoplar domínio ao framework. |
| Execução | Worker Node.js e fila durável em PostgreSQL | Pesquisa, parsing e análise fora da requisição da UI. |
| Créditos | Registro imutável, reservas e reconciliação em PostgreSQL | Cobrança do criador, separada de custo das APIs. |
| Busca semântica | Adiar; avaliar índice vetorial quando houver necessidade comprovada | Evitar segundo banco sem caso de uso validado. |

Supabase aqui é uma plataforma de serviços: o banco de dados continua sendo PostgreSQL. O fornecedor de hospedagem da web/worker não está escolhido.

## Fluxo

```mermaid
flowchart TD
  C[Criador] --> W[Web e API Next.js]
  W --> A[Google via Supabase Auth]
  W --> D[(PostgreSQL: programas, tarefas e créditos)]
  W --> S[Storage privado: originais e derivados]
  D --> Q[Fila durável]
  Q --> K[Worker Node.js]
  K --> T[Busca, coleta e parsers]
  K --> L[Interface de modelos / LangChain]
  L --> DS[DeepSeek inicial]
  L -. futuro .-> O[OpenAI / Anthropic]
  T --> S
  K --> D
```

A fila não movimenta arquivos inteiros: referencia materiais e tarefas autorizados. O worker pode acessar conteúdo apenas no escopo da tarefa. A web aplica autorização antes de qualquer operação.

## Onde ficam os materiais

Exemplo: um PDF de ementa recebido do criador.

1. Seus bytes originais ficam em objeto privado, com identidade e hash.
2. PostgreSQL guarda proprietário, programa, fonte, tamanho, hash, estado e chave do objeto.
3. O worker extrai texto com localização e versão do parser.
4. Texto/segmentos consultáveis ficam no PostgreSQL; derivados persistidos também podem ser arquivos no storage.
5. LangChain recebe apenas o contexto necessário à tarefa; o resultado liga as afirmações às fontes.
6. A interface distingue recebido, extraído, analisado, parcial e falha.

MD, TXT e HTML originais também são arquivos preservados, mesmo quando seu texto é indexado. Word deve ter formatos aceitos delimitados; a 005 prevê DOCX, não todo formato antigo DOC. EPUB segue futuro. Um índice vetorial, se introduzido, será derivado reconstruível e não substituirá os originais.

## Créditos do criador

Fluxo proposto: verificar saldo/tarifa → reservar limite → enfileirar tarefa → executar dentro do limite → registrar consumo → confirmar débito e liberar excedente.

Créditos comerciais e custo de APIs são registros diferentes. A política de cobrança em falhas, unidade, preços, validade e aquisição precisa ser definida em especificação própria. Reserva não é cobrança definitiva. Falhas externas de resultado incerto exigem reconciliação; não repetir automaticamente uma chamada paga só porque houve timeout.

Nesta etapa não há compra de créditos nem integração com processador de pagamento. O acesso do aluno é futuro e não recebe cobrança implícita.

## Impacto nas specs

- A 005 pode continuar como objetivo de interface/Research Kit, mas seu plano deve consumir as ADRs aceitas.
- Antes de liberar execução paga, especificar reserva/consumo/créditos e esclarecer no produto a autorização do criador.
- Trocar o Codex por DeepSeek exige substituir também a composição das ferramentas, validar pesquisa/coleta real e atualizar as dependências da 005; a antiga prova do Codex não valida o novo fluxo.
- Infraestrutura de persistência, identidade e worker deve ser dividida em entregas pequenas e verificáveis. Detalhes de implementação/contratos ficam no sdd-plan.
- Constitution e PRODUCT.md ainda descrevem operação local individual: conciliar formalmente com a direção aprovada antes da execução; esta proposta não os altera implicitamente.
- Hospedagem, região, orçamento, retenção/backup e expectativas operacionais precisam ser fechados antes de provisionar. Não estimar custo com “gratuito para sempre”.
- As decisões não são promovidas a regras obrigatórias da constitution sem confirmação explícita.

## Migração

Inventariar o acervo → criar adaptadores e schema → copiar sem apagar fontes → vincular conta autorizada → verificar IDs, versões, hashes e histórico → validar isolamento/retomada → mudar entrada ativa.

Metadados e arquivos devem ter backup e restauração testados em conjunto. Não expor o painel legado sem autenticação como atalho para o acervo migrado. Não converter uso histórico em cobrança.

## Próxima decisão

Revisar e ratificar o conjunto proposto antes do sdd-plan. Decisões comerciais de créditos e escolha da ferramenta de busca permanecem explícitas, sem impedir a avaliação da stack.

Os scripts new-adr.ps1 e adr-template.md estão ausentes neste checkout; os documentos foram criados manualmente em sequência, com status Proposta.

## ADRs

- [ADR-001](../.sdd/adr/001-stack-web-e-modularidade.md) — Aplicação web TypeScript com Next.js e núcleo independente
- [ADR-002](../.sdd/adr/002-postgresql-dados-do-sistema.md) — PostgreSQL como banco transacional do sistema
- [ADR-003](../.sdd/adr/003-objetos-privados-e-proveniencia.md) — Arquivos originais em armazenamento privado de objetos
- [ADR-004](../.sdd/adr/004-identidade-google-e-isolamento.md) — Google login e isolamento por criador
- [ADR-005](../.sdd/adr/005-langchain-e-provedores-de-modelo.md) — LangChain com DeepSeek inicial e adaptadores de modelos
- [ADR-006](../.sdd/adr/006-worker-fila-e-coleta.md) — Execução durável e pipeline de pesquisa e extração
- [ADR-007](../.sdd/adr/007-creditos-do-criador-e-custos.md) — Créditos do criador e contabilidade de consumo

## Documentação consultada

- [Next.js](https://nextjs.org/docs/app/getting-started/server-and-client-components).
- [PostgreSQL JSONB](https://www.postgresql.org/docs/current/datatype-json.html).
- [Supabase Storage](https://supabase.com/docs/guides/storage), [Auth Google](https://supabase.com/docs/guides/auth/social-sign-in/auth-google), [RLS](https://supabase.com/docs/guides/database/postgres/row-level-security) e [Queues](https://supabase.com/docs/guides/queues).
- [LangChain DeepSeek](https://docs.langchain.com/oss/javascript/integrations/chat/deepseek).
- [DeepSeek tool calls](https://api-docs.deepseek.com/guides/tool_calls/) e [Search & Fetch](https://api-docs.deepseek.com/guides/search/).

Consultas feitas via Context7 e páginas oficiais. Capacidades de modelos e serviços devem ser testadas na versão/conta escolhida; documentação não é evidência de integração real do NeoStudy.

