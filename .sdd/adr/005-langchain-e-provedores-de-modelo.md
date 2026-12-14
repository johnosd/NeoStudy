# ADR-005: LangChain com DeepSeek inicial e adaptadores de modelos

## Status

Proposta — aguardando conclusão da discussão arquitetural. Não autoriza contratação, deploy, chamadas pagas ou migração de dados.

## Date

2026-12-02

## Context

O usuário definiu LangChain, DeepSeek inicialmente e possibilidade futura de Claude/Anthropic e OpenAI. As contas de API serão da plataforma, com consumo cobrado do criador por créditos. Hoje a pesquisa depende do Codex local.

## Proposed Decision

- Usar LangChain para integração de modelos no worker, com interface própria do NeoStudy em torno do framework.
- Implementar DeepSeek primeiro; permitir adaptadores Anthropic e OpenAI posteriormente, sem exigir implementação imediata de todos.
- Configurar provedor/modelo por operação e registrar ID do modelo, versão de prompt, parâmetros relevantes, uso e resultado validado.
- Tratar suporte a tools, streaming, saída estruturada e limites como capacidades por modelo: compatibilidade de API não garante equivalência de comportamento.
- Validar saídas contra schemas do domínio e preservar evidências; não entregar acesso irrestrito de arquivos/banco ao modelo.
- Não fazer fallback silencioso para outro provedor/modelo: pode mudar custo, capacidade e destino dos dados.
- Não exigir LangGraph inicialmente; considerar quando pausas humanas, ramificações e retomadas complexas justificarem. Estado de negócio e créditos persistem fora da memória do agente.
- Manter o Codex local como adaptador legado de uso autorizado; não oferecer sua conta conectada a outros criadores.

## Alternatives Considered

- SDKs diretos para cada provedor: menos dependência de framework, mas exigem mais integração repetida para o caminho multiprovedor já desejado.
- Todo o domínio acoplado a classes LangChain: aumenta custo de substituição e de testes; rejeitado.
- Um único endpoint compatível para todos os modelos: insuficiente para diferenças de tools, schemas, uso e falhas.
- Plataforma dependente da sessão Codex local: inadequada como autorização compartilhada do serviço.

## Consequences

Positivas: integração multiprovedor e direção explícita para DeepSeek.
Negativas: camada adicional e atualizações; cada combinação modelo/adapter exige testes. Documentação de integrações pode conter ressalvas antigas: capacidades precisam de teste real no modelo escolhido.

## Migration and Revisit Conditions

Introduzir novo adaptador e comparar pesquisa/análise com conjunto real de fontes e casos de falha. Não considerar prova antiga do Codex como validação da integração DeepSeek.

## Open Decisions

Escolher modelo DeepSeek concreto, capacidades testadas e limites de consumo no planejamento. Não provisionar ou testar chaves nesta discussão.

## Sources

[ChatDeepSeek — LangChain](https://docs.langchain.com/oss/javascript/integrations/chat/deepseek)
[Saída estruturada — LangChain](https://docs.langchain.com/oss/javascript/langchain/structured-output)
[Tool calls — DeepSeek](https://api-docs.deepseek.com/guides/tool_calls/)

