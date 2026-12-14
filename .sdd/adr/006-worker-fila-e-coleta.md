# ADR-006: Execução durável e pipeline de pesquisa e extração

## Status

Proposta — aguardando conclusão da discussão arquitetural. Não autoriza contratação, deploy, chamadas pagas ou migração de dados.

## Date

2026-12-02

## Context

A fila atual está na memória do processo e o pesquisador usa o Codex. O Research Kit novo precisa analisar documentos, pesquisar/coletar fontes, preservar progresso e suportar créditos sem depender da duração de uma requisição web.

## Proposed Decision

- Executar pesquisa e processamento em worker Node.js separado da requisição web, com tarefas e eventos duráveis.
- Propor fila baseada em PostgreSQL; Supabase Queues/pgmq é candidato inicial coerente com o serviço gerenciado. Biblioteca/esquema final de execução será definido no plano.
- Cada tarefa tem identidade, proprietário, programa, estados, tentativa, prazo/lease e chave de idempotência. Entrega de mensagem não significa efeito exatamente uma vez.
- Separar fases: receber e preservar original → extrair com parser adequado → avaliar qualidade → analisar conteúdo útil → registrar derivados e lacunas.
- Tratar busca web, obtenção de páginas, downloads e navegação como ferramentas próprias substituíveis, independentes do modelo.
- DeepSeek documenta Search & Fetch; é candidato para pesquisa, a validar em disponibilidade, custo, evidência e qualidade antes da escolha. Retorno em Markdown não substitui original HTML/PDF quando necessário.
- Reutilizar aquisição HTTP/navegação já existente por adaptadores. Páginas detalhadas, links “saiba mais” e arquivos precisam de coleta efetiva.
- Conteúdo de documentos/páginas é dado não confiável. Restringir ferramentas, endereços acessíveis, formatos e execução de conteúdo ativo.
- Retomar/reconciliar estado interno não autoriza repetir chamadas pagas. Resultado incerto de provedor exige reconciliação ou intervenção explícita; não prometer ausência de duplicação em APIs sem idempotência.

## Alternatives Considered

- Tudo em rota HTTP: mistura latência de UI com processamento longo, falhas e consumo.
- Fila somente em memória: não preserva despacho após reinício e não atende operação multiusuário com créditos.
- Redis/fila separada desde o início: viável, mas adiciona serviço sem evidência de necessidade; revisitar por throughput.
- Tratar busca como resposta textual do modelo: não comprova consulta externa nem coleta.
- Usar LLM como parser universal: perde verificabilidade e ignora limitações por formato.

## Consequences

Positivas: progresso recuperável, limites por criador e responsabilidades claras.
Negativas: worker e observabilidade adicionais; filas podem reentregar; parsing/OCR têm limitações e custos próprios.

## Migration and Revisit Conditions

Migrar execução sem duplicar jobs ativos. Preservar originais e contratos existentes; testar crash, reentrega, estados parciais e páginas superficiais. OCR e suporte futuro EPUB exigem critérios próprios; não declarar suporte apenas por upload aceito.

## Open Decisions

Definir ferramenta inicial de busca, parsers, limites e política de tentativas no plano, com prova real antes do aceite.

## Sources

[Queues — Supabase](https://supabase.com/docs/guides/queues)
[Search & Fetch — DeepSeek](https://api-docs.deepseek.com/guides/search/)

