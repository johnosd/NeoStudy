# Neo Study
## Auditoria executiva independente

**Data de corte:** 08/12/2026  
**Base documental:** `Neo-Study.md` v1.0, `Neo-Study-Especificacao-Tecnica.md` v0.1 e os 13 wireframes do arquivo `Neo-Study-documentacao-completa.zip`.  
**Natureza:** auditoria de planejamento. Não houve auditoria de código, infraestrutura implantada ou integrações, porque esses elementos não foram fornecidos.

## 1. Parecer executivo

**O Neo Study é tecnicamente viável, mas ainda não está pronto para iniciar a construção integral descrita na visão original.** Está suficientemente desenvolvido para iniciar uma prova de conceito e um MVP vertical, desde que sejam resolvidas as decisões de público inicial, escopo, experiência de aprendizagem, modelo de créditos e limites de segurança.

A arquitetura conceitual tem boas decisões: workflow controlado pelo software, agentes especializados, fontes rastreáveis, aprovação humana, versionamento, contexto por curso e capítulo, isolamento de dados e medição de custos. O problema é a quantidade de capacidades planejadas em paralelo.

A proposta original tenta combinar criação de cursos, pesquisa de mercado, RAG, autoria, laboratório de código, avaliação profissional, tutor, publicação, marketplace, multimídia e cobrança por créditos. Isso representa vários produtos conectados, não um MVP.

**Recomendação central:** preservar a visão de longo prazo e reduzir a primeira entrega a uma experiência completa: intenção de aprendizagem, referências, currículo fundamentado, aprovação humana, geração de um capítulo com citações verificáveis, atividade prática simples e revisão. Medir custo real e qualidade desde o início. Não construir marketplace, sandbox, GitHub, vídeo ou cobrança comercial no primeiro corte.

## 2. Materiais efetivamente analisados

| Arquivo | Resultado |
|---|---|
| `Neo-Study.md` | Lido integralmente, 650 linhas. Documento mestre de produto, UX, arquitetura conceitual e monetização. |
| `Neo-Study-Especificacao-Tecnica.md` | Lido integralmente, 555 linhas. Especificação de MVP, arquitetura, APIs, dados, segurança, billing, backlog e ADRs. |
| `Neo-Study-documentacao-completa.zip` | Aberto e inspecionado. Contém uma cópia idêntica do documento mestre e 13 imagens de wireframes. |
| 7 imagens anexadas separadamente | Inspecionadas. |
| 13 wireframes do ZIP | Inspecionados individualmente. |

O pacote não contém código-fonte, migrações SQL completas, especificação OpenAPI em YAML/JSON, CSV de backlog, contratos de fornecedores, resultados de benchmark, transcrição literal integral das conversas ou evidências de pesquisa de mercado. O backlog está em tabela Markdown. O documento mestre informa que parte da primeira discussão foi sintetizada, não transcrita literalmente.

**Segurança documental:** a inspeção textual e OCR das imagens não encontrou comandos que tentem substituir as instruções da auditoria ou manipular o comportamento do assistente.

## 3. Diagnóstico de maior impacto

### 3.1 O produto ainda não escolheu seu primeiro cliente

O documento descreve autodidatas, profissionais em transição, professores, criadores comerciais e organizações. Cada público tem jornada, disposição a pagar, ciclo de venda e requisitos diferentes.

A hipótese recomendada para o piloto é **instrutores, consultores e equipes pequenas que produzem treinamento técnico ou profissional**. Eles têm um problema recorrente de estruturar conteúdo, relacionar referências a competências e criar atividades avaliáveis. A hipótese precisa ser validada com entrevistas e pilotos pagos, não tratada como fato.

### 3.2 A geração de cursos, isoladamente, não diferencia o produto

Coursebox e Mindsmith já oferecem geração de cursos ou aulas com IA, créditos, avaliações e formatos de distribuição. Teachable e Thinkific disputam a infraestrutura comercial e de entrega. Gemini Notebook, anteriormente NotebookLM, oferece pesquisa conversacional baseada em fontes, citações e guias de estudo.

A diferenciação potencial do Neo Study deve estar no encadeamento rastreável:

1. Evidência e proveniência das fontes.
2. Relação entre necessidades, competências e currículo.
3. Aprovação e versionamento humano.
4. Conteúdo ligado às fontes realmente utilizadas.
5. Prática e avaliação ligadas às competências.

Isso ainda é uma hipótese de valor. Deve ser testada contra fluxos reais dos clientes.

### 3.3 A arquitetura está superdimensionada para o primeiro lançamento

A especificação propõe Next.js, FastAPI, LangGraph, PostgreSQL, pgvector, Supabase, Redis, Celery, Vercel, Railway, Langfuse e E2B. Nem todas essas peças precisam existir no primeiro piloto.

O MVP pode começar com monólito modular, um worker, PostgreSQL, pgvector quando justificado, fila PGMQ ou mecanismo equivalente e chamadas de modelo estruturadas. PydanticAI é uma opção adequada para saídas tipadas e abstração de provedores. LangGraph e Temporal devem ser decisões condicionadas a requisitos comprovados de execução durável e grafos complexos.

### 3.4 Os wireframes prometem capacidades excluídas do MVP

O wireframe de prática apresenta execução de código e testes. O wireframe de projeto apresenta GitHub. A especificação técnica adia sandbox e GitHub. Essa divergência precisa ser corrigida antes de iniciar o frontend.

Há também diferença visual entre o dashboard escuro e a maior parte das telas claras, excesso de painéis persistentes e falta de telas de avaliação, carteira, publicação e experiência do aluno.

### 3.5 A estratégia pedagógica é promissora, mas ainda não demonstra aprendizagem

A proporção 25% teoria e 75% prática é uma diretriz configurável, não uma regra universal. A qualidade precisa ser medida por retenção, transferência, desempenho em tarefas e evidências de competência, não por quantidade de páginas ou aulas produzidas.

## 4. Notas de maturidade

As notas avaliam a maturidade do planejamento documental, não um software em produção.

| Dimensão | Nota | Diagnóstico resumido |
|---|---:|---|
| Arquitetura de software | 6,5 | Boa separação conceitual, stack ampla e decisões ainda não testadas. |
| Arquitetura multiagente | 7,0 | Hierarquia e controle determinístico são bons; excesso de agentes é risco. |
| Escalabilidade | 6,0 | Há intenção de escalar workers, mas sem benchmarks, SLOs ou capacidade medida. |
| Segurança | 5,5 | Bons princípios, faltam threat model operacional, testes e decisões de dados. |
| Manutenibilidade | 6,5 | Monólito modular é adequado; múltiplos runtimes e filas elevam manutenção. |
| Viabilidade técnica | 8,5 | Componentes são realizáveis com tecnologias maduras. |
| Viabilidade comercial | 4,5 | Segmento, preço, conversão e retenção não foram validados. |
| Experiência do usuário | 7,0 | Direção visual consistente em parte, mas há densidade e divergências. |
| Qualidade pedagógica | 6,5 | Competências e prática estão presentes; eficácia não foi testada. |
| Controle de custos | 7,0 | Orçamento e reservas foram pensados; faltam dados de consumo real. |
| Monetização | 5,0 | Modelo de créditos coerente, sem preço, margem ou demanda demonstrados. |
| Diferenciação competitiva | 5,0 | Potencial em rastreabilidade, ainda não provado perante concorrentes. |
| Maturidade do planejamento | 6,5 | Documentação rica, mas faltam artefatos executáveis e decisões fechadas. |
| Viabilidade do MVP | 7,5 | Boa se o escopo for reduzido ao fluxo vertical recomendado. |

## 5. Decisões a preservar

- Workflow determinístico controlado pelo software.
- Agentes como capacidades especializadas, não como uma rede de conversas livres.
- Aprovação humana da ementa antes da produção.
- Contexto compartilhado por curso, com escopo específico por capítulo e tarefa.
- Fontes versionadas, citações rastreáveis e curadoria explícita.
- Conteúdo aprovado imutável, com novas versões para alterações.
- Medição de consumo desde o piloto.
- Monólito modular e workers compartilhados.
- Prática vinculada a objetivos e competências.
- Interface com editor central e painéis contextuais.

## 6. Decisões a rever

| Decisão atual | Recomendação |
|---|---|
| Implementar os cinco módulos de produto no MVP | Começar com Research, Architect e Studio em uma jornada integrada. |
| Neo Lab como ambiente de execução | Começar com exercícios por regras e projetos com rubricas, sem executar código. |
| Neo Academy como plataforma de publicação | Limitar a pré-visualização privada de uma versão. |
| LangGraph + Celery/Redis desde o início | Testar workflow determinístico, PydanticAI e PGMQ primeiro. |
| Marketplace e multimídia na visão inicial de entrega | Adiar até haver demanda e unit economics. |
| Pesquisa de vagas como etapa ampla | Torná-la opcional e limitada ao treinamento profissional. |
| Ledger comercial completo no piloto | Manter telemetria, teto de custo e créditos simulados. Implementar pagamentos depois. |

## 7. MVP recomendado

O primeiro fluxo deve permitir:

1. Criar um curso privado a partir de uma intenção.
2. Adicionar PDF e URL pública.
3. Extrair, organizar e pesquisar referências.
4. Definir público, nível e objetivo por entrevista ou descrição.
5. Gerar uma proposta de competências e ementa.
6. Exibir evidências, limitações e fontes por tópico.
7. Permitir edição e aprovação explícita.
8. Gerar um capítulo com objetivos, citações e uma atividade.
9. Revisar e publicar privadamente para leitura.
10. Registrar custo, latência, erros e consumo simulado.

O curso FDE pode ser usado como cenário de aceitação, mas os números e referências dos wireframes são ilustrativos e não comprovam pesquisa real.

## 8. Parecer final

- **É tecnicamente viável?** Sim.
- **A arquitetura está superdimensionada?** Sim, para o MVP. Não necessariamente para a visão futura.
- **Maiores riscos?** Falta de foco comercial, geração sem aprendizagem demonstrada, custo de uso mal calibrado, vazamento entre tenants, prompt injection, direitos autorais e escopo excessivo.
- **O que preservar?** Fontes rastreáveis, workflow determinístico, contexto compartilhado, aprovação humana, versionamento e prática orientada a competências.
- **O que rever?** Quantidade de módulos ativos, frameworks simultâneos, sandbox, GitHub, Academy, marketplace e billing comercial.
- **Qual arquitetura adotar?** Monólito modular, FastAPI, PostgreSQL/pgvector, worker e fila simples, PydanticAI ou chamadas estruturadas equivalentes, storage privado e telemetria.
- **MVP ideal?** Um fluxo completo de referência até capítulo revisado, com uma prática simples.
- **Primeiro componente?** Um fluxo vertical que prove criação, ingestão de fonte, currículo fundamentado e geração de capítulo, acompanhado de custo medido.
- **Hipóteses a validar?** Segmento, disposição a pagar, qualidade das citações, economia por capítulo, valor da análise de gaps e efeito pedagógico.
- **Pode iniciar?** Pode iniciar uma prova de conceito e o MVP reduzido. Não recomendo iniciar a implementação integral do roadmap atual.

**Confiança do parecer:** alta para os conflitos documentais e recomendações de redução de escopo; média para escolha de ferramentas; baixa para previsão comercial e eficácia pedagógica, pois dependem de testes reais.

## 9. Próximas decisões obrigatórias

1. Aprovar o público inicial.
2. Aprovar o fluxo vertical do MVP.
3. Definir limites de documentos, capítulos e consumo por tarefa.
4. Escolher provedor de IA e política de dados.
5. Aprovar arquitetura enxuta e plano de segurança.
6. Executar piloto com usuários reais antes de construir os módulos adiados.
