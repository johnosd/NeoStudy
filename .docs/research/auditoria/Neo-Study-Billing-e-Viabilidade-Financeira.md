# Neo Study
## Neo Billing e viabilidade financeira

**Data de referência:** 08/12/2026  
**Moeda dos exemplos:** USD. Não foi aplicada conversão cambial.  
**Status:** simulação hipotética, não preço aprovado nem previsão garantida.

## 1. Diagnóstico

O modelo de créditos é coerente para uma plataforma cujo custo varia por modelo, tokens, pesquisa, extração, embeddings, mídia e sandbox. O risco é vender créditos sem conhecer o custo p95 por tarefa.

O primeiro piloto deve medir custo e simular saldo. Não deve cobrar de verdade antes de validar consumo, falhas, suporte, reembolso e disposição a pagar.

## 2. Arquitetura do billing

### Ciclo de tarefa

1. Calcular cotação com tipo, escopo, hash de entrada e versão de preço.
2. Mostrar custo em créditos e teto de custo interno.
3. Receber autorização explícita.
4. Reservar créditos atomicamente.
5. Criar tarefa e evento outbox na mesma transação.
6. Executar com idempotência e limites.
7. Registrar tokens, chamadas, tempo e custos.
8. Validar resultado.
9. Liquidar consumo e liberar excedente, ou liberar/devolver em falha.
10. Reconciliar saldo, ledger e custo do provedor.

### Ledger

Ledger append-only com eventos:
- `grant`
- `purchase`
- `reserve`
- `settle`
- `release`
- `refund`
- `expire`
- `adjustment`

Saldo disponível e reservado são projeções. A origem auditável são os movimentos. Não permitir update/delete de movimentos. Ajustes devem gerar novo lançamento com motivo e ator.

### Invariantes

- Saldo nunca negativo.
- Uma reserva por tarefa.
- Cotação expira.
- Cotação referencia preço e escopo imutáveis.
- Uma chave de idempotência por comando.
- Reserva, tarefa e outbox na mesma transação.
- Reentrega de job não duplica liquidação.
- Pagamento só concede créditos após confirmação server-side.
- Webhook tem assinatura, deduplicação e proteção contra replay.
- Modelo nunca altera ledger diretamente.

### Política de falhas

- Falha técnica antes de produzir resultado: liberar reserva.
- Falha após custo externo incorrido: registrar custo interno, devolver conforme política comunicada.
- Resultado parcial: não cobrar sem regra explícita e confirmação prévia.
- Cancelamento: parar novas chamadas, registrar o que já foi executado e aplicar política transparente.
- Retry automático: não gerar nova reserva nem duplicar efeito.

## 3. Metodologia de preço em créditos

Medir por tarefa:
- Tokens input/output/cache.
- Modelo e provedor.
- Pesquisa e chamadas externas.
- Embeddings.
- Extração e OCR.
- Storage e transferência incremental.
- Tempo de worker.
- Mídia e sandbox, quando existirem.
- Retries, falhas e tarefas subsidiadas.

Fórmula de custo variável:

`C_tarefa = C_modelos + C_pesquisa + C_embeddings + C_processamento + C_storage_incremental + C_midia + C_sandbox + C_retries`

Para cada operação, usar distribuição de custo p50/p95. Não precificar só pela média.

Uma regra inicial:

`Custo máximo permitido = Receita líquida esperada × participação-alvo de custo variável`

`Créditos da tarefa = arredondar para cima(Custo p95 convertido em moeda / valor monetário efetivo por crédito / fator de custo permitido)`

A tabela de créditos precisa ter versão, data efetiva e validade. Alterar preço não pode modificar cotação já autorizada.

## 4. Referência de custo de modelos

A página oficial do Gemini API consultada em 08/12/2026 publica, para Gemini 3.8 Flash Standard:
- Até 31/12/2026: US$ 0,75 por milhão de tokens de entrada e US$ 3,75 por milhão de saída.
- A partir de 01/01/2027: US$ 1,50 de entrada e US$ 7,50 de saída.
- Grounding com Google Search: 5.000 chamadas gratuitas mensais compartilhadas, depois US$ 14 por mil requisições, conforme condições da página.

Fonte: https://ai.google.dev/gemini-api/docs/pricing/

### Exemplos de consumo por usuário pagante/mês

| Perfil | Input | Output | Custo até 31/12/2026 | Custo a partir de 01/01/2027 |
|---|---:|---:|---:|---:|
| Leve | 250 mil | 50 mil | US$ 0,375 | US$ 0,75 |
| Base | 1,2 milhão | 250 mil | US$ 1,8375 | US$ 3,675 |
| Pesado | 3 milhões | 600 mil | US$ 4,50 | US$ 9,00 |

Aplicando uma reserva hipotética de 30% para retries, embeddings e custos variáveis auxiliares:
- Leve: aproximadamente US$ 0,98 a partir de janeiro.
- Base: aproximadamente US$ 4,78.
- Pesado: aproximadamente US$ 11,70.

A reserva de 30% é premissa de simulação, não cotação. Pesquisa, OCR, storage, suporte e infraestrutura fixa precisam ser medidos separadamente.

## 5. Infraestrutura, preços oficiais consultados

| Serviço | Plano de referência | Preço base |
|---|---|---:|
| Supabase | Pro | US$ 25/mês |
| Railway | Pro, mínimo de uso | US$ 20/mês |
| Vercel | Pro | US$ 20/mês |
| Langfuse | Hobby | Gratuito |
| Langfuse | Core | US$ 29/mês |
| Langfuse | Pro | US$ 199/mês |
| E2B | Pro | US$ 150/mês + uso |

Fontes:
- https://supabase.com/pricing
- https://railway.com/pricing
- https://vercel.com/pricing
- https://langfuse.com/pricing
- https://e2b.dev/pricing

### Três cenários de infraestrutura

| Cenário | Composição | Base mensal |
|---|---|---:|
| MVP enxuto | Supabase Pro US$ 25 + Railway Pro US$ 20. Next.js pode rodar no Railway. PGMQ, sem Redis. | **US$ 45** |
| Lançamento gerenciado | Supabase Pro US$ 25 + Railway Pro US$ 20 + Vercel Pro US$ 20 + Langfuse Core US$ 29 | **US$ 94** |
| Crescimento com controles adicionais | Supabase Team US$ 599 + Railway Pro US$ 20 + Vercel Pro US$ 20 + Langfuse Pro US$ 199 | **US$ 838** |

O cenário de crescimento não é uma exigência automática para 10 mil usuários. Supabase Team foi incluído por recursos adicionais de segurança e governança, não apenas por volume. Os valores não incluem excedentes, compute adicional, egress, storage, impostos, equipe ou suporte.

E2B Pro acrescentaria US$ 150/mês mais consumo. Um sandbox padrão de 2 vCPU e 4 GiB por uma hora equivale a aproximadamente US$ 0,17, conforme as tarifas publicadas. Não incluir sandbox no MVP.

## 6. Simulação financeira

### Premissas

MAU significa usuários ativos no mês. Os cenários são hipóteses para testar sensibilidade.

| Premissa | Conservador | Base | Otimista |
|---|---:|---:|---:|
| Conversão para pago | 2% | 5% | 10% |
| Receita média por pagante | US$ 12 | US$ 19 | US$ 29 |
| Custo variável por pagante | US$ 11,70 | US$ 4,78 | US$ 0,98 |
| Custo variável por usuário gratuito | US$ 0,25 | US$ 0,20 | US$ 0,08 |

O cenário conservador representa baixa conversão e consumo elevado. O otimista representa melhor conversão e consumo leve. Nenhum cenário é previsão.

Infraestrutura fixa usada:
- 10 e 100 MAU: US$ 65/mês.
- 1.000 MAU: US$ 150/mês.
- 10.000 MAU: US$ 600/mês.

Os dois últimos valores são allowances de planejamento, não preços oficiais nem orçamento cotado.

### Resultados

| MAU | Cenário | Receita | Custo variável | Infraestrutura | Resultado antes de pessoal, impostos e marketing |
|---:|---|---:|---:|---:|---:|
| 10 | Conservador | 2,40 | 4,79 | 65 | -67,39 |
| 10 | Base | 9,50 | 4,29 | 65 | -59,79 |
| 10 | Otimista | 29,00 | 1,70 | 65 | -37,70 |
| 100 | Conservador | 24 | 47,90 | 65 | -88,90 |
| 100 | Base | 95 | 42,90 | 65 | -12,90 |
| 100 | Otimista | 290 | 17 | 65 | 208 |
| 1.000 | Conservador | 240 | 479 | 150 | -389 |
| 1.000 | Base | 950 | 429 | 150 | 371 |
| 1.000 | Otimista | 2.900 | 170 | 150 | 2.580 |
| 10.000 | Conservador | 2.400 | 4.790 | 600 | -2.990 |
| 10.000 | Base | 9.500 | 4.290 | 600 | 4.610 |
| 10.000 | Otimista | 29.000 | 1.700 | 600 | 26.700 |

Valores em USD por mês. Decimais de pagantes representam expectativa estatística, não pessoa fracionada. Resultado é contribuição após custos variáveis e infraestrutura modelada, antes de salários, marketing, taxas de pagamento, impostos, suporte, churn, chargebacks e custo de aquisição.

### Interpretação

- Com baixa conversão e uso intenso, o produto pode perder dinheiro mesmo com milhares de usuários.
- O cenário base exige aproximadamente 125 MAU para cobrir US$ 65 de infraestrutura, mantendo as demais premissas.
- O cenário otimista tem contribuição unitária maior, mas depende de consumo baixo e preço aceito.
- 10 usuários não validam escala nem pagam a infraestrutura e a equipe.
- O fator decisivo é controlar o consumo dos usuários gratuitos e o custo p95 dos pagantes.

## 7. Planos comerciais, hipótese para testar

Não aprovar preços ainda. Testar disposição a pagar com três estruturas:
- Free: uma criação limitada e fontes limitadas.
- Pro: assinatura com créditos incluídos e cotação transparente.
- Pay as you go: créditos adicionais.
- Teams: somente após validar compartilhamento e governança.

A cobrança não deve punir edição manual, navegação de fontes já armazenadas ou leitura do próprio conteúdo. Limites de armazenamento e tráfego podem existir, mas precisam ser distintos de créditos de IA.

## 8. Métricas de billing

- Custo p50/p95 por tarefa.
- Custo por capítulo aprovado.
- Custo por curso criado.
- Custo por usuário gratuito.
- Custo de retries.
- Créditos reservados e pendentes.
- Taxa de falha e devolução.
- Receita líquida por pagante.
- Margem de contribuição.
- Recarga e conversão.
- Chargebacks e fraude, quando houver pagamento.

## 9. Decisões obrigatórias antes da cobrança real

1. Escolher provedor de pagamento.
2. Definir política de crédito, validade, rollover e reembolso.
3. Definir política de cancelamento e tarefas parciais.
4. Validar tratamento contábil e tributário.
5. Definir webhook, conciliação e antifraude.
6. Medir custo real por modelo, região e ferramenta.
7. Testar concorrência de saldo.
8. Definir margem-alvo com base no mercado e suporte.
