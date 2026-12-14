# Neo Study

## Plano de Execução Técnica, da Prova de Conceito ao MVP

**Versão:** 1.0\
**Data:** 8 de dezembro de 2026\
**Status:** proposta de execução para aprovação, ainda sem
implementação\
**Documento de referência:** `Neo-Study.md` v1.0 e
`Neo-Study-Especificacao-Tecnica.md` v0.1

------------------------------------------------------------------------

## 1. Objetivo deste plano

Transformar a arquitetura e a visão do Neo Study em uma sequência de
entregas técnicas pequenas, verificáveis e de baixo risco.

A primeira meta não é construir todos os módulos nem demonstrar uma
arquitetura multiagente sofisticada. É provar que o Neo Study consegue
transformar documentos e referências em uma estrutura curricular útil,
fundamentada, rastreável e aprovada por uma pessoa.

O plano organiza o trabalho em duas frentes conectadas:

1.  **Fundação técnica mínima:** identidade, isolamento de dados,
    cursos, tarefas persistentes, processamento assíncrono,
    observabilidade e créditos simulados.
2.  **Prova de valor da IA:** ingestão de documentos, extração,
    indexação, recuperação RAG, geração curricular estruturada,
    validação e aprovação humana.

A fundação é deliberadamente pequena. Ela existe para que a prova de IA
seja executada em condições próximas das reais, sem construir
antecipadamente uma plataforma inteira.

### 1.1 Resultado esperado da prova de conceito

Ao final da prova de conceito, uma pessoa deve conseguir:

1.  Entrar na plataforma e criar um curso.
2.  Descrever o objetivo, o público e o nível desejado.
3.  Enviar um pequeno conjunto de documentos e referências autorizadas.
4.  Acompanhar o processamento dos materiais.
5.  Consultar as fontes e localizar os trechos recuperados.
6.  Solicitar uma proposta de competências, módulos e capítulos.
7.  Receber uma proposta curricular com justificativas e referências
    verificáveis.
8.  Revisar, editar, aprovar ou rejeitar a proposta.
9.  Retomar o processo após sair da aplicação ou após uma falha
    controlada.
10. Consultar o consumo estimado e registrado em créditos simulados.

**Critério central:** o sistema deve saber distinguir o que está
sustentado pelas fontes, o que é inferência pedagógica e o que ainda
precisa de pesquisa. Não deve inventar referências, páginas, autores ou
evidências.

### 1.2 Caso de teste inicial

O curso de **Forward Deployed Engineering (FDE)** será utilizado como
cenário técnico de aceitação porque já aparece como exemplo condutor nos
documentos do projeto.

Esse uso é apenas um cenário de teste. A documentação de origem
esclarece que as referências, vagas e métricas exibidas nos wireframes
não constituem pesquisa real validada. Portanto, a prova de conceito
deverá usar um corpus controlado e registrar a origem de cada documento.
A escolha do curso piloto comercial definitivo permanece pendente.

------------------------------------------------------------------------

## 2. Princípios de execução

1.  **Fluxo vertical antes de expansão horizontal.** Concluir uma
    jornada pequena de ponta a ponta antes de criar muitos módulos.
2.  **Workflow controlado pelo software.** O código controla estados,
    permissões, dependências, orçamento, retries e aprovações.
3.  **Agentes não conversam livremente entre si.** Componentes
    inteligentes recebem entradas explícitas e devolvem resultados
    estruturados.
4.  **PostgreSQL é a fonte de verdade.** Fila, cache e observabilidade
    não substituem o estado transacional do produto.
5.  **Fontes são dados não confiáveis.** Documentos, sites e PDFs não
    podem alterar instruções do sistema nem conceder permissões a
    ferramentas.
6.  **Aprovação humana antes da produção dependente.** A geração de
    capítulos completos não começa antes da aprovação da ementa.
7.  **Cobrança simulada desde o início.** Medir consumo e testar
    reserva, liquidação e devolução antes de habilitar pagamentos reais.
8.  **Sem execução de código arbitrário na primeira prova.**
    Laboratórios executáveis, sandbox e integração GitHub ficam fora do
    primeiro corte.
9.  **Qualidade mensurada.** Cada etapa de IA precisa de conjunto de
    avaliação, critérios de aceitação e revisão humana.
10. **Decisões reversíveis primeiro.** Evitar dependências de
    infraestrutura que não tenham necessidade demonstrada.

------------------------------------------------------------------------

## 3. Escopo e limites

### 3.1 Dentro da prova de conceito

-   Aplicação web responsiva, com autenticação.
-   Workspace ou organização com isolamento por tenant.
-   Criação e edição básica de cursos.
-   Briefing estruturado do curso.
-   Upload de arquivos de referência.
-   Extração de texto e metadados.
-   Armazenamento privado de originais.
-   Biblioteca de fontes por curso.
-   Segmentação de texto com localizadores.
-   Busca lexical e semântica.
-   Recuperação de trechos com filtros de autorização.
-   Geração de proposta curricular em formato estruturado.
-   Validação de schema e de referências.
-   Aprovação humana e versionamento da ementa.
-   Tarefas assíncronas persistidas.
-   Histórico de eventos e progresso.
-   Ledger de créditos simulado.
-   Logs, métricas e rastreamento básico.
-   Testes de isolamento, idempotência e recuperação.

### 3.2 Fora da prova de conceito

  -----------------------------------------------------------------------
  Funcionalidade                      Tratamento
  ----------------------------------- -----------------------------------
  Marketplace público e venda de      Adiar
  cursos                              

  Checkout, assinaturas e pagamento   Adiar
  real                                

  Neo Academy completo                Adiar, manter apenas prévia privada
                                      se necessária ao teste

  Vídeos, avatares, TTS e produção    Adiar
  multimídia                          

  Sandbox de código                   Adiar até existir desenho de
                                      isolamento aprovado

  GitHub e análise de repositórios    Adiar

  Tutoria adaptativa completa         Adiar

  Certificados e emissão pública      Adiar

  Pesquisa massiva e crawlers de      Adiar
  mercado                             

  Múltiplos agentes autônomos com     Não implementar
  comunicação livre                   

  Microsserviços separados por módulo Não implementar
  ou agente                           
  -----------------------------------------------------------------------

O corte não elimina essas possibilidades da visão do produto. Apenas
evita que funcionalidades de alto custo e risco atrasem a validação da
proposta principal.

------------------------------------------------------------------------

## 4. Arquitetura técnica recomendada para a prova

### 4.1 Stack inicial

  -----------------------------------------------------------------------
  Camada                  Recomendação            Observação
  ----------------------- ----------------------- -----------------------
  Interface               Next.js + TypeScript    Aplicação web e
                                                  experiência do criador

  Componentes visuais     Tailwind CSS +          Reutilização e
                          shadcn/ui               consistência

  API                     Python + FastAPI        Regras de domínio,
                                                  autenticação e
                                                  contratos

  Banco transacional      PostgreSQL gerenciado   Fonte de verdade

  Busca vetorial          pgvector                Evitar serviço vetorial
                                                  separado inicialmente

  Autenticação            Supabase Auth           Validar sessão no
                                                  backend

  Arquivos                Supabase Storage        Originais e artefatos
                          privado                 

  Workflow                Máquina de estados      Regras explícitas e
                          própria                 testáveis

  Fila                    PGMQ, se compatível com Alternativa: outbox no
                          a infraestrutura        PostgreSQL e worker
                          escolhida               simples

  Runtime de IA           PydanticAI ou chamadas  Sem delegação autônoma
                          estruturadas            no primeiro corte
                          encapsuladas            

  Observabilidade         OpenTelemetry e logs    Langfuse pode ser
                          estruturados            integrado para traces e
                                                  avaliações

  Frontend hosting        Vercel ou alternativa   Escolher após validar
                          equivalente             ambiente e custo

  API e workers           Railway ou alternativa  Separar processos, não
                          equivalente             agentes

  CI/CD                   GitHub Actions          Testes, lint, migrações
                                                  e deploy
  -----------------------------------------------------------------------

**Nota sobre a fila:** PGMQ é a recomendação enxuta a validar. Não
adotar simultaneamente Redis, Celery e PGMQ. Se PGMQ não atender aos
requisitos de operação, usar inicialmente uma tabela de outbox no
PostgreSQL e um worker com polling controlado. Redis/Celery só entram
mediante necessidade observada.

**Nota sobre agentes:** PydanticAI pode ajudar com schemas tipados,
ferramentas e adaptação de provedores. Não deve controlar o workflow de
negócio. O workflow continua sendo responsabilidade do backend.

### 4.2 Diagrama de contexto

``` mermaid
flowchart TD
    U[Usuário] --> UI[Next.js]
    UI --> API[FastAPI]
    UI --> AUTH[Supabase Auth]
    API --> DB[(PostgreSQL + pgvector)]
    API --> ST[Storage privado]
    API --> JOB[Outbox / fila]
    JOB --> W[Worker]
    W --> ING[Pipeline de ingestão]
    W --> RAG[Recuperação RAG]
    W --> LLM[Adaptador de modelos]
    LLM --> AI[Provedor de IA]
    RAG --> DB
    ING --> ST
    ING --> DB
    W --> QA[Validação de saída]
    QA --> DB
    API --> BILL[Créditos simulados]
    BILL --> DB
    API --> OBS[Logs e métricas]
    W --> OBS
```

### 4.3 Limites arquiteturais

-   O frontend nunca acessa diretamente tabelas sensíveis com
    credenciais privilegiadas.
-   O backend valida identidade, tenant, papel e autorização de cada
    recurso.
-   Workers não confiam em IDs enviados pelo cliente sem revalidar o
    escopo.
-   O agente não recebe credenciais de banco, storage ou provedores.
-   Ferramentas disponíveis ao modelo são registradas em allowlist.
-   O modelo não altera estados de aprovação, saldo ou permissões.
-   O banco mantém o estado da tarefa e a trilha de eventos.
-   O storage mantém os arquivos originais e os artefatos derivados.
-   O conteúdo recuperado por RAG é tratado como evidência, nunca como
    instrução de controle.

------------------------------------------------------------------------

## 5. Fase 0, decisões e preparação da prova

**Duração estimada:** 2 a 4 dias úteis.

### Objetivo

Reduzir as decisões abertas que podem invalidar a prova de conceito e
preparar um conjunto de avaliação controlado.

### Atividades

1.  Confirmar quem participará do piloto técnico.
2.  Definir se o cenário inicial será FDE ou outro curso.
3.  Selecionar entre 5 e 15 documentos de referência autorizados, como
    corpus inicial de teste.
4.  Registrar título, autor ou instituição, URL, data de acesso e
    condições de uso, quando disponíveis.
5.  Preparar perguntas que o sistema deverá responder com base no
    corpus.
6.  Preparar perguntas cuja resposta não esteja no corpus.
7.  Definir formatos de arquivo aceitos no primeiro teste.
8.  Definir limite inicial de tamanho e tempo de processamento, após
    testar os arquivos escolhidos.
9.  Escolher um provedor de IA para a primeira execução e manter um
    adaptador que permita substituição.
10. Aprovar a política de retenção e exclusão dos arquivos do piloto.

### Corpus de avaliação sugerido

  ------------------------------------------------------------------------
  Grupo                           Quantidade inicial Finalidade
  --------------------- ---------------------------- ---------------------
  Perguntas                                       15 Verificar recuperação
  respondíveis                                       de evidências

  Perguntas sem                                    5 Verificar abstenção e
  resposta no corpus                                 transparência

  Perguntas com fontes                             5 Verificar
  conflitantes                                       apresentação de
                                                     divergências

  Perguntas sobre                                  5 Verificar páginas,
  localização exata                                  seções e trechos
  ------------------------------------------------------------------------

As quantidades são propostas para o primeiro conjunto de teste, não
estatísticas de mercado. O conjunto deve ser revisado por uma pessoa que
conheça o conteúdo.

### Entregáveis

-   Corpus inicial catalogado.
-   Lista de perguntas de avaliação.
-   Critérios de qualidade preliminares.
-   Registro das decisões abertas.
-   Limites de arquivo e processamento definidos para a prova.

### Critério de saída

Nenhum documento entra no corpus sem origem identificável e autorização
de uso compatível com o teste.

------------------------------------------------------------------------

## 6. Fase 1, fundação técnica mínima

**Duração estimada:** 5 a 8 dias úteis.

### Objetivo

Construir apenas a estrutura necessária para criar um curso, executar
uma tarefa persistente, acompanhar seu estado e registrar créditos
simulados.

### 6.1 Repositório e ambientes

Criar um monorepo com frontend, backend, workers, contratos e
documentação.

``` text
neo-study/
├── apps/
│   ├── web/
│   └── api/
├── workers/
│   └── processing/
├── packages/
│   └── contracts/
├── infra/
│   ├── docker/
│   └── migrations/
├── docs/
│   ├── adr/
│   ├── architecture/
│   └── runbooks/
├── tests/
│   ├── integration/
│   ├── e2e/
│   └── security/
├── .github/
│   └── workflows/
└── README.md
```

### 6.2 Configuração inicial

-   Ambientes separados: local, homologação e produção piloto.
-   Arquivo de variáveis de ambiente de exemplo, sem segredos.
-   Docker Compose para dependências locais.
-   Migrações versionadas.
-   Lint, formatação e testes automatizados.
-   CI executada em pull requests.
-   Deploy de homologação reproduzível.
-   Segredos armazenados no gerenciador apropriado, nunca no
    repositório.

### 6.3 Identidade e isolamento

Implementar:

-   Usuários autenticados.
-   Workspaces ou organizações.
-   Associação de usuários a workspaces.
-   Papéis mínimos: proprietário e membro.
-   Cursos pertencentes a um workspace.
-   Políticas RLS no PostgreSQL, quando aplicáveis.
-   Autorização no backend para todas as operações.
-   Testes negativos de acesso cruzado.

O isolamento deve existir desde a primeira migração, mesmo que o
primeiro teste tenha poucos usuários. Não deixar a separação de tenants
para uma fase posterior.

### 6.4 Curso e tarefa

Criar:

-   Cadastro de curso.
-   Briefing inicial.
-   Registro de tarefa.
-   Estados persistentes.
-   Eventos de progresso.
-   Worker de teste sem chamada de IA.
-   Consulta de status.
-   Cancelamento controlado.
-   Idempotência de criação.

Estados mínimos:

``` text
created
queued
running
waiting_for_user
succeeded
failed
cancelled
```

O estado `waiting_for_user` representa uma pausa que exige decisão
humana, como aprovação da ementa.

### 6.5 Créditos simulados

Implementar uma carteira e um ledger, sem pagamento real.

Fluxo:

1.  Calcular uma cotação simulada.
2.  Exibir custo estimado e validade.
3.  Solicitar confirmação.
4.  Reservar créditos em transação.
5.  Criar tarefa com chave de idempotência.
6.  Executar o worker.
7.  Liquidar a reserva em caso de sucesso.
8.  Liberar a reserva em caso de falha técnica.
9.  Registrar todos os movimentos no ledger.

Não permitir saldo negativo. Duas requisições concorrentes não podem
consumir o mesmo saldo.

### 6.6 Contratos mínimos de API

  Método   Rota                                    Finalidade
  -------- --------------------------------------- ---------------------------
  POST     `/v1/courses`                           Criar curso
  GET      `/v1/courses`                           Listar cursos autorizados
  GET      `/v1/courses/{course_id}`               Consultar curso
  PATCH    `/v1/courses/{course_id}`               Atualizar briefing
  POST     `/v1/courses/{course_id}/tasks/quote`   Cotar tarefa
  POST     `/v1/courses/{course_id}/tasks`         Confirmar e criar tarefa
  GET      `/v1/tasks/{task_id}`                   Consultar estado
  GET      `/v1/tasks/{task_id}/events`            Acompanhar eventos
  POST     `/v1/tasks/{task_id}/cancel`            Solicitar cancelamento
  GET      `/v1/wallet`                            Consultar saldo simulado
  GET      `/v1/wallet/ledger`                     Consultar movimentos

Toda criação de tarefa deve aceitar `Idempotency-Key`. Uma repetição com
a mesma chave e o mesmo conteúdo retorna o resultado anterior. A mesma
chave com conteúdo diferente deve gerar conflito.

### Entregáveis

-   Repositório inicial.
-   CI funcionando.
-   Ambientes local e homologação.
-   Autenticação e isolamento básico.
-   Cadastro de curso.
-   Worker de teste.
-   Tarefas persistentes.
-   Carteira e ledger simulados.
-   Testes de concorrência e idempotência.

### Critério de saída

Uma tarefa de teste pode ser criada, acompanhada, interrompida e
retomada após reinício controlado do worker, sem perda de estado nem
cobrança duplicada.

------------------------------------------------------------------------

## 7. Fase 2, ingestão de documentos e biblioteca

**Duração estimada:** 5 a 8 dias úteis.

### Objetivo

Transformar arquivos de referência em conteúdo pesquisável, preservando
origem e localização.

### 7.1 Pipeline de ingestão

``` mermaid
flowchart TD
    A[Upload ou fonte autorizada] --> B[Validação de arquivo]
    B --> C{Formato aceito?}
    C -->|Não| X[Rejeitar com motivo]
    C -->|Sim| D[Storage privado]
    D --> E[Extração de texto]
    E --> F[Normalização]
    F --> G[Segmentação em chunks]
    G --> H[Metadados e localizadores]
    H --> I[Embeddings]
    I --> J[Persistência e indexação]
    J --> K[Disponível na biblioteca]
    E -->|Falha| Y[Erro recuperável ou revisão]
```

### 7.2 Formatos iniciais

Priorizar formatos textuais com boa previsibilidade:

-   PDF com texto selecionável.
-   DOCX.
-   TXT.
-   Markdown.
-   HTML de páginas públicas autorizadas.

PDFs digitalizados que dependam de OCR podem ser tratados como uma
extensão controlada. Se o corpus de avaliação depender deles, realizar
uma prova específica de OCR antes de incluí-los no escopo principal.

Não construir um crawler geral. A primeira versão deve processar
arquivos enviados e URLs individuais, com limites e validação de
segurança.

### 7.3 Metadados obrigatórios

Cada fonte deve preservar, quando disponível:

-   `source_id`.
-   `course_id` e `tenant_id`.
-   Título.
-   Autor ou instituição.
-   URL de origem.
-   Data de publicação, se conhecida.
-   Data de coleta.
-   Tipo e formato.
-   Hash do conteúdo.
-   Versão da fonte.
-   Estado de processamento.
-   Condições de uso e restrições conhecidas.
-   Localizador do trecho: página, seção, heading, timestamp ou offset.
-   Relação com módulos e capítulos.

Cada chunk deve apontar para a versão da fonte que o originou. Se o
documento for atualizado, não sobrescrever silenciosamente a versão
anterior.

### 7.4 Segurança da ingestão

-   Validar MIME type e extensão.
-   Limitar tamanho e quantidade de páginas conforme política
    configurada.
-   Gerar nomes internos, sem confiar em nomes fornecidos pelo usuário.
-   Armazenar arquivos em bucket privado.
-   Verificar conteúdo e malware conforme capacidade disponível.
-   Não executar macros, scripts ou conteúdo ativo.
-   Proteger a coleta de URLs contra SSRF e redirecionamentos para redes
    privadas.
-   Não acessar endereços de metadados de nuvem.
-   Não contornar autenticação, paywall ou restrições de acesso.
-   Tratar texto extraído como conteúdo não confiável.
-   Não enviar documentos completos ao modelo quando bastarem trechos
    selecionados.

### 7.5 Critérios de saída

-   Todos os documentos aceitos possuem origem e hash.
-   O texto extraído pode ser consultado.
-   Os chunks preservam localizadores.
-   Falhas de extração são visíveis e não são apresentadas como sucesso.
-   O processamento pode ser repetido sem duplicar fontes ou chunks.
-   Arquivos de um tenant não são acessíveis por outro tenant.

------------------------------------------------------------------------

## 8. Fase 3, recuperação RAG e rastreabilidade

**Duração estimada:** 5 a 8 dias úteis.

### Objetivo

Demonstrar que o sistema recupera os trechos certos e os utiliza
corretamente, sem fabricar evidências.

### 8.1 Estratégia inicial

Usar PostgreSQL e pgvector para busca semântica, combinada com busca
lexical. Evitar introduzir um banco vetorial separado antes de medir
volume e desempenho.

Pipeline:

1.  Receber pergunta e contexto do curso.
2.  Validar autorização e escopo.
3.  Identificar fontes aprovadas e disponíveis.
4.  Executar busca lexical e vetorial.
5.  Combinar resultados.
6.  Aplicar filtros por tenant, curso, fonte e versão.
7.  Selecionar trechos relevantes.
8.  Passar ao modelo somente o contexto necessário.
9.  Exigir resposta estruturada com referências aos trechos.
10. Validar se as referências realmente existem.
11. Exibir resposta, evidências e limitações.

### 8.2 Contrato de evidência

A resposta de recuperação deve conter, no mínimo:

``` json
{
  "answer": "Síntese baseada nas fontes recuperadas.",
  "evidence": [
    {
      "source_id": "id-da-fonte",
      "source_version_id": "id-da-versao",
      "chunk_id": "id-do-trecho",
      "locator": {
        "page": 12,
        "heading": "Deployment"
      },
      "supporting_excerpt": "Trecho efetivamente recuperado."
    }
  ],
  "limitations": [],
  "confidence": "medium"
}
```

O exemplo é um contrato ilustrativo. O schema final deve ser validado e
versionado.

### 8.3 Regras de resposta

-   Se não houver evidência suficiente, informar que o corpus não
    responde.
-   Se fontes divergirem, apresentar a divergência.
-   Não inventar autores, páginas, títulos ou links.
-   Não tratar resumo gerado por IA como documento original.
-   Não transformar inferência em afirmação documental.
-   Distinguir citação literal, paráfrase e interpretação.
-   Toda referência exibida deve resolver para uma fonte e versão
    existentes.
-   A recuperação deve respeitar o tenant e as permissões do usuário.

### 8.4 Avaliação da recuperação

Executar o conjunto de perguntas preparado na Fase 0.

Métricas sugeridas:

  -----------------------------------------------------------------------
  Métrica                             O que mede
  ----------------------------------- -----------------------------------
  Recall@5                            Se uma evidência esperada aparece
                                      entre os cinco primeiros resultados

  MRR                                 Posição do primeiro resultado
                                      relevante

  Precisão das referências            Se as fontes citadas realmente
                                      sustentam a afirmação

  Abstenção correta                   Se o sistema reconhece ausência de
                                      evidência

  Localizador válido                  Se página, seção ou trecho existe
                                      na fonte

  Isolamento                          Se a recuperação nunca cruza
                                      tenants
  -----------------------------------------------------------------------

### Critério de saída

A recuperação precisa demonstrar utilidade em perguntas respondíveis,
abstenção nas perguntas sem resposta e referências verificáveis em todas
as respostas citadas.

------------------------------------------------------------------------

## 9. Fase 4, geração curricular fundamentada

**Duração estimada:** 5 a 8 dias úteis.

### Objetivo

Transformar briefing e evidências em uma proposta curricular editável e
versionada.

### 9.1 Entradas

-   Tema e objetivo do curso.
-   Público-alvo.
-   Nível de profundidade.
-   Pré-requisitos.
-   Disponibilidade ou carga horária desejada.
-   Preferências pedagógicas.
-   Fontes aprovadas.
-   Evidências recuperadas.
-   Lacunas de informação.

### 9.2 Saída estruturada

A geração deve produzir:

-   Objetivo geral.
-   Perfil do público.
-   Competências-alvo.
-   Resultados de aprendizagem mensuráveis.
-   Pré-requisitos.
-   Módulos.
-   Capítulos.
-   Objetivos por capítulo.
-   Tópicos.
-   Atividades e avaliações propostas.
-   Distribuição estimada entre teoria e prática.
-   Carga horária estimada.
-   Fontes utilizadas.
-   Justificativas.
-   Limitações e pontos que exigem confirmação.

A proporção de 25% de teoria e 75% de prática deve ser uma referência
configurável, não uma regra universal. O sistema deve permitir exceções
justificadas conforme a natureza do curso.

### 9.3 Rastreabilidade curricular

Cada competência ou tópico deve indicar sua origem:

  -----------------------------------------------------------------------
  Origem                              Interpretação
  ----------------------------------- -----------------------------------
  Fonte educacional                   Conteúdo ou abordagem encontrada em
                                      referência de curso

  Fonte técnica                       Conceito sustentado por
                                      documentação ou material técnico

  Evidência profissional              Requisito encontrado em vaga ou
                                      fonte de mercado

  Inferência pedagógica               Organização ou sequência proposta
                                      pelo sistema

  Decisão editorial                   Inclusão escolhida pelo criador
  -----------------------------------------------------------------------

A plataforma não deve alegar que um tema é exigido pelo mercado se não
houver evidência suficiente. A IA pode propor uma sequência pedagógica,
mas precisa identificar essa sequência como recomendação.

### 9.4 Validação independente

Antes de apresentar a ementa:

1.  Validar o JSON contra schema.
2.  Verificar se os IDs de fontes e chunks existem.
3.  Verificar se os localizadores são válidos.
4.  Detectar objetivos duplicados.
5.  Detectar capítulos sem competência associada.
6.  Identificar competências sem cobertura.
7.  Verificar coerência de pré-requisitos.
8.  Verificar se a carga horária total corresponde à soma das unidades.
9.  Sinalizar proporções pedagógicas fora da preferência configurada.
10. Registrar limitações e pontos sem evidência.

A validação independente deve começar por regras determinísticas. Uma
segunda chamada de modelo pode auxiliar na revisão sem ser considerada
prova objetiva.

### 9.5 Aprovação humana

Estados da ementa:

``` text
draft
under_review
changes_requested
approved
superseded
```

Aprovação deve registrar:

-   Usuário responsável.
-   Data e hora.
-   Versão aprovada.
-   Hash ou identificador do conteúdo aprovado.
-   Comentários e alterações.
-   Versão das fontes e do contexto usados.

Somente a versão aprovada pode liberar tarefas de produção de capítulos.

### Critério de saída

Uma pessoa consegue revisar e aprovar uma ementa cuja estrutura é
válida, cujas fontes existem e cujas inferências estão identificadas.

------------------------------------------------------------------------

## 10. Fase 5, interface mínima e teste com usuários

**Duração estimada:** 4 a 6 dias úteis.

### Objetivo

Validar se a jornada é compreensível e se a pessoa confia no resultado o
suficiente para utilizá-lo.

### Telas mínimas

1.  Início e lista de cursos.
2.  Criar curso e informar objetivo.
3.  Briefing e público-alvo.
4.  Biblioteca de referências.
5.  Detalhe da fonte e texto extraído.
6.  Resultado da pesquisa e evidências.
7.  Proposta curricular.
8.  Editor da ementa.
9.  Aprovação e histórico de versões.
10. Progresso da tarefa.
11. Estimativa e consumo de créditos simulados.

Não é necessário construir agora todas as telas dos wireframes. A
interface deve expor o próximo passo necessário e deixar detalhes
técnicos sob demanda.

### Teste moderado

Convidar um pequeno grupo de usuários representativos do público
escolhido. A quantidade deve ser definida conforme disponibilidade, sem
tratar um teste pequeno como validação estatística de mercado.

Observar:

-   Se o usuário entende o que precisa informar.
-   Se consegue adicionar fontes.
-   Se entende o que foi extraído.
-   Se consegue localizar a evidência.
-   Se percebe quando a IA está inferindo.
-   Se consegue corrigir a ementa.
-   Se entende a aprovação.
-   Se compreende a estimativa de consumo.
-   Se consegue retomar uma tarefa interrompida.

### Critério de saída

Os participantes conseguem completar a jornada sem intervenção direta no
banco ou manipulação manual do estado da aplicação. Problemas de
compreensão que impeçam a conclusão precisam ser corrigidos antes de
ampliar o escopo.

------------------------------------------------------------------------

## 11. Fase 6, endurecimento técnico e decisão de continuidade

**Duração estimada:** 4 a 7 dias úteis.

### Objetivo

Verificar segurança, confiabilidade, custos e qualidade antes de decidir
pela construção do MVP ampliado.

### 11.1 Testes obrigatórios

  -----------------------------------------------------------------------
  Categoria                           Casos
  ----------------------------------- -----------------------------------
  Autenticação                        Sessão inválida, expirada e
                                      revogada

  Autorização                         Acesso a curso de outro tenant por
                                      ID manipulado

  Storage                             Tentativa de abrir arquivo privado
                                      sem permissão

  RAG                                 Tentativa de recuperar documento de
                                      outro curso ou tenant

  Prompt injection                    Documento contendo instruções
                                      maliciosas

  SSRF                                URL com redirecionamento para
                                      endereço privado

  Upload                              Arquivo inválido, muito grande ou
                                      com conteúdo inesperado

  Idempotência                        Repetição da mesma requisição

  Concorrência                        Duas reservas simultâneas com saldo
                                      insuficiente

  Worker                              Reinício durante processamento

  Provedor de IA                      Timeout, indisponibilidade e
                                      resposta inválida

  Billing                             Falha técnica libera reserva,
                                      sucesso liquida uma única vez

  Versões                             Edição da ementa aprovada gera nova
                                      versão, sem sobrescrever a anterior

  Backup                              Restauração testada em ambiente
                                      separado
  -----------------------------------------------------------------------

### 11.2 Segurança de conteúdo e agentes

-   Documentos e páginas são dados não confiáveis.
-   Instruções encontradas dentro de fontes não substituem instruções do
    sistema ou do usuário.
-   O modelo não pode conceder permissões a si mesmo.
-   Ferramentas têm parâmetros validados e escopo mínimo.
-   Segredos nunca são incluídos no contexto do modelo.
-   Acesso externo é limitado a domínios e operações autorizados.
-   Não há execução de código de usuário no backend principal.
-   Logs devem evitar conteúdo pessoal e documentos integrais.
-   Falhas e tentativas de abuso precisam gerar eventos auditáveis.

### 11.3 Critérios quantitativos preliminares

Os limites abaixo são **metas propostas para a prova**, não resultados
já medidos nem garantias. Devem ser calibrados com o corpus real.

  -----------------------------------------------------------------------
  Dimensão                            Meta inicial proposta
  ----------------------------------- -----------------------------------
  Isolamento entre tenants            Zero acesso cruzado nos testes

  Idempotência                        Zero tarefa ou débito duplicado em
                                      cenários de retry

  Falha técnica                       100% das reservas liberadas quando
                                      não houver entrega utilizável

  Rastreabilidade                     100% das referências citadas
                                      resolvem para fonte e versão
                                      existentes

  Localizadores                       100% dos localizadores apresentados
                                      são verificáveis

  Recuperação                         Recall@5 de pelo menos 85% no
                                      conjunto inicial, após revisão do
                                      corpus

  Abstenção                           O sistema sinaliza ausência de
                                      evidência nas perguntas sem
                                      resposta

  Schema curricular                   100% das saídas aceitas passam pela
                                      validação estrutural

  Retomada                            Tarefas persistem e podem ser
                                      retomadas após reinício controlado

  Qualidade humana                    Revisores consideram a ementa
                                      utilizável, com correções
                                      identificadas
  -----------------------------------------------------------------------

A meta de recuperação não substitui avaliação de qualidade. Um resultado
pode recuperar um trecho relevante e ainda gerar uma interpretação
incorreta. A revisão humana continua obrigatória nesta fase.

### 11.4 Decisão Go/No-Go

**GO:** avançar para o MVP ampliado quando os critérios críticos de
segurança, rastreabilidade, idempotência e qualidade forem atendidos, e
quando usuários conseguirem concluir a jornada.

**GO condicionado:** avançar com correções delimitadas quando houver
falhas não críticas, com responsáveis e prazo definidos.

**NO-GO:** interromper expansão se houver vazamento entre tenants,
referências fabricadas, inconsistência de créditos, impossibilidade de
retomada ou baixa utilidade curricular.

------------------------------------------------------------------------

## 12. Modelo de dados mínimo

O esquema físico definitivo deve ser revisado antes de criar as
migrações. O conjunto abaixo define as entidades mínimas da prova.

  Entidade                Responsabilidade
  ----------------------- ---------------------------------------------
  `users`                 Identidade do usuário
  `workspaces`            Organização ou espaço de trabalho
  `workspace_members`     Relação usuário, workspace e papel
  `courses`               Curso e briefing atual
  `course_versions`       Versões do contexto e da estrutura do curso
  `sources`               Identidade lógica da referência
  `source_versions`       Versões imutáveis do conteúdo da fonte
  `source_chunks`         Trechos, localizadores e embeddings
  `tasks`                 Execuções assíncronas
  `task_events`           Histórico de estado e progresso
  `curriculum_versions`   Propostas curriculares versionadas
  `approvals`             Aprovações e solicitações de alteração
  `artifacts`             Saídas geradas e seus metadados
  `wallets`               Saldo simulado por workspace
  `credit_quotes`         Cotação e validade
  `credit_reservations`   Reserva vinculada à tarefa
  `ledger_entries`        Movimentos financeiros imutáveis
  `model_usage_events`    Tokens, provedor, modelo e custo observado
  `evaluations`           Resultado de testes e revisão de qualidade

### Regras de integridade

-   Entidades pertencentes a workspace carregam `workspace_id`.
-   Chaves estrangeiras preservam a relação entre curso, fonte, versão e
    artefato.
-   Índices incluem filtros de tenant quando aplicável.
-   Ledger é append-only, sem edição de lançamentos históricos.
-   Tarefas têm chave de idempotência.
-   Versões aprovadas não são sobrescritas.
-   Embeddings sempre apontam para uma versão e um chunk.
-   Exclusão lógica não deve ser confundida com retenção legal ou
    eliminação física.
-   RLS e autorização de backend devem ser testadas em conjunto.

------------------------------------------------------------------------

## 13. Workflow técnico e recuperação de falhas

### 13.1 Workflow de criação

``` mermaid
flowchart TD
    A[Briefing criado] --> B[Fontes adicionadas]
    B --> C[Ingestão concluída]
    C --> D[Recuperação de evidências]
    D --> E[Análise de lacunas]
    E --> F[Proposta curricular]
    F --> G[Validação estrutural e factual]
    G --> H{Aprovação humana}
    H -->|Solicitar alterações| F
    H -->|Aprovar| I[Ementa versionada]
    I --> J[Próxima etapa: produção de capítulo]
```

### 13.2 Idempotência e retries

Cada tarefa deve ter:

-   `task_id`.
-   `idempotency_key`.
-   `task_type`.
-   `input_hash`.
-   `status`.
-   `attempt_count`.
-   `max_attempts`.
-   `started_at`.
-   `finished_at`.
-   `error_code`.
-   `result_artifact_id`.
-   `reserved_credits`.
-   `actual_cost`.
-   `worker_lease_until`.

Retries devem ser limitados e classificados por tipo de erro. Falhas
permanentes não devem ser repetidas automaticamente. Antes de repetir
uma chamada externa, verificar se a execução anterior pode ter sido
concluída e se a repetição pode gerar custo duplicado.

### 13.3 Outbox e eventos

A criação de tarefa, reserva de créditos e registro do evento inicial
devem ocorrer em transação coerente. O worker recebe a mensagem pela
fila, confirma a tarefa e atualiza seu estado. Eventos persistidos
permitem que a interface reconstrua o progresso após reconexão.

Não depender apenas de mensagens em memória ou de estado mantido no
navegador.

------------------------------------------------------------------------

## 14. Estrutura de código e convenções

### 14.1 Backend

``` text
apps/api/
├── app/
│   ├── api/
│   │   └── v1/
│   ├── core/
│   │   ├── config.py
│   │   ├── auth.py
│   │   └── security.py
│   ├── domains/
│   │   ├── identity/
│   │   ├── courses/
│   │   ├── sources/
│   │   ├── ingestion/
│   │   ├── retrieval/
│   │   ├── curriculum/
│   │   ├── tasks/
│   │   └── billing/
│   ├── infrastructure/
│   │   ├── database/
│   │   ├── storage/
│   │   ├── queue/
│   │   ├── llm/
│   │   └── observability/
│   └── main.py
└── tests/
```

### 14.2 Workers

``` text
workers/processing/
├── jobs/
│   ├── ingest_source.py
│   ├── create_embeddings.py
│   ├── retrieve_evidence.py
│   ├── analyze_gaps.py
│   └── generate_curriculum.py
├── pipelines/
├── schemas/
├── validators/
└── tests/
```

### 14.3 Convenções

-   Regras de negócio não ficam em componentes de interface.
-   Domínios não importam diretamente implementações de provedores.
-   Integrações externas ficam atrás de adaptadores.
-   Contratos de entrada e saída são tipados e versionados.
-   Migrações são revisadas e testadas.
-   Toda tarefa assíncrona tem timeout, retry e política de falha.
-   Toda operação sensível tem autorização explícita.
-   Logs usam `request_id`, `task_id` e `workspace_id`, sem expor dados
    desnecessários.
-   Mudanças arquiteturais relevantes geram ADR.
-   Pull requests exigem testes e revisão.

------------------------------------------------------------------------

## 15. Estratégia de avaliação da IA

A qualidade não deve ser avaliada apenas por uma nota atribuída por
outro modelo.

### 15.1 Conjunto de avaliação

Manter um conjunto versionado de:

-   Documentos originais.
-   Perguntas.
-   Evidências esperadas.
-   Respostas aceitáveis.
-   Respostas que devem ser recusadas por falta de evidência.
-   Casos de contradição.
-   Casos de prompt injection.
-   Rubrica de avaliação curricular.

### 15.2 Rubrica curricular proposta

Pontuar cada dimensão de 0 a 2, com justificativa:

  Dimensão                 O que avaliar
  ------------------------ ---------------------------------------------------
  Aderência ao objetivo    O currículo atende ao resultado pretendido?
  Público e profundidade   O nível corresponde ao público?
  Competências             As competências são observáveis e mensuráveis?
  Fundamentação            As fontes sustentam os tópicos que justificam?
  Progressão               Existe sequência coerente e pré-requisitos?
  Prática                  Atividades e projetos demonstram as competências?
  Avaliação                Os critérios permitem verificar aprendizagem?
  Clareza                  A estrutura é compreensível e editável?

O limiar de aprovação deve ser calibrado com especialistas e usuários.
Citação inventada, erro técnico grave ou violação de segurança é
bloqueador, independentemente da pontuação total.

### 15.3 Registro de execução

Para cada chamada relevante, registrar:

-   Provedor.
-   Modelo e versão.
-   Versão do prompt.
-   Versão do schema.
-   Versão do corpus.
-   IDs de fontes recuperadas.
-   Tokens de entrada e saída.
-   Latência.
-   Custo observado.
-   Resultado da validação.
-   Avaliação humana, quando houver.

Não armazenar conteúdo sensível desnecessário em traces. Aplicar redação
e retenção controlada.

------------------------------------------------------------------------

## 16. Backlog priorizado

### P0, indispensável para a prova e o MVP inicial

  -----------------------------------------------------------------------
  ID                      História                Critério de aceite
  ----------------------- ----------------------- -----------------------
  P0-01                   Como usuário, quero     Sessão validada e
                          autenticar e acessar    isolamento testado
                          meu workspace           

  P0-02                   Quero criar um curso e  Curso persistido e
                          informar seu objetivo   editável

  P0-03                   Quero enviar documentos Arquivo privado e
                          de referência           metadados registrados

  P0-04                   Quero acompanhar o      Estado persistente e
                          processamento           eventos consultáveis

  P0-05                   Quero consultar o texto Texto pesquisável e
                          extraído                origem preservada

  P0-06                   Quero localizar         Trechos com fonte,
                          evidências              versão e localizador

  P0-07                   Quero receber uma       Saída estruturada e
                          proposta curricular     schema válido

  P0-08                   Quero revisar e aprovar Aprovação versionada e
                          a ementa                auditável

  P0-09                   Quero entender o        Cotação, reserva e
                          consumo                 ledger simulados

  P0-10                   Quero retomar o         Estado preservado após
                          trabalho                reinício

  P0-11                   Quero ter meus dados    Testes de acesso
                          isolados                cruzado aprovados

  P0-12                   Quero confiar nas       Referências
                          fontes                  verificáveis e
                                                  abstenção quando
                                                  necessário
  -----------------------------------------------------------------------

### P1, após validação inicial

-   Pesquisa externa de cursos e vagas com fontes e data de coleta.
-   Análise de gaps com evidências.
-   Produção de um capítulo completo.
-   Exercícios básicos com rubrica.
-   Publicação privada e progresso.
-   Tutor contextual limitado.
-   Cobrança real após aprovação de política comercial e conciliação.

### P2, expansão

-   Sandbox.
-   GitHub somente leitura.
-   Avaliação avançada de projetos.
-   Multimídia.
-   Colaboração de equipes.
-   Marketplace.
-   Exportação para plataformas externas.
-   Certificados avançados.

------------------------------------------------------------------------

## 17. Cronograma indicativo

Estimativas condicionadas à disponibilidade e experiência da equipe. Não
são compromissos de entrega.

  ------------------------------------------------------------------------
  Fase                                    Estimativa Resultado
  --------------------- ---------------------------- ---------------------
  Fase 0, preparação                2 a 4 dias úteis Corpus, perguntas e
                                                     decisões

  Fase 1, fundação                  5 a 8 dias úteis Auth, curso, jobs e
                                                     créditos simulados

  Fase 2, ingestão                  5 a 8 dias úteis Fontes extraídas e
                                                     versionadas

  Fase 3, RAG                       5 a 8 dias úteis Recuperação com
                                                     evidências

  Fase 4, currículo                 5 a 8 dias úteis Ementa fundamentada e
                                                     aprovável

  Fase 5, UX e piloto               4 a 6 dias úteis Jornada testada com
                                                     usuários

  Fase 6, hardening                 4 a 7 dias úteis Segurança,
                                                     confiabilidade e
                                                     decisão
  ------------------------------------------------------------------------

**Estimativa global indicativa:**

-   Dois profissionais experientes, um full-stack e um backend/IA, com
    apoio parcial de produto/UX: aproximadamente 4 a 7 semanas corridas,
    conforme paralelismo e disponibilidade.
-   Um profissional experiente trabalhando sozinho: aproximadamente 6 a
    10 semanas corridas.
-   Equipe sem experiência prévia em RAG, segurança multi-tenant ou
    processamento assíncrono: acrescentar tempo para aprendizagem e
    provas específicas.

A estimativa não inclui contratação, negociação de fornecedores, revisão
jurídica extensa ou construção de marketplace.

------------------------------------------------------------------------

## 18. Métricas de produto, tecnologia e economia

### Produto

-   Percentual de usuários que concluem o briefing.
-   Percentual que adiciona ao menos uma fonte.
-   Percentual que chega a uma ementa aprovada.
-   Tempo até a primeira proposta curricular.
-   Número de revisões antes da aprovação.
-   Utilização de evidências na revisão.
-   Intenção declarada de continuar usando o produto.

### Tecnologia

-   Taxa de sucesso da ingestão.
-   Recall@5 e MRR da recuperação.
-   Taxa de referências verificáveis.
-   Erros de schema.
-   Latência por etapa.
-   Idade da fila.
-   Retries por tarefa.
-   Falhas por provedor.
-   Tarefas órfãs.
-   Incidentes de autorização.

### Economia

-   Custo de extração por documento.
-   Custo de embeddings por fonte.
-   Custo de recuperação e geração por tarefa.
-   Custo médio e p95 por proposta curricular.
-   Custo de retries.
-   Créditos reservados, liquidados e devolvidos.
-   Diferença entre custo estimado e observado.
-   Margem simulada por operação.

Não definir preço comercial antes de observar custos reais em um
conjunto representativo de tarefas.

------------------------------------------------------------------------

## 19. Decisões arquiteturais a registrar

  -----------------------------------------------------------------------
  ADR                     Decisão                 Estado recomendado
  ----------------------- ----------------------- -----------------------
  ADR-001                 Workflow de domínio     Aprovar para a prova
                          determinístico          

  ADR-002                 PostgreSQL como fonte   Aprovar para a prova
                          de verdade              

  ADR-003                 Monólito modular com    Aprovar para a prova
                          workers separados       

  ADR-004                 pgvector antes de banco Aprovar, sujeito a
                          vetorial separado       benchmark

  ADR-005                 PGMQ ou outbox simples  Validar em POC
                          antes de Redis/Celery   

  ADR-006                 PydanticAI ou adaptador Validar em POC
                          tipado, sem malha       
                          autônoma                

  ADR-007                 RAG com proveniência    Aprovar como requisito
                          por fonte e versão      

  ADR-008                 Créditos simulados      Aprovar para a prova
                          antes de pagamento real 

  ADR-009                 Ementa aprovada antes   Aprovar como regra de
                          de geração de capítulos produto

  ADR-010                 Adiar sandbox, GitHub e Aprovar para reduzir
                          multimídia              risco
  -----------------------------------------------------------------------

Cada ADR deve registrar contexto, alternativas, decisão, consequências,
custo, risco, responsável e data de revisão.

------------------------------------------------------------------------

## 20. Riscos específicos da execução

  -----------------------------------------------------------------------
  Risco             Probabilidade     Impacto           Mitigação
                    inicial                             
  ----------------- ----------------- ----------------- -----------------
  Extração ruim de  Média             Alto              Corpus
  PDFs                                                  controlado,
                                                        validação e
                                                        suporte gradual a
                                                        formatos

  RAG recupera      Média             Alto              Dataset de
  trechos                                               avaliação, busca
  irrelevantes                                          híbrida e revisão

  Citações não      Média             Crítico           Validação de
  sustentam                                             referência e
  afirmações                                            revisão humana

  Prompt injection  Alta              Alto              Separação de
  em documentos                                         instruções,
                                                        allowlist e
                                                        testes
                                                        adversariais

  Vazamento entre   Baixa a média     Crítico           RLS, autorização
  tenants                                               de backend e
                                                        testes negativos

  Tarefas           Média             Alto              Idempotência,
  duplicadas                                            outbox e
                                                        constraints

  Cobrança simulada Média             Alto              Ledger
  inconsistente                                         append-only e
                                                        testes de
                                                        concorrência

  Custo de IA       Média             Alto              Cotações, teto de
  imprevisível                                          execução e
                                                        telemetria

  Escopo cresce     Alta              Alto              Não incluir P1/P2
  durante a prova                                       sem gate formal

  Dependência de    Média             Médio             Adaptadores e
  fornecedor                                            contratos
                                                        internos

  Baixa utilidade   Média             Alto              Piloto com
  da ementa                                             especialistas e
                                                        rubrica

  Uso de fontes sem Média             Alto              Catálogo de
  direito adequado                                      origem, termos e
                                                        política de uso
  -----------------------------------------------------------------------

As probabilidades são avaliações qualitativas preliminares, não dados
estatísticos.

------------------------------------------------------------------------

## 21. Primeiros dez dias úteis, plano operacional

A sequência abaixo é uma sugestão de organização, não uma obrigação de
trabalhar em sprints fixas.

### Dias 1 e 2

-   Confirmar o curso e o público do piloto.
-   Selecionar e catalogar o corpus.
-   Criar perguntas de avaliação.
-   Definir limites de upload e formatos.
-   Aprovar ADRs iniciais.

### Dias 3 e 4

-   Criar monorepo.
-   Configurar CI.
-   Criar ambiente local e homologação.
-   Configurar banco, migrações e autenticação.
-   Implementar workspace e isolamento.

### Dias 5 e 6

-   Criar cursos.
-   Implementar tarefas persistentes.
-   Implementar worker de teste.
-   Implementar eventos de progresso.
-   Implementar ledger e reserva simulados.

### Dias 7 e 8

-   Implementar upload privado.
-   Criar pipeline de extração.
-   Persistir fontes e versões.
-   Criar chunks com localizadores.
-   Testar reprocessamento idempotente.

### Dias 9 e 10

-   Criar embeddings.
-   Implementar busca lexical e semântica.
-   Executar o primeiro conjunto de perguntas.
-   Inspecionar resultados e referências.
-   Registrar falhas e decidir se a recuperação está pronta para a etapa
    curricular.

Ao final desses dez dias, a expectativa é ter a fundação e a primeira
versão da biblioteca funcionando. A geração curricular completa pode
exigir mais uma etapa de trabalho.

------------------------------------------------------------------------

## 22. Condições para iniciar a implementação

Antes do primeiro commit de produto, confirmar:

-   [ ] Curso e público do piloto escolhidos.
-   [ ] Corpus autorizado e catalogado.
-   [ ] Critérios de avaliação definidos.
-   [ ] Stack e provedores aprovados para a prova.
-   [ ] Responsável técnico definido.
-   [ ] Ambientes e orçamento de teste definidos.
-   [ ] Estratégia de isolamento por tenant aprovada.
-   [ ] Política de armazenamento e retenção definida.
-   [ ] ADRs iniciais registrados.
-   [ ] Escopo fora da prova explicitamente congelado.

------------------------------------------------------------------------

## 23. Parecer técnico e recomendação final

A recomendação é começar pela fundação mínima de tarefas, autenticação e
créditos simulados, seguida imediatamente pela ingestão de fontes e RAG.
A geração curricular deve ser a primeira funcionalidade de IA
considerada completa, porque ela demonstra o diferencial central do Neo
Study: converter referências e objetivos em uma estrutura educacional
fundamentada e editável.

Não recomendo iniciar com:

-   Onze agentes independentes.
-   LangGraph e Temporal simultaneamente.
-   Microsserviços por módulo.
-   Redis e Celery sem necessidade medida.
-   Sandbox ou execução arbitrária.
-   Marketplace e pagamentos.
-   Produção de vídeo e avatares.
-   Pesquisa de mercado em grande escala.

Recomendo preservar:

-   Workflow conversacional.
-   Biblioteca compartilhada por curso.
-   Contexto global e específico por capítulo.
-   Especialização lógica de responsabilidades.
-   Aprovação humana da ementa.
-   Rastreabilidade das fontes.
-   Prioridade à prática e à avaliação de competências.
-   Medição de custos desde o início.

**Primeiro componente a implementar:** o núcleo de tarefas persistentes,
com criação de curso, estado, worker, eventos e ledger simulado. Ele
será a base técnica comum para ingestão, pesquisa, análise de lacunas e
geração curricular.

**Primeira capacidade de IA a validar:** ingestão de documentos,
recuperação de evidências e geração de uma ementa fundamentada.

**Decisão de continuidade:** só ampliar para produção de capítulos,
exercícios e experiência de aprendizagem depois que a prova demonstrar
segurança, rastreabilidade, qualidade e custo previsível.

------------------------------------------------------------------------

## 24. Proveniência e limitações

Este plano foi elaborado a partir de:

-   `Neo-Study.md`, versão 1.0, documento mestre de produto,
    experiência, arquitetura e monetização.
-   `Neo-Study-Especificacao-Tecnica.md`, versão 0.1, especificação
    inicial de engenharia.
-   Recomendações da auditoria técnica anterior nesta conversa.

Os documentos de origem são materiais de planejamento. Não comprovam que
serviços tenham sido contratados, integrações executadas, migrações
testadas, preços comerciais definidos ou qualidade de IA validada.

As tecnologias indicadas são recomendações para a prova, sujeitas a
confirmação por testes de compatibilidade, disponibilidade regional,
segurança e custo. As estimativas de prazo e os limites quantitativos
são hipóteses de planejamento. Devem ser recalibrados com a equipe, o
corpus real e os resultados da prova de conceito.

**Este documento não inicia nem autoriza automaticamente a
implementação. Ele organiza a execução proposta para revisão e
aprovação.**
