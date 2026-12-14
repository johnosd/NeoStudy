# ADR-007: Créditos do criador e contabilidade de consumo

## Status

Proposta — aguardando conclusão da discussão arquitetural. Não autoriza contratação, deploy, chamadas pagas ou migração de dados.

## Date

2026-12-02

## Context

O usuário confirmou: a plataforma terá suas próprias contas de API; o criador usa créditos. Crédito comercial do criador e custo monetário da plataforma são grandezas diferentes. A 005 ainda não especifica cobrança e reserva.

## Proposed Decision

- Manter conta de créditos do criador e registro histórico imutável de concessões/compras futuras, reservas, consumo, liberações e ajustes. Saldo consultável é projeção reconciliável, não um número livremente alterado.
- Antes de disparar operação paga, validar propriedade, autorização, tarifa aplicável e limite; reservar créditos em transação concorrente segura.
- Associar reserva a tarefa e versão de tarifa. Ao finalizar/reconciliar, confirmar consumo autorizado e liberar excedente, com idempotência.
- Registrar separadamente uso e custo técnico dos provedores (tokens, busca, OCR e demais itens) e créditos comerciais debitados. Não supor que um crédito equivale a um token ou a uma unidade monetária.
- Guardar moeda, unidade, origem e versão da tabela de preços e diferenciar custo estimado de custo confirmado. Não usar números de ponto flutuante para saldos/valores financeiros.
- Interromper ou solicitar nova autorização ao atingir o limite, sem usar saldo negativo como comportamento implícito.
- Evitar cobrança duplicada em cliques/reentregas; reconciliar uso incerto antes de liberar reserva ou repetir chamada paga.
- Nesta arquitetura, cobrança é do criador. Acesso de aluno não consome automaticamente sua carteira nem a do criador.
- Proposta inicial separa controle de consumo de checkout: compra de créditos, processador de pagamento, impostos, estornos e expiração requerem escopo próprio. Não presumir valores ou direitos comerciais.

## Alternatives Considered

- Somente logs de tokens: não controlam crédito comercial nem concorrência.
- Debitar apenas ao final sem reservar: tarefas simultâneas podem exceder saldo.
- Saldo mutável sem histórico: impede auditoria e reconciliação.
- Equiparar automaticamente créditos a tokens: custos variam por modelo, operação e ferramentas.
- Chaves fornecidas por cada usuário: não corresponde à decisão de contas de API da plataforma.

## Consequences

Positivas: consumo rastreável e proteção de orçamento, separação entre preço comercial e custo operacional.
Negativas: reservas, falhas incertas e conciliação aumentam complexidade; preço e política comercial precisam de decisão antes de cobrar dinheiro real.

## Migration and Revisit Conditions

Adicionar especificação de controle de créditos antes de liberar APIs pagas a criadores. Testar concorrência, idempotência, timeout após chamada externa e reconciliação. Não converter automaticamente uso histórico do Codex em dívida ou consumo de créditos.

## Open Decisions

Definir unidade/preço do crédito, tarifas por operação/modelo, política de cobrança em falhas/cancelamentos, validade e aquisição. Não são decisões aprovadas por esta proposta.

## Sources

[Transações e locks — PostgreSQL](https://www.postgresql.org/docs/current/explicit-locking.html)

