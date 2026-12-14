# Decisão — coleta de conteúdo programático confiável

Data: 2026-12-02
Fase: Decide
Veredito: go para especificar uma melhoria delimitada de confiabilidade; implementação não realizada nesta avaliação.

## Scorecard

| Critério | Avaliação | Evidência |
| --- | --- | --- |
| Validade do problema | strong | Queixa do usuário reproduzida no texto coletado e no caminho oficial ignorado. |
| Força da evidência | strong | Comparação arquivo local/página/trilha; navegador revelou 17 seções e tópicos públicos no primeiro acordeão. |
| Valor versus inação | adequate | O objetivo do produto depende de conteúdo curricular útil; retrabalho observado. Ganho quantitativo não medido. |
| Viabilidade e apetite | adequate | Usuário solicitou melhoria generalizável; caminho público e expansão de um componente foram demonstrados. Escopo limitado e sem novos serviços pagos. |
| Fit estratégico | strong | Concretiza FR-009/FR-012/FR-015 e princípios de cobertura honesta e proveniência da constitution. |

A evidência sustenta melhoria incremental com limites explícitos. Não sustenta um coletor universal infalível, cronograma fechado ou classificação de qualidade pedagógica.

## Abordagens candidatas

1. Recapturar apenas a DSA: resolve a referência atual, porém mantém a falha em outras fontes. Insuficiente como solução geral.
2. Descoberta e validação curricular em etapas, com núcleo reutilizável e ferramentas substituíveis: recomendada. Navegação orientada ao programa, captura estática/renderizada/PDF conforme evidência e avaliação explícita por partes.
3. Coletor totalmente autônomo com agente/modelo pago e varredura ampla: custo e complexidade não justificados. Fora do escopo aprovado.

## Abordagem recomendada

Separar os resultados de obtenção do arquivo, presença de conteúdo curricular e cobertura. Heurísticas ajudam a localizar candidatos, mas aprovação requer evidências de módulos/tópicos e das partes verificadas. Resultados inconclusivos permanecem para revisão.

Exemplos de comunicação:
- Página obtida; apenas visão comercial; ementa não obtida; link da trilha encontrado e ainda não percorrido.
- Ementa parcial; quatro cursos identificados; detalhes verificados em dois; outros dois pendentes de renderização.
- Ementa verificada em relação à publicação datada; partes identificadas conferidas; restrições complementares apresentadas separadamente.

As etiquetas são proposta de produto. Nomes finais de campos, migração e compatibilidade dos contratos exigem planejamento; a avaliação não modifica estados já persistidos.

## Se go — Handoff

Próxima etapa: sdd-specify para confiabilidade da coleta de conteúdo programático, incorporando problem.md sem repetir decisões já confirmadas.

Escopo: descoberta de links com relação de origem, conteúdo dinâmico público, extração curricular estruturada com proveniência, cobertura agregada por partes, diagnóstico acionável e testes de falsos positivos. DSA como primeiro aceite real; casos de outras fontes para regressão.

Preservar contratos existentes, arquivos originais, versões e dados de vagas. Novos contratos devem cobrir a utilidade do material, além da persistência. Não declarar a feature 001 convergida com base somente nos testes anteriores.

Ordem recomendada: corrigir os critérios e o fluxo reutilizável; recapturar DSA com originais e derivado curricular; reavaliar as referências existentes sem apagar o histórico.

## Validação desta avaliação

- Consultadas página principal, trilha oficial e quatro páginas componentes.
- Navegador isolado sem login: curso RAG, 17 seções visíveis, primeira seção expandida com tópicos.
- Lidos extrator, avaliação de materiais, agregador do relatório, spec e constitution.
- Prova de navegador é parcial e restrita ao diagnóstico. Não comprova captura integral nem implantação de melhorias.
- Nenhum código de produção alterado; testes de implementação não executados nesta avaliação.
