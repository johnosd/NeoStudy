# Neo Study
## Auditoria técnica, de produto, UX e pedagogia

**Data de corte:** 08/12/2026  
**Fontes primárias:** `Neo-Study.md` v1.0, `Neo-Study-Especificacao-Tecnica.md` v0.1 e 13 wireframes.

## 1. Escopo e limitações

Foram lidos integralmente os dois documentos Markdown e inspecionados os 13 wireframes do ZIP. As sete imagens separadas também foram inspecionadas. A cópia do documento mestre dentro do ZIP é idêntica ao arquivo Markdown separado.

Não foram fornecidos repositório, código, migrações completas, OpenAPI executável, logs, testes, métricas, contratos comerciais, pesquisas de usuários ou planilhas financeiras. Portanto, esta é uma auditoria do planejamento, não uma revisão de implementação.

Não foi encontrado texto que tente manipular as instruções da auditoria nos documentos ou nas imagens.

## 2. Análise documental individual

### 2.1 `Neo-Study.md`

Pontos fortes:
- Expõe a missão e os públicos possíveis.
- Define cinco módulos de produto e quatro componentes internos.
- Estabelece competências, fontes rastreáveis, aprovação e versionamento.
- Explica workflow, biblioteca, RAG, autoria, prática, tutoria e monetização.
- Registra que os dados de mockups são ilustrativos.

Pontos fracos:
- Público inicial amplo demais.
- Não há evidência de pesquisa real de vagas, cursos ou demanda de mercado.
- Os cinco módulos visíveis podem ser percebidos como cinco produtos.
- A proposta de distribuição 25/35/40 precisa ter unidade de medida e regras de configuração.
- O documento registra diretrizes acordadas, recomendações recebidas positivamente e pendências, mas algumas tabelas e telas antigas podem parecer decisões aprovadas.
- Os custos de infraestrutura são históricos, não cotação atual.
- A monetização é conceitual e não tem preço por crédito validado.

### 2.2 `Neo-Study-Especificacao-Tecnica.md`

Pontos fortes:
- Explicita que nada foi contratado, implantado ou validado.
- Define critérios de piloto e requisitos verificáveis.
- Usa Postgres como fonte de verdade.
- Prevê outbox, idempotência, leases, fencing tokens e estados de tarefa.
- Separa autorização de ferramentas do agente.
- Reconhece a necessidade de versões de entrada, orçamento, citações e revisão humana.
- Propõe testes de isolamento, concorrência, recuperação e qualidade.

Pontos fracos:
- O backlog P0 contém praticamente todo o fluxo de produto, pesquisa, gaps, Studio, prática e Academy. É extenso para uma primeira validação.
- E01-E03 provam autenticação, job e billing simulado, mas ainda não provam o valor principal de conteúdo fundamentado.
- A especificação chama alguns elementos de contratos de API, mas fornece rotas e respostas resumidas, não OpenAPI completo.
- O modelo de dados é um bom esboço, não um schema implementável sem revisão de chaves, constraints e políticas.
- A escolha LangGraph + Celery + Redis ainda não foi comparada experimentalmente com opções menores.
- Metas p95, RPO e RTO são propostas, não SLAs.

### 2.3 ZIP e wireframes

O ZIP contém `Neo-Study.md` e as imagens `01` a `13`. Não contém CSV complementar, SQL, OpenAPI ou outros artefatos de engenharia.

| Wireframe | Avaliação |
|---|---|
| 01 Dashboard | Primeiro conceito escuro e denso. O documento reconhece a necessidade de simplificar. |
| 02 Criar curso | Boa pergunta central e entrada conversacional. Painéis adicionais deveriam iniciar recolhidos. |
| 03 Planejamento | Boa divisão entre progresso, conversa e contexto. Cuidado com informação duplicada. |
| 04 Curadoria | Boa comparação entre original e texto extraído. A curadoria precisa de estados claros. |
| 05 Gaps | Matriz útil, mas métricas devem mostrar método, amostra e evidência. |
| 06 Variante | Evolução visual, ainda com bastante informação simultânea. |
| 07 Variante | Melhor hierarquia de referências, mas precisa de estados de seleção e aprovação. |
| 08 Ementa FDE | Estrutura rica e alinhada a competências. Números e referências são ilustrativos. |
| 09 Ementa anterior | Tela histórica, não deve ser tratada como especificação atual. |
| 10 Capítulo conceito | Tema de exemplo diferente do FDE. Precisa separar conceito visual de dados do curso. |
| 11 Studio conteúdo | Editor é o centro correto. O estado de revisão/publicação precisa ser mais explícito. |
| 12 Studio prática | Mostra execução e testes de código, fora do MVP técnico descrito. |
| 13 Projeto GitHub | Mostra integração e repositório, também adiados na especificação. |

## 3. Contradições e lacunas cruzadas

| ID | Conflito ou lacuna | Consequência | Correção |
|---|---|---|---|
| C01 | Wireframe 12 executa código, MVP exclui sandbox | Promessa falsa de capacidade | Remover execução e mostrar atividade por rubrica. |
| C02 | Wireframe 13 apresenta GitHub, integração é posterior | UX e escopo divergentes | Marcar como futuro, sem botão operacional. |
| C03 | Master prevê Neo Lab amplo, spec prevê exercício simples | Responsabilidade indefinida | Neo Lab é capacidade de prática, não módulo autônomo inicial. |
| C04 | Neo Academy inclui tutor e progresso, foco principal ainda não validado | Aumenta escopo | Pré-visualização privada apenas. |
| C05 | Dez etapas no master e estados reorganizados na spec | Possíveis transições divergentes | Definir máquina de estados canônica. |
| C06 | Créditos ilustrativos, sem tarifa validada | Risco de prejuízo | Medir p50/p95 e fixar tabela versionada. |
| C07 | Dashboard escuro e telas claras | Inconsistência visual | Design system único, escolher tema base. |
| C08 | P0 abrange nove épicos funcionais e piloto | MVP grande | Entregar uma fatia vertical com um curso pequeno. |
| C09 | Documento cita CSV complementar, ZIP não o contém | Artefato ausente | Gerar CSV apenas quando backlog for aprovado. |
| C10 | APIs resumidas, sem OpenAPI | Contratos ambíguos | Gerar OpenAPI e validar em CI. |

## 4. Avaliação da visão de produto

A proposta de valor deve ser mais específica do que "criar cursos com IA". Esse benefício já é oferecido por concorrentes.

A oportunidade mais interessante é o encadeamento entre evidência, competências, currículo, conteúdo e avaliação. Para isso ser diferenciador, cada tópico precisa mostrar:
- Por que foi incluído.
- Qual competência pretende desenvolver.
- Qual fonte sustenta a decisão.
- Que atividade permite praticar.
- Qual evidência permite avaliar a competência.

A plataforma precisa escolher um primeiro comprador. Recomendação: instrutores, consultores e pequenas equipes de treinamento técnico. O ciclo de venda de empresas maiores pode ser longo, enquanto o autodidata individual pode não criar cursos com frequência suficiente para sustentar créditos recorrentes.

### 4.1 Módulos visíveis e componentes internos

| Elemento | Natureza | Responsabilidade revisada | MVP |
|---|---|---|---|
| Neo Research | Produto visível | Fontes, pesquisa limitada, curadoria e evidências | Sim, recorte pequeno |
| Neo Architect | Produto visível | Perfil, objetivos, competências e ementa | Sim |
| Neo Studio | Produto visível | Editor, geração, revisão e versões | Sim |
| Neo Lab | Produto visível futuro | Exercícios, laboratório e avaliação prática | Apenas atividade simples dentro do Studio |
| Neo Academy | Produto visível futuro | Estudo, progresso, tutoria e distribuição | Pré-visualização privada, sem marketplace |
| Neo Orchestrator | Componente interno | Workflow, estados, tarefas e aprovações | Sim |
| Neo Knowledge Base | Componente interno | Fontes, chunks, embeddings e recuperação | Sim |
| Neo Quality | Componente interno | Validadores e bloqueadores de publicação | Sim |
| Neo Billing | Componente interno | Cotação, reserva, ledger e custo | Simulado e mínimo |

A navegação não deve expor todos os componentes internos como se fossem áreas de produto. Research, Architect e Studio podem ser etapas de uma mesma jornada. Lab e Academy só devem ganhar áreas próprias quando houver tarefas recorrentes que justifiquem essa separação.

## 5. Concorrência e substitutos

| Produto | Sobreposição publicada | Implicação |
|---|---|---|
| Coursebox | Geração de curso a partir de documentos, quizzes, tutor, vídeo, LMS, SCORM | Concorrente direto na criação assistida. |
| Mindsmith | Autoria de aulas, IA, cenários, narração, SCORM, analytics e créditos | Concorrente direto em autoria e consumo de IA. |
| Gemini Notebook (anteriormente NotebookLM) | Perguntas sobre fontes, citações, guias de estudo, resumos e mapas | Substituto para pesquisa e estudo baseado em fontes. |
| Teachable | Cursos, criação com IA, pagamentos e comércio | Concorrente indireto na distribuição e venda. |
| Thinkific | LMS, quizzes, tarefas, certificados e comércio | Concorrente indireto na entrega educacional. |
| Kajabi | Produtos digitais, cursos e operação comercial | Concorrente indireto para criadores. |

Fontes:
- [Coursebox](https://www.coursebox.ai/pricing)
- [Mindsmith](https://www.mindsmith.ai/pricing)
- [Gemini Notebook](https://support.google.com/gemininotebook/answer/16164461)
- [Teachable](https://www.teachable.com/pricing)
- [Thinkific](https://www.thinkific.com/pricing/)
- [Kajabi](https://help.kajabi.com/en/articles/18440112-kajabi-plans-and-pricing)

Preços consultados: Mindsmith Professional US$ 39 por autor/mês na cobrança anual; Teachable Starter US$ 39/mês na cobrança mensal; Thinkific Start US$ 109/mês na cobrança mensal. Planos e moedas podem mudar. A página atual do Coursebox apresenta limites e recursos, mas os valores variam conforme a modalidade exibida. Não se deve construir o valuation usando preços concorrentes como se fossem demanda comprovada.

## 6. Avaliação da stack

| Tecnologia | Diagnóstico | Recomendação |
|---|---|---|
| Next.js | Adequado para interface e SSR | Manter. |
| TypeScript | Reduz erros de contrato no frontend | Manter. |
| Tailwind CSS | Adequado ao design system | Manter. |
| shadcn/ui | Boa base de componentes, exige consistência de design | Manter com tokens e revisão de acessibilidade. |
| Python | Adequado ao ecossistema de IA e documentos | Manter. |
| FastAPI | Adequado a API tipada | Manter. |
| LangGraph | Forte para grafos, checkpoint e interrupção | Adiar até complexidade comprovada. |
| PostgreSQL | Fonte de verdade adequada | Manter. |
| pgvector | Evita banco vetorial separado | Manter se busca semântica melhorar resultados medidos. |
| Supabase | Auth, Postgres, storage e PGMQ reduzem operação | Manter como candidato. |
| Redis | Útil para cache e fila, não necessário se PGMQ atender | Adiar. |
| Celery | Robusto, mas adiciona broker, worker e operação | Adiar; testar PGMQ. |
| Vercel | Boa experiência para Next.js | Opcional no piloto. |
| Railway | Hosting simples de API e worker | Candidato para MVP. |
| Langfuse | Traces e avaliação | Usar plano gratuito ou OTel inicialmente. |
| E2B | Sandbox isolado para código não confiável | Fora do MVP. |
| GitHub Actions | CI/CD | Manter. |

### Custos oficiais consultados em 08/12/2026

- Vercel Pro: US$ 20/mês, inclui US$ 20 de crédito de uso e uma vaga de deploy.
- Supabase Pro: a partir de US$ 25/mês.
- Railway Pro: mínimo de US$ 20/mês em uso.
- Langfuse Core: US$ 29/mês, 100 mil unidades incluídas.
- E2B Pro: US$ 150/mês, além de consumo.

Links:
- https://vercel.com/pricing
- https://supabase.com/pricing
- https://railway.com/pricing
- https://langfuse.com/pricing
- https://e2b.dev/pricing

Esses valores são bases de plano, não orçamento completo. Uso, assentos, armazenamento, tráfego, impostos e recursos adicionais podem aumentar a conta.

## 7. Modelo de dados: revisão necessária

O desenho atual é bom como mapa, mas exige os seguintes ajustes:

1. Renomear a tabela `references` para `course_sources` ou `sources`, evitando nome confuso com a palavra SQL `REFERENCES`.
2. Criar chaves únicas compostas que permitam FKs garantir que capítulo, competência, curso e organização pertençam à mesma versão e tenant.
3. Criar entidades de conversa, mensagens, anexos e turnos. O documento exige continuidade de chat, mas não modela isso com clareza.
4. Criar `publication_items` para fixar capítulos e versões publicadas, em vez de depender apenas de JSON manifest.
5. Substituir `submissions` com dois FKs opcionais por uma estrutura de atividade/submissão que permita integridade referencial.
6. Criar `audit_events`, consentimentos/registros de finalidade, políticas de retenção e solicitações de exclusão.
7. Criar versão de ferramenta, provedor, prompt, modelo, parâmetros e schema de saída em cada execução.
8. Definir constraints de organização em todas as tabelas privadas, inclusive chunks, tarefas, eventos e arquivos.
9. Tratar saldo de carteira como projeção reconciliável do ledger, nunca como única fonte de verdade.
10. Definir ciclo de vida e validade de cotação, reserva, estorno, expiração e pagamento.

## 8. APIs: o que falta

As rotas propostas cobrem o fluxo principal, mas ainda não constituem contrato completo. Faltam:
- Schemas de request/response.
- Erros padronizados e códigos.
- Paginação e filtros por endpoint.
- Regras de idempotência e escopo de chaves.
- Autorização por recurso e tenant.
- Limites e rate limiting.
- Versionamento de eventos SSE e reconexão.
- APIs de conversas e anexos.
- APIs de publicação e versões imutáveis.
- Administração, exportação e exclusão de dados.
- Webhooks de pagamento e assinatura.
- Contratos de integração e política de compatibilidade.

## 9. Arquitetura multiagente

A hierarquia lógica é adequada, mas agente não deve ser sinônimo de serviço, processo ou microserviço.

| Capacidade | Implementação inicial |
|---|---|
| Orchestrator | Serviço determinístico de workflow. |
| Interview | Uma chamada estruturada com schema de perfil. |
| Research | Ferramenta de pesquisa e extração, com agente apenas para síntese. |
| Gap Analysis | Comparação por regras e síntese LLM com evidências. |
| Architect | Geração estruturada de currículo. |
| Content | Geração de capítulo com RAG e citações resolvidas no servidor. |
| Practice | Geração de exercício e rubrica. |
| Quality | Validadores determinísticos mais revisão LLM limitada. |
| Tutor | Posterior, recuperação de conteúdo publicado. |
| Multimedia | Posterior. |

O agente não deve ter acesso SQL irrestrito, credenciais de cobrança ou poder de publicar. Ferramentas devem receber identidade e tenant resolvidos pelo servidor.

## 10. Pedagogia e avaliação

A regra 25/75 não é universal. A própria documentação a apresenta como referência configurável. Para cursos técnicos, 25% teoria, 35% exercícios/laboratórios e 40% projetos é uma hipótese de design, não um resultado científico geral.

A evidência favorece aprendizagem ativa, prática de recuperação e espaçamento, mas os efeitos dependem de área, nível, objetivo, feedback e avaliação:
- Freeman et al. analisaram 225 estudos em STEM e encontraram vantagem média de aprendizagem ativa sobre aula expositiva.
- Dunlosky et al. classificaram prática de testes e prática distribuída entre técnicas de maior utilidade.
- Meta-análise de 2026 em salas reais encontrou efeitos médios positivos para prática de recuperação, espaçamento e interleaving, com moderadores.

O Neo Study deve medir:
- Pré-teste e pós-teste alinhados a objetivos.
- Desempenho em tarefa autêntica.
- Retenção posterior.
- Transferência para problema novo.
- Qualidade do feedback.
- Evidências por competência.

Fontes:
- https://pubmed.ncbi.nlm.nih.gov/24821756/
- https://www.psychologicalscience.org/journals/pspi/1529100612453266/
- https://doi.org/10.1007/s10648-026-10225-5
- https://bera-journals.onlinelibrary.wiley.com/doi/10.1002/rev3.3292

## 11. Parecer quantitativo

As notas refletem a maturidade do planejamento, não a qualidade de código inexistente.

| Dimensão | Nota |
|---|---:|
| Arquitetura de software | 6,5 |
| Arquitetura multiagente | 7,0 |
| Escalabilidade | 6,0 |
| Segurança | 5,5 |
| Manutenibilidade | 6,5 |
| Viabilidade técnica | 8,5 |
| Viabilidade comercial | 4,5 |
| Experiência do usuário | 7,0 |
| Qualidade pedagógica | 6,5 |
| Controle de custos | 7,0 |
| Monetização | 5,0 |
| Diferenciação competitiva | 5,0 |
| Maturidade do planejamento | 6,5 |
| Viabilidade do MVP reduzido | 7,5 |

### 11.1 O que elevaria cada dimensão

| Dimensão | Mudança necessária para atingir maturidade satisfatória |
|---|---|
| Arquitetura de software | Executar prova de conceito, fixar fronteiras, OpenAPI e migrações testadas. |
| Arquitetura multiagente | Medir quando um agente adicional supera uma função ou chamada estruturada. |
| Escalabilidade | Benchmark de documentos, tarefas simultâneas, fila, DB e RAG. |
| Segurança | Threat model, RLS automatizada, testes adversariais, pentest e runbooks. |
| Manutenibilidade | Reduzir frameworks, impor dependências unidirecionais e contratos gerados. |
| Viabilidade técnica | Validar extração, citações, fila, recuperação e modelos com corpus real. |
| Viabilidade comercial | Entrevistas, piloto pago, retenção e comparação com ferramentas substitutas. |
| Experiência do usuário | Protótipo testado, reduzir densidade e alinhar estados reais aos wireframes. |
| Qualidade pedagógica | Rubricas calibradas, pré/pós-teste, retenção e tarefa de transferência. |
| Controle de custos | Instrumentar p50/p95, cotação, teto, retries e consumo gratuito. |
| Monetização | Testar preço, valor do crédito, margem e política de falhas. |
| Diferenciação | Validar que rastreabilidade e competência são valorizadas e difíceis de substituir. |
| Maturidade do planejamento | Aprovar ADRs, OpenAPI, modelo físico, backlog vertical e critérios de saída. |
| Viabilidade do MVP | Completar fluxo vertical com usuários reais e sem intervenção no banco. |

## 12. Conclusão

O plano contém boas decisões de engenharia, mas precisa deixar de tratar cada módulo como uma entrega paralela. O primeiro marco deve ser uma experiência vertical real, validada com clientes e revisores. A arquitetura deve crescer conforme custo, falhas, volume e complexidade observados.
