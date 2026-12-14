# ADR-002: PostgreSQL como banco transacional do sistema

## Status

Proposta — aguardando conclusão da discussão arquitetural. Não autoriza contratação, deploy, chamadas pagas ou migração de dados.

## Date

2026-12-02

## Context

Contas, propriedade de programas, referências, versões, execuções e créditos têm relações e invariantes de consistência. Os snapshots JSON atuais são adequados ao fluxo local, mas não constituem persistência concorrente de uma aplicação multiusuário.

## Proposed Decision

- Usar PostgreSQL como fonte de verdade dos dados do sistema; propor Supabase gerenciado como forma inicial de operação.
- Usar tabelas e relacionamentos para propriedade, materiais, execuções e créditos; JSONB para estruturas variáveis como detalhes de extração, nunca como substituto de todas as relações.
- Persistir metadados de materiais, vínculos, hash, tamanho, tipo, origem, versões, estados, resultados e localização de objetos. Guardar trechos/texto extraído consultável com vínculo ao original.
- Separar eventos históricos imutáveis de projeções de estado atual.
- Começar com filtros e busca textual; banco vetorial não é requisito inicial. Se busca semântica for comprovadamente útil, avaliar extensão/índice no mesmo ecossistema antes de novo banco.

## Alternatives Considered

- MongoDB: flexível para documentos, mas as relações, propriedade e contabilidade exigiriam disciplina adicional sem vantagem estabelecida para este domínio.
- SQLite: útil para uso local e testes, mas não é a proposta para banco compartilhado gerenciado multiusuário.
- JSON em diretórios: preservar como fonte legada/exportação, não usar como banco transacional concorrente.
- Banco vetorial como principal: resolve recuperação por similaridade, não substitui contas, transações, vínculos e créditos.

## Consequences

Positivas: relações, transações e consulta de dados flexíveis no mesmo banco.
Negativas: migrações de schema, políticas de acesso e índices passam a ser necessários; serviço gerenciado tem custos e limites a estimar.

## Migration and Revisit Conditions

Importar metadados com GUIDs e histórico preservados, verificando invariantes e reconciliação antes de mudar a fonte de verdade. Revisitar fornecedor por custo, região, backup ou escala, mantendo modelo PostgreSQL portável.

## Open Decisions

Aprovação da proposta técnica e detalhamento no sdd-plan.

## Sources

[JSON e JSONB — PostgreSQL](https://www.postgresql.org/docs/current/datatype-json.html)
[Controle de concorrência — PostgreSQL](https://www.postgresql.org/docs/current/explicit-locking.html)

