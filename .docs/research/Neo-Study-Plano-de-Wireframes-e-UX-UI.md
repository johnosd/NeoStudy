# Neo Study

## Plano de Wireframes e Direção de UX/UI

### Redesenho do produto como um Creative Learning Studio

**Versão:** 1.0\
**Data:** 8 de dezembro de 2026\
**Status:** proposta de redesign para orientar os próximos wireframes e
o protótipo navegável\
**Base de produto:** `Neo-Study.md` v1.0 e plano técnico de execução da
prova de conceito

------------------------------------------------------------------------

# 1. Objetivo

Redesenhar a experiência visual do Neo Study para que a criação de
cursos seja percebida como uma atividade criativa, inteligente e
envolvente, e não como o preenchimento de um sistema administrativo.

Os wireframes anteriores recuperados cobrem Dashboard, criação e
planejamento, pesquisa e análise de lacunas, arquitetura curricular,
editor de capítulos, prática e projetos/GitHub. Eles preservam decisões
importantes do produto, mas apresentam problemas de densidade, repetição
de painéis, excesso de cartões, presença constante do assistente e pouca
diferenciação visual entre atividades.

O novo trabalho não deve simplesmente reorganizar esses mesmos
componentes. Deve repensar a composição das telas, o ritmo da
experiência e a forma como o usuário percebe a evolução da ideia até um
curso pronto.

## 1.1 Visão de experiência

**Neo Study deve parecer um estúdio criativo de conhecimento.**

O usuário entra com uma ideia, referências ou materiais existentes. A
plataforma ajuda a explorar possibilidades, organizar conhecimento,
desenhar uma jornada de aprendizagem, produzir os capítulos e preparar o
curso para publicação.

A experiência deve transmitir três sensações:

1.  **Descoberta:** há possibilidades interessantes para explorar.
2.  **Construção:** cada decisão transforma a ideia em uma estrutura
    concreta.
3.  **Realização:** o curso ganha forma, consistência e identidade
    própria.

O produto deve ser sofisticado sem ser frio, criativo sem ser infantil e
poderoso sem expor toda a complexidade ao mesmo tempo.

## 1.2 O que este documento entrega

-   Direção visual e princípios de UX.
-   Diagnóstico dos wireframes anteriores.
-   Arquitetura de navegação.
-   Inventário das telas e prioridade de construção.
-   Especificação visual e funcional de cada tela.
-   Fluxos principais de criação.
-   Regras de presença da IA.
-   Sistema de cores, tipografia, espaçamento e componentes.
-   Estados vazios, carregamento, erro e conclusão.
-   Diretrizes para desktop, tablet e mobile.
-   Critérios de qualidade para aprovar os próximos wireframes.

Este documento é um plano de design. Não representa telas finais
implementadas nem um protótipo navegável já construído.

------------------------------------------------------------------------

# 2. Diagnóstico dos wireframes anteriores

Os mockups recuperados são úteis como registro de funcionalidades e
decisões de produto. O problema principal não é a falta de recursos, mas
a quantidade de elementos concorrendo pela atenção.

## 2.1 Problemas identificados

  -----------------------------------------------------------------------
  Padrão anterior         Problema de experiência Direção de correção
  ----------------------- ----------------------- -----------------------
  Sidebar extensa em      Compete com a tarefa    Navegação contextual,
  praticamente todas as   principal e consome     recolhível e mais curta
  telas                   espaço                  

  Três colunas            A tela parece um painel Composição diferente
  permanentes             de controle, mesmo      conforme a atividade
                          quando o usuário está   
                          escrevendo              

  Agente de IA sempre     O conteúdo e a tarefa   Assistente sob demanda
  visível                 perdem protagonismo     e sugestões inline

  Muitos cartões e caixas Fragmenta a leitura e   Hierarquia editorial e
                          torna tudo visualmente  superfícies mais leves
                          equivalente             

  Indicadores em excesso  Métricas decorativas    Mostrar apenas métricas
                          não ajudam a decidir    que orientam uma ação

  Roxo e azul em quase    A identidade fica       Paleta neutra com
  todos os elementos      repetitiva e            acentos por contexto
                          visualmente cansativa   

  Etapas extensas         O usuário percebe a     Mostrar etapa atual e
  expostas ao mesmo tempo criação como uma lista  progresso global de
                          burocrática             forma compacta

  Mesma composição para   As atividades parecem   Layouts próprios para
  pesquisa, planejamento  iguais                  explorar, organizar,
  e escrita                                       criar e revisar

  Painéis laterais com    Reduzem o espaço útil   Conteúdo sob demanda em
  muito texto             de trabalho             drawers, popovers e
                                                  painéis temporários
  -----------------------------------------------------------------------

## 2.2 O que deve ser preservado

O redesign não deve apagar os fundamentos já definidos para o Neo Study:

-   Criação conversacional, sem formulários extensos como ponto de
    partida.
-   Cinco módulos de produto: Neo Research, Neo Architect, Neo Studio,
    Neo Lab e Neo Academy.
-   Biblioteca de referências compartilhada por curso.
-   Contexto global do curso e contexto específico por capítulo/tarefa.
-   Agentes especializados coordenados por workflows controlados pelo
    software.
-   Pesquisa e evidências rastreáveis.
-   Aprovação humana da ementa antes da produção dos capítulos.
-   Estrutura de curso organizada em módulos, capítulos e unidades.
-   Prioridade à prática e à avaliação de competências.
-   Créditos e consumo apresentados antes de tarefas cobradas.

## 2.3 O que não deve voltar

-   Dashboard com cinco grandes cartões de módulos como principal forma
    de navegação.
-   Assistente ocupando permanentemente uma coluna lateral.
-   Painéis de contexto, progresso e referências todos abertos ao mesmo
    tempo.
-   Indicadores de porcentagem sem uma decisão associada.
-   Gradientes neon e brilhos em toda a interface.
-   Cartões com bordas, sombras e fundos coloridos em excesso.
-   Ícones decorativos para cada linha de texto.
-   A mesma estrutura de três colunas em todas as telas.

------------------------------------------------------------------------

# 3. Direção criativa: Neo Study Creative Studio

## 3.1 Conceito visual

A proposta é combinar três linguagens:

1.  **Editorial:** tipografia expressiva, hierarquia, espaço em branco e
    leitura confortável.
2.  **Creative software:** canvas, mapas, blocos organizáveis, timelines
    e elementos manipuláveis.
3.  **Learning intelligence:** evidências, competências, relações entre
    conteúdos e feedback visual.

A interface deve ter uma base calma. A criatividade aparece na
composição e nas visualizações, não em uma profusão de cores e efeitos.

## 3.2 Personalidade

  -----------------------------------------------------------------------
  Atributo                            Como aparece na interface
  ----------------------------------- -----------------------------------
  Inteligente                         Evidências, relações e sugestões
                                      contextualizadas

  Criativo                            Canvas, mapas de ideias, storyboard
                                      e estrutura visual

  Premium                             Tipografia, alinhamento, detalhes,
                                      consistência e respiro

  Humano                              Linguagem clara, feedback útil e
                                      controle do usuário

  Profissional                        Organização, versões,
                                      rastreabilidade e previsibilidade

  Inspirador                          Mensagens e composições que
                                      valorizam o avanço do projeto
  -----------------------------------------------------------------------

## 3.3 Paleta de cores proposta

A interface deve partir de tons neutros e utilizar cores de destaque com
intenção.

  Token               Cor sugerida   Uso
  ------------------- -------------- -----------------------------------
  `canvas`            `#F7F6F2`      Fundo geral quente e discreto
  `surface`           `#FFFFFF`      Superfícies principais
  `surface-soft`      `#F0EEE9`      Áreas secundárias e agrupamentos
  `ink`               `#25242A`      Texto principal
  `muted`             `#77747E`      Texto auxiliar
  `line`              `#E6E2DC`      Divisórias e bordas sutis
  `neo-violet`        `#7058D9`      Ações principais e identidade Neo
  `explore-teal`      `#4C9185`      Pesquisa e descoberta
  `architect-amber`   `#C18A43`      Planejamento e arquitetura
  `studio-violet`     `#7058D9`      Criação e edição
  `lab-coral`         `#C97666`      Prática e projetos
  `success`           `#39836B`      Conclusões e validações
  `warning`           `#B47B35`      Atenção e pendências
  `danger`            `#B95656`      Erros e bloqueios

As cores por módulo funcionam como acentos de orientação, não como
fundos permanentes de cartões. Não é necessário pintar toda a tela com a
cor do módulo.

### Regra de cor

-   80% a 90% da interface deve permanecer em tons neutros.
-   A cor de destaque deve indicar ação, estado ou contexto.
-   Não usar gradiente como preenchimento padrão de botões, cartões ou
    painéis.
-   Reservar gradientes para momentos pontuais, como a apresentação
    inicial ou uma visualização especial.
-   Verificar contraste em todos os estados.

## 3.4 Tipografia

Proposta de combinação:

-   **Interface e leitura:** Geist, Inter ou Manrope.
-   **Títulos editoriais e momentos de destaque:** Instrument Serif ou
    uma serifada contemporânea equivalente.
-   **Código e dados técnicos:** JetBrains Mono.

A tipografia serifada deve aparecer com moderação, principalmente em
títulos de abertura, nomes de cursos e momentos editoriais. O corpo de
texto deve permanecer altamente legível.

Hierarquia sugerida:

  Uso                    Tamanho desktop de referência
  -------------------- -------------------------------
  Título de abertura                         40--52 px
  Título de tela                             28--36 px
  Título de seção                            20--24 px
  Corpo principal                            15--17 px
  Texto auxiliar                             13--14 px
  Metadados                                  11--12 px

Os valores são referências de design, não dimensões definitivas.

## 3.5 Espaçamento e composição

-   Grid de 12 colunas em telas desktop.
-   Largura máxima de conteúdo entre 1.280 e 1.440 px.
-   Margens amplas nas telas de abertura e escrita.
-   Espaçamento consistente em múltiplos de 4 ou 8 px.
-   Divisórias leves em vez de caixas em torno de tudo.
-   Sombras discretas, apenas quando necessárias para indicar
    profundidade.
-   Cantos moderadamente arredondados, sem transformar cada elemento em
    um card.
-   Área de leitura central entre 680 e 820 px para textos longos.

## 3.6 Movimento e microinterações

O movimento deve explicar o que aconteceu:

-   Módulos se reorganizam suavemente ao serem movidos.
-   Capítulos mostram feedback ao serem reordenados.
-   Fontes aparecem na biblioteca com estado de processamento.
-   Evidências podem ser expandidas sem tirar o usuário do fluxo.
-   O progresso muda de forma discreta ao concluir uma etapa.
-   O assistente abre como painel contextual, preservando a posição do
    usuário.

Evitar animações contínuas, partículas decorativas, efeitos de brilho e
transições longas.

------------------------------------------------------------------------

# 4. Arquitetura de navegação

## 4.1 Navegação global

A navegação global deve ser reduzida a quatro destinos principais:

-   **Workspace:** visão dos projetos e cursos.
-   **Cursos:** cursos em criação, revisão e publicação.
-   **Biblioteca:** referências e materiais compartilhados.
-   **Academy:** cursos publicados e experiência de aprendizagem.

Neo Research, Neo Architect, Neo Studio e Neo Lab não precisam aparecer
como cinco grandes blocos permanentes. Eles podem ser apresentados como
etapas e capacidades dentro do projeto de curso.

Isso aproxima a navegação da atividade real do usuário: criar e
desenvolver cursos.

## 4.2 Navegação dentro de um curso

Dentro do curso, utilizar uma navegação contextual curta:

1.  Visão geral.
2.  Pesquisa.
3.  Estrutura.
4.  Studio.
5.  Prática.
6.  Publicação.

A etapa atual deve ser destacada. As demais permanecem acessíveis, mas
não precisam ocupar uma sidebar larga.

## 4.3 Shell visual recomendado

``` text
┌─────────────────────────────────────────────────────────────────────┐
│ Neo Study   Workspace / Curso atual         Salvo     Prévia   Perfil│
├─────────────────────────────────────────────────────────────────────┤
│ Curso: Forward Deployed Engineering                                  │
│ Ideia  ─── Pesquisa  ─── Estrutura  ─── Produção  ─── Publicação     │
├─────────────────────────────────────────────────────────────────────┤
│                                                                     │
│                                                                     │
│                     ÁREA PRINCIPAL DE TRABALHO                      │
│                                                                     │
│                                                                     │
│                                                  [Perguntar ao Neo] │
└─────────────────────────────────────────────────────────────────────┘
```

O shell não deve ser idêntico em todas as telas. O editor pode utilizar
um modo de foco mais amplo. A pesquisa pode usar uma navegação de
fontes. A arquitetura curricular pode ocupar um canvas de organização.

## 4.4 Assistente Neo

O assistente não deve ser uma coluna fixa.

### Comportamento proposto

-   Botão discreto "Perguntar ao Neo".
-   Atalhos contextuais próximos ao conteúdo selecionado.
-   Drawer lateral quando o usuário iniciar uma conversa.
-   Sugestões inline quando houver uma melhoria relevante.
-   Fechamento simples, sem perder a conversa.
-   Contexto exibido de forma transparente: curso, capítulo e fontes
    utilizadas.

### O que o assistente não deve fazer

-   Abrir automaticamente em todas as telas.
-   Cobrir o conteúdo principal sem necessidade.
-   Exibir mensagens genéricas de boas-vindas continuamente.
-   Tomar decisões de publicação ou aprovação sozinho.
-   Alterar estrutura ou conteúdo sem apresentar o que será modificado.

------------------------------------------------------------------------

# 5. Jornada principal de criação

A experiência deve ser organizada em cinco grandes momentos, com nomes
claros para o usuário.

``` mermaid
flowchart LR
    A["01. Ideia"] --> B["02. Explorar"]
    B --> C["03. Estruturar"]
    C --> D["04. Criar"]
    D --> E["05. Publicar"]
```

## 5.1 Ideia

O usuário apresenta o que deseja ensinar, o material que já possui ou o
resultado que deseja alcançar.

## 5.2 Explorar

O Neo Study ajuda a conhecer o público, reunir referências, pesquisar
cursos e identificar lacunas.

## 5.3 Estruturar

O usuário transforma as descobertas em competências, módulos, capítulos
e atividades. A ementa passa por aprovação.

## 5.4 Criar

O usuário desenvolve conteúdo, práticas, projetos, materiais multimídia
e avaliações.

## 5.5 Publicar

O curso passa por validação, recebe apresentação visual e pode ser
disponibilizado ou exportado conforme as capacidades habilitadas.

O progresso deve ser mostrado como orientação, não como uma obrigação de
completar todos os passos de uma vez. Etapas opcionais continuam
opcionais, com impacto explicado.

------------------------------------------------------------------------

# 6. Inventário de telas

A proposta contempla 17 telas ou estados principais. Nem todas precisam
ser implementadas na prova de conceito.

  ID   Tela                            Módulo             Prioridade
  ---- ------------------------------- ------------------ ------------
  01   Workspace / Home                Geral              P0
  02   Criar curso                     Neo Architect      P0
  03   Briefing conversacional         Neo Architect      P0
  04   Biblioteca do curso             Neo Research       P0
  05   Pesquisa e evidências           Neo Research       P0
  06   Mapa de lacunas                 Neo Research       P1
  07   Architect Canvas                Neo Architect      P0
  08   Aprovação da ementa             Neo Architect      P0
  09   Studio, conteúdo                Neo Studio         P1
  10   Studio, prática                 Neo Studio / Lab   P1
  11   Studio, storyboard multimídia   Neo Studio         P2
  12   Validação do capítulo/curso     Neo Quality        P1
  13   Projeto profissional            Neo Lab            P2
  14   Avaliação e competências        Neo Lab            P2
  15   Apresentação e publicação       Neo Academy        P2
  16   Visualização do aluno           Neo Academy        P2
  17   Uso e créditos                  Neo Billing        P1

**P0:** necessário para a prova de conceito e a jornada de geração
curricular.\
**P1:** necessário para um MVP que já produza e disponibilize capítulos
de forma privada.\
**P2:** expansão de autoria, prática avançada e distribuição.

------------------------------------------------------------------------

# 7. Especificação das telas

## 01. Workspace / Home

**Objetivo:** permitir que o usuário retome um curso ou comece uma nova
criação sem precisar interpretar um painel administrativo.

### Composição

-   Topo discreto com marca, busca, notificações e perfil.
-   Saudação curta ou título editorial.
-   Área principal com uma chamada para criar curso.
-   Projetos em andamento em uma lista visual ou faixas horizontais.
-   Seção "Continue de onde parou".
-   Área pequena para materiais recentes da biblioteca.
-   Acesso a cursos publicados.

### Diferencial visual

O curso em andamento pode aparecer como uma composição editorial com
capa, nome, etapa atual e última atividade. Evitar três linhas de
cartões iguais com barras de progresso.

### Ações

-   Criar curso.
-   Abrir projeto.
-   Retomar última atividade.
-   Buscar curso ou referência.
-   Acessar biblioteca.

### Evitar

-   Cinco cartões grandes para os módulos.
-   Assistente aberto por padrão.
-   Painel lateral de tarefas e outro de progresso simultaneamente.
-   Plano comercial ocupando espaço de destaque.

------------------------------------------------------------------------

## 02. Criar curso

**Objetivo:** transformar uma intenção em um novo projeto.

### Composição

Tela de abertura ampla, com uma pergunta central:

**"O que você gostaria de ensinar?"**

Abaixo, um campo de texto generoso e três caminhos de entrada:

1.  Começar por uma ideia.
2.  Usar uma ementa ou material existente.
3.  Criar a partir de referências.

O usuário pode anexar arquivos ou incluir links sem preencher um
formulário longo.

### Elementos

-   Campo principal com suporte a texto livre.
-   Anexos e links.
-   Sugestões de exemplos, como "Quero ensinar Python para iniciantes".
-   Botão principal "Começar a construir".
-   Opção discreta para importar uma estrutura existente.

### Comportamento

A primeira interação não deve exigir simultaneamente público, nível,
duração, objetivos e modalidade. O sistema deve perguntar o que falta ao
longo da conversa.

### Estado vazio

Uma tela limpa, com uma mensagem curta e exemplos que inspirem, sem
ilustração genérica de robô.

------------------------------------------------------------------------

## 03. Briefing conversacional

**Objetivo:** entender o curso e seu público sem transformar a conversa
em um formulário.

### Composição

-   Área central de conversa.
-   Pergunta atual em destaque.
-   Respostas em texto livre ou opções curtas quando forem úteis.
-   Resumo do briefing em uma faixa lateral recolhível ou painel
    inferior.
-   Indicador discreto de progresso.

### Princípio de interação

Uma pergunta principal por vez. O sistema pode aceitar informações
espontâneas e extrair delas vários campos, mas deve permitir que o
usuário revise as interpretações.

### Informações consolidadas

-   Tema.
-   Objetivo do curso.
-   Público.
-   Nível.
-   Pré-requisitos.
-   Profundidade.
-   Carga horária, se definida.
-   Preferências de abordagem.

### Ações

-   Confirmar interpretação.
-   Editar informação.
-   Pular pergunta não essencial.
-   Salvar e continuar depois.

### Evitar

-   Formulário com dez campos.
-   Barra lateral com todo o contexto expandido.
-   Indicadores de porcentagem sem significado.

------------------------------------------------------------------------

## 04. Biblioteca do curso

**Objetivo:** reunir, consultar e organizar as fontes utilizadas na
construção do curso.

### Composição

Tela com aparência de biblioteca editorial:

-   Título e resumo do acervo.
-   Ação "Adicionar referência".
-   Campo de busca.
-   Filtros compactos por tipo.
-   Lista principal de fontes com título, origem, tipo e estado.
-   Visualização do documento selecionado em painel temporário.

### Tipos de fonte

-   PDF e documentos.
-   Livros e artigos.
-   Sites e documentação.
-   Vídeos.
-   Ementas.
-   Vagas e materiais profissionais.

### Comportamento

Ao selecionar uma fonte, mostrar o original ou texto extraído sem perder
a posição na biblioteca. A origem, a versão e o estado de processamento
devem ser claros.

### Visual

Não transformar cada referência em um cartão grande. Preferir linhas bem
espaçadas, miniaturas quando agregarem informação e agrupamentos
editoriais.

------------------------------------------------------------------------

## 05. Pesquisa e evidências

**Objetivo:** mostrar o que foi encontrado e por que cada referência
pode ser útil.

### Composição

A tela deve ter uma área de resultados e uma visualização de evidências.

-   Cabeçalho com objetivo da pesquisa.
-   Resumo curto da pesquisa realizada.
-   Resultados agrupados por tipo ou relevância.
-   Trechos e evidências da fonte selecionada.
-   Ações para aprovar, descartar, priorizar ou abrir original.
-   Acesso ao Neo Research sob demanda.

### Diferencial visual

Em vez de um painel de chat à direita, utilizar uma área de exploração
com trechos destacados e relações entre referências. O usuário deve
conseguir perceber rapidamente por que aquela fonte foi selecionada.

### Ações

-   Aprovar fonte.
-   Descartar do conjunto ativo.
-   Marcar como prioritária.
-   Abrir original.
-   Pesquisar novamente.
-   Adicionar manualmente.

### Estados

-   Pesquisa em andamento.
-   Resultados encontrados.
-   Nenhuma fonte relevante.
-   Fonte indisponível.
-   Fonte com conteúdo insuficiente.
-   Resultados conflitantes.

------------------------------------------------------------------------

## 06. Mapa de lacunas

**Objetivo:** transformar a pesquisa em decisões curriculares.

### Composição

Uma visualização própria, diferente da lista de referências.

-   Título: "O que seu curso precisa cobrir?"
-   Mapa de competências ou temas.
-   Agrupamentos de tópicos.
-   Cobertura das fontes.
-   Lacunas identificadas.
-   Oportunidades de diferenciação.
-   Evidências associadas a cada recomendação.

### Interação

Selecionar um tópico abre uma ficha contextual com:

-   O que foi encontrado.
-   O que falta.
-   Quais fontes sustentam a conclusão.
-   Se a recomendação é evidência ou inferência.
-   Ação para incluir, investigar ou descartar.

### Diferencial

O mapa deve ajudar a pensar o curso, não apenas apresentar percentuais.
A visualização pode usar agrupamentos, relações e níveis de cobertura.

### Evitar

-   Muitos indicadores em cards.
-   Gráficos de porcentagem sem explicação.
-   Recomendações sem fontes.
-   Apresentar inferências como fatos de mercado.

------------------------------------------------------------------------

## 07. Neo Architect, Architect Canvas

**Objetivo:** construir a estrutura do curso de forma visual e editável.

Esta é uma das telas mais importantes do redesign.

### Composição

Um canvas de arquitetura curricular, com:

-   Título e objetivo do curso.
-   Visão geral da carga horária.
-   Módulos como blocos ou faixas horizontais.
-   Capítulos organizados dentro dos módulos.
-   Conexões ou dependências quando forem relevantes.
-   Painel de detalhes que aparece ao selecionar um módulo ou capítulo.
-   Ação para pedir sugestões ao Neo.

### Representação

O curso não deve ser uma árvore técnica permanente ocupando uma sidebar.
A estrutura precisa ser visualmente compreensível, com hierarquia e
espaço para reorganização.

Exemplo simplificado:

``` text
CURSO
│
├── MÓDULO 01 · Fundamentos
│   ├── Capítulo 01 · Conceitos essenciais
│   ├── Capítulo 02 · Ferramentas
│   └── Capítulo 03 · Primeira aplicação
│
├── MÓDULO 02 · Aplicação
│   ├── Capítulo 04 · Fluxos profissionais
│   └── Capítulo 05 · Integrações
│
└── MÓDULO 03 · Projeto
    ├── Capítulo 06 · Desenvolvimento
    └── Capítulo 07 · Entrega e avaliação
```

### Interações

-   Arrastar para reorganizar.
-   Adicionar módulo ou capítulo.
-   Duplicar ou excluir com confirmação.
-   Selecionar para editar objetivos e detalhes.
-   Visualizar pré-requisitos.
-   Consultar competências cobertas.
-   Pedir ao Neo uma proposta de reorganização.

### Painel de detalhes

Deve abrir apenas quando um elemento for selecionado. Mostrar objetivos,
tópicos, horas, competências, referências e atividades previstas.

### Indicadores

Exibir apenas:

-   Carga horária total.
-   Cobertura de competências.
-   Distribuição teoria/prática.

A referência inicial de 25% teoria e 75% prática deve ser configurável
conforme o curso.

------------------------------------------------------------------------

## 08. Aprovação da ementa

**Objetivo:** permitir que o criador avalie a estrutura antes da
produção dos capítulos.

### Composição

Tela editorial de revisão:

-   Nome e objetivo do curso.
-   Resumo da estrutura.
-   Módulos e capítulos.
-   Alertas e pontos pendentes.
-   Fontes que fundamentam as principais escolhas.
-   Comparação com a versão anterior, se houver.
-   Ações "Solicitar alterações" e "Aprovar e continuar".

### Comportamento

A aprovação deve ser explícita. O usuário precisa saber qual versão está
aprovando e quais alterações serão liberadas.

### Visual

Aproximar-se de uma revisão de documento profissional, e não de um
painel de indicadores.

------------------------------------------------------------------------

## 09. Neo Studio, Conteúdo

**Objetivo:** oferecer um ambiente confortável para escrever, revisar e
desenvolver o capítulo.

### Composição

O editor deve ocupar quase toda a tela.

``` text
┌─────────────────────────────────────────────────────────────────────┐
│ Neo Study   Curso / Módulo / Capítulo       Salvo       Prévia       │
├─────────────────────────────────────────────────────────────────────┤
│ Conteúdo     Prática     Multimídia     Validação                   │
├─────────────────────────────────────────────────────────────────────┤
│                                                                     │
│                   TÍTULO DO CAPÍTULO                                │
│                                                                     │
│                   Objetivo de aprendizagem                         │
│                                                                     │
│                   Área de edição do conteúdo                       │
│                                                                     │
│                   Exemplos, imagens e citações                     │
│                                                                     │
│                                                                     │
│                                               [Perguntar ao Neo]    │
└─────────────────────────────────────────────────────────────────────┘
```

### Elementos

-   Editor rico.
-   Hierarquia de títulos.
-   Inserção de exemplos, imagens, tabelas e código.
-   Citações vinculadas às fontes.
-   Salvamento automático.
-   Histórico de versões.
-   Navegação por capítulos recolhível.
-   Assistente contextual sob demanda.

### Ações do Neo

-   Expandir explicação.
-   Simplificar.
-   Criar exemplo.
-   Revisar clareza.
-   Sugerir prática.
-   Verificar fundamentação.
-   Inserir referências.

### Diferencial

O documento é o protagonista. O agente é uma ferramenta de apoio, não um
segundo protagonista.

------------------------------------------------------------------------

## 10. Neo Studio, Prática

**Objetivo:** criar exercícios, laboratórios e projetos relacionados às
competências do capítulo.

### Composição

A tela deve parecer um ambiente de autoria de atividades, não uma cópia
do editor textual.

-   Enunciado e objetivo da atividade.
-   Nível de dificuldade.
-   Competências avaliadas.
-   Etapas e instruções.
-   Critérios de conclusão.
-   Prévia da experiência do aluno.
-   Área de testes ou execução, quando aplicável.

### Modos

**Modo autor:** editar enunciado, critérios, dicas e testes.

**Modo aluno:** experimentar a atividade sem ver respostas ou testes
ocultos.

### Diferencial

A experiência deve mostrar claramente a diferença entre escrever
conteúdo e projetar uma experiência prática.

------------------------------------------------------------------------

## 11. Neo Studio, Storyboard multimídia

**Objetivo:** transformar o conteúdo do capítulo em materiais
multimídia.

### Composição

Canvas visual de storyboard:

-   Roteiro ou sequência de cenas.
-   Slides em miniaturas.
-   Texto de narração.
-   Recursos visuais.
-   Áudio e voz.
-   Prévia do resultado.

### Organização

O conteúdo canônico permanece separado dos formatos derivados. Uma
alteração no capítulo deve indicar quais materiais podem ter ficado
desatualizados.

### Recursos futuros

-   Slides.
-   Narração TTS.
-   Videoaula.
-   Avatar.
-   Voz personalizada mediante consentimento e direitos adequados.
-   Recursos 3D.

Esta tela é P2 e não deve bloquear a prova de conceito.

------------------------------------------------------------------------

## 12. Validação do capítulo ou curso

**Objetivo:** revisar consistência técnica, pedagógica e documental.

### Composição

Relatório editorial com:

-   Resultado geral da revisão.
-   Problemas por gravidade.
-   Cobertura dos objetivos.
-   Qualidade das referências.
-   Coerência entre teoria e prática.
-   Lacunas de conteúdo.
-   Ações recomendadas.

### Interação

Selecionar um problema leva diretamente ao trecho, atividade ou objetivo
correspondente.

### Regra

A IA pode recomendar e explicar, mas não deve aprovar automaticamente
conteúdo crítico ou substituir a revisão humana.

------------------------------------------------------------------------

## 13. Neo Lab, Projeto profissional

**Objetivo:** orientar o desenvolvimento de projetos que demonstrem
competências.

### Composição

-   Descrição do desafio.
-   Competências-alvo.
-   Etapas do projeto.
-   Critérios de entrega.
-   Materiais de apoio.
-   Repositório autorizado, quando a integração estiver disponível.
-   Histórico de entregas.

### Visual

Uma linha de progresso ou mapa de etapas, com foco no projeto atual. Não
transformar a tela em um painel de métricas de GitHub.

### Integração GitHub

Somente após autorização explícita e com permissões mínimas. A
integração é posterior à prova de conceito.

------------------------------------------------------------------------

## 14. Avaliação e competências

**Objetivo:** apresentar evidências de aprendizagem, e não apenas notas.

### Composição

-   Competências avaliadas.
-   Evidências de exercícios e projetos.
-   Critérios da rubrica.
-   Pontos fortes.
-   Lacunas.
-   Recomendações de reforço.
-   Possibilidade de revisão ou contestação.

### Visual

Uma matriz de competências com estados claros pode ser mais útil que um
gráfico radar decorativo. Cada competência deve abrir as evidências que
justificam o resultado.

------------------------------------------------------------------------

## 15. Apresentação e publicação

**Objetivo:** transformar o curso em um produto pronto para ser
apresentado.

### Composição

Uma prévia de página de curso:

-   Capa.
-   Nome e descrição.
-   Público.
-   Objetivos.
-   Conteúdo programático.
-   Duração.
-   Formatos.
-   Requisitos.
-   Prévia dos capítulos.
-   Configurações de publicação ou exportação.

### Diferencial

O usuário deve sentir que está preparando a apresentação de um produto
educacional, não preenchendo configurações administrativas.

### Ações

-   Visualizar como aluno.
-   Revisar informações.
-   Publicar em ambiente privado, se permitido.
-   Exportar materiais, quando disponível.

Publicação em marketplace e integração com plataformas externas dependem
de validação técnica, jurídica e comercial.

------------------------------------------------------------------------

## 16. Visualização do aluno

**Objetivo:** garantir que o curso criado tenha uma experiência de
consumo agradável.

### Composição

-   Capa e apresentação do curso.
-   Navegação de módulos e capítulos.
-   Conteúdo em leitura confortável.
-   Atividades.
-   Progresso discreto.
-   Tutor contextual.
-   Registro de competências demonstradas.

### Princípio

A experiência do aluno deve ser mais simples que a experiência do
criador. Não expor ferramentas de autoria, métricas internas ou
configurações administrativas.

------------------------------------------------------------------------

## 17. Uso e créditos

**Objetivo:** apresentar o consumo de forma transparente.

### Composição

-   Saldo disponível.
-   Créditos reservados.
-   Histórico de operações.
-   Estimativa antes de executar uma tarefa.
-   Custo efetivo após conclusão.

### Comportamento

Antes de uma operação cobrada, informar:

-   O que será executado.
-   Quanto custa ou qual é a estimativa.
-   Se existe limite de execução.
-   O que acontece em caso de falha.
-   Se será necessário confirmar novamente.

A tela de créditos não deve ser um destaque permanente na navegação
principal durante a criação.

------------------------------------------------------------------------

# 8. Variação visual entre atividades

Um dos objetivos centrais do redesign é impedir que todas as telas
pareçam variações do mesmo dashboard.

  Atividade          Composição visual                        Sensação desejada
  ------------------ ---------------------------------------- -------------------
  Iniciar curso      Hero editorial e campo de ideia          Possibilidade
  Entrevistar        Conversa central e contexto recolhível   Diálogo
  Pesquisar          Biblioteca e evidências                  Descoberta
  Analisar lacunas   Mapa de temas e relações                 Clareza
  Estruturar         Canvas curricular                        Construção
  Aprovar            Documento de revisão                     Controle
  Escrever           Editor amplo                             Concentração
  Criar prática      Workspace de autoria                     Experimentação
  Criar mídia        Storyboard                               Produção
  Validar            Relatório anotado                        Confiança
  Publicar           Prévia de produto                        Realização

O layout muda de acordo com a tarefa, mas os mesmos tokens de
tipografia, cor, espaçamento e componentes mantêm a unidade visual.

------------------------------------------------------------------------

# 9. Sistema de componentes

Criar um sistema de componentes pequeno e consistente. Não transformar
cada elemento em um cartão.

## 9.1 Componentes fundamentais

-   `AppHeader`
-   `WorkspaceSwitcher`
-   `CourseBreadcrumb`
-   `CourseProgress`
-   `CreationPrompt`
-   `SourceRow`
-   `SourcePreview`
-   `EvidenceQuote`
-   `CompetencyNode`
-   `CurriculumModule`
-   `ChapterCard`
-   `ChapterInspector`
-   `EditorToolbar`
-   `InlineAIAction`
-   `NeoAssistantDrawer`
-   `ActivityBuilder`
-   `StoryboardScene`
-   `ValidationIssue`
-   `ApprovalBar`
-   `CreditEstimate`
-   `EmptyState`
-   `LoadingState`
-   `ErrorState`

## 9.2 Regras de componentes

-   Botões principais devem ser poucos e inequívocos.
-   Ações secundárias devem ser discretas.
-   Cartões devem agrupar informações relacionadas, não decorar a tela.
-   Bordas devem separar quando necessário.
-   Estados devem combinar texto, cor e ícone.
-   Não usar somente cor para indicar status.
-   Elementos interativos precisam de hover, foco, seleção e estado
    desabilitado.
-   Componentes complexos devem permitir recolher detalhes.

------------------------------------------------------------------------

# 10. Estados e feedback

Cada tela deve ser projetada com mais de um estado. Não desenhar apenas
a versão ideal preenchida.

## Estados mínimos

  -----------------------------------------------------------------------
  Estado                              Comportamento esperado
  ----------------------------------- -----------------------------------
  Vazio                               Orientar o próximo passo sem
                                      poluição visual

  Carregando                          Mostrar o que está sendo processado
                                      e permitir continuar quando
                                      possível

  Em processamento                    Informar progresso real, sem
                                      porcentagens inventadas

  Concluído                           Mostrar resultado e próxima ação

  Falha                               Explicar o que falhou e oferecer
                                      recuperação

  Aguardando usuário                  Explicar qual decisão está pendente

  Desatualizado                       Indicar quais resultados dependem
                                      de dados alterados

  Sem evidência                       Informar ausência de fonte
                                      suficiente, sem inventar resultado
  -----------------------------------------------------------------------

## Feedback de IA

-   Distinguir conteúdo gerado de conteúdo aprovado.
-   Identificar sugestões que ainda não foram aplicadas.
-   Permitir aceitar, editar ou rejeitar.
-   Mostrar fontes quando uma afirmação depender delas.
-   Informar quando uma tarefa estiver pausada aguardando decisão
    humana.

------------------------------------------------------------------------

# 11. Responsividade

## Desktop

É a plataforma prioritária para autoria de cursos. O canvas, o editor e
a pesquisa devem aproveitar a largura disponível sem exigir que todas as
áreas fiquem abertas.

## Tablet

-   Navegação global recolhida.
-   Painéis laterais como drawers.
-   Canvas com zoom ou rolagem controlada.
-   Editor com toolbar adaptada.
-   Ações principais sempre acessíveis.

## Mobile

O mobile deve priorizar:

-   Consultar cursos.
-   Acompanhar tarefas.
-   Responder perguntas do briefing.
-   Revisar sugestões.
-   Consultar referências.
-   Ler conteúdo.
-   Acompanhar progresso.

Edição curricular complexa, organização de grandes canvases e produção
multimídia podem ser limitadas no mobile, sem comprometer consulta e
revisão.

------------------------------------------------------------------------

# 12. Acessibilidade e usabilidade

-   Contraste de texto e componentes conforme WCAG 2.2 AA como
    referência de projeto.
-   Navegação por teclado.
-   Foco visível.
-   Labels acessíveis em controles.
-   Estados que não dependam apenas de cor.
-   Áreas de clique adequadas.
-   Texto ampliável.
-   Respeito à preferência de movimento reduzido.
-   Hierarquia semântica de títulos.
-   Mensagens de erro claras e associadas aos campos.
-   Alternativas textuais para imagens informativas.

------------------------------------------------------------------------

# 13. Fluxos que os wireframes devem cobrir

## Fluxo A, criar a partir de uma ideia

``` mermaid
flowchart TD
    A[Workspace] --> B[Criar curso]
    B --> C[Informar ideia]
    C --> D[Briefing conversacional]
    D --> E[Adicionar referências]
    E --> F[Pesquisa e evidências]
    F --> G[Architect Canvas]
    G --> H[Revisar ementa]
    H --> I{Aprovação}
    I -->|Alterar| G
    I -->|Aprovar| J[Curso estruturado]
```

## Fluxo B, criar a partir de materiais existentes

``` mermaid
flowchart TD
    A[Criar curso] --> B[Importar materiais]
    B --> C[Ingestão e extração]
    C --> D[Biblioteca do curso]
    D --> E[Recuperação de evidências]
    E --> F[Briefing e público]
    F --> G[Proposta curricular]
    G --> H[Aprovação humana]
```

## Fluxo C, desenvolver um capítulo

``` mermaid
flowchart TD
    A[Ementa aprovada] --> B[Selecionar capítulo]
    B --> C[Brief do capítulo]
    C --> D[Conteúdo]
    D --> E[Prática]
    E --> F[Validação]
    F --> G{Revisão}
    G -->|Ajustar| D
    G -->|Aprovar| H[Capítulo pronto]
```

Os fluxos devem preservar o estado do trabalho. O usuário pode sair e
voltar sem perder fontes, decisões, versões ou aprovações.

------------------------------------------------------------------------

# 14. Plano de produção dos novos wireframes

Não produzir as 17 telas de uma só vez. Isso tende a repetir os
problemas anteriores. A construção deve ocorrer por grupos, com
validação visual antes de expandir.

## Etapa 1, estabelecer a identidade

Produzir três telas de alta qualidade:

1.  Workspace / Home.
2.  Criar curso.
3.  Architect Canvas.

Essas telas devem validar paleta, tipografia, grid, linguagem dos
componentes e personalidade visual.

**Gate de aprovação:** as três telas precisam parecer parte do mesmo
produto, sem repetir a mesma composição.

## Etapa 2, validar a jornada de descoberta

Produzir:

4.  Briefing conversacional.
5.  Biblioteca do curso.
6.  Pesquisa e evidências.
7.  Mapa de lacunas.

**Gate de aprovação:** o usuário deve conseguir entender como uma fonte
se transforma em evidência e como uma evidência influencia o currículo.

## Etapa 3, validar a arquitetura e aprovação

Produzir:

8.  Architect Canvas detalhado.
9.  Inspector de módulo/capítulo.
10. Aprovação da ementa.

**Gate de aprovação:** o usuário deve conseguir criar, reorganizar e
aprovar uma estrutura sem depender de painéis permanentes.

## Etapa 4, validar a autoria

Produzir:

11. Studio Conteúdo.
12. Studio Prática.
13. Validação.

**Gate de aprovação:** o editor deve privilegiar o conteúdo e o
assistente deve ser contextual.

## Etapa 5, expansão

Produzir:

14. Storyboard multimídia.
15. Projeto profissional.
16. Avaliação de competências.
17. Apresentação e publicação.
18. Visualização do aluno.
19. Uso e créditos.

Estas telas podem ser prototipadas depois da validação do núcleo.

------------------------------------------------------------------------

# 15. Critérios para aprovar cada wireframe

Uma tela só deve ser considerada pronta quando atender aos critérios
abaixo.

## Hierarquia

-   Existe uma ação principal claramente identificável.
-   O usuário entende onde está.
-   O conteúdo mais importante recebe maior destaque.
-   Informações secundárias não competem com a tarefa.

## Simplicidade

-   Não existem painéis permanentes sem função.
-   Não existem cartões redundantes.
-   A tela não apresenta todas as informações de uma vez.
-   Detalhes avançados aparecem sob demanda.

## Personalidade

-   A tela tem uma composição adequada à sua atividade.
-   Não parece uma cópia de outra tela.
-   A cor tem função.
-   A tipografia tem hierarquia.
-   Há respiro visual.

## Interação

-   Ações principais e secundárias são distintas.
-   Estados de hover, foco e seleção estão previstos.
-   O usuário pode desfazer ou revisar ações importantes.
-   A IA não altera conteúdo sem transparência.

## Qualidade

-   O texto é legível.
-   Os componentes são consistentes.
-   Os estados vazios e de erro foram desenhados.
-   A versão desktop e a adaptação mobile foram consideradas.
-   O wireframe não depende de dados fictícios apresentados como reais.

------------------------------------------------------------------------

# 16. Como o protótipo deve ser entregue

A entrega de design deve conter:

1.  Mapa de navegação.
2.  Fluxos de usuário.
3.  Design tokens.
4.  Componentes reutilizáveis.
5.  Wireframes de baixa fidelidade para testar estrutura.
6.  Telas de alta fidelidade para validar identidade.
7.  Protótipo clicável da jornada principal.
8.  Estados vazios, carregamento, erro e aprovação.
9.  Especificações de responsividade.
10. Notas de interação para desenvolvimento.

### Ordem recomendada de prototipagem

Começar com o fluxo:

**Workspace → Criar curso → Briefing → Biblioteca → Pesquisa → Architect
Canvas → Aprovação.**

Depois, prototipar:

**Ementa aprovada → Studio → Conteúdo → Prática → Validação.**

Não investir primeiro em animações, ilustrações ou telas P2. A estrutura
da experiência precisa funcionar antes do acabamento visual.

------------------------------------------------------------------------

# 17. Decisões propostas para o redesign

  Decisão          Proposta
  ---------------- ---------------------------------------------------
  Direção visual   Creative Learning Studio
  Tema padrão      Claro, editorial e quente
  Tema escuro      Opcional para foco futuro, não prioridade inicial
  Navegação        Global reduzida e contextual por curso
  Assistente       Sob demanda, em drawer ou ações inline
  Dashboard        Workspace com projetos e retomada
  Criação          Campo de ideia e conversa progressiva
  Pesquisa         Biblioteca e evidências
  Lacunas          Mapa visual de temas e competências
  Currículo        Canvas organizável
  Studio           Editor amplo e contextual
  Prática          Workspace de autoria distinto do editor
  Publicação       Prévia editorial do produto educacional
  Responsividade   Desktop primeiro, mobile para consulta e revisão
  Implementação    Validar telas P0 antes de expandir

Estas decisões são propostas de redesign para aprovação. Elas preservam
os fundamentos de produto já registrados, mas não significam que todos
os detalhes visuais estejam definitivamente aprovados.

------------------------------------------------------------------------

# 18. Recomendação final

O Neo Study não deve competir visualmente com ferramentas
administrativas de gestão de cursos. Seu diferencial é a experiência de
criação.

A interface deve fazer a pessoa perceber que está construindo uma obra
educacional: uma ideia se transforma em pesquisa, a pesquisa em
estrutura, a estrutura em capítulos e os capítulos em uma experiência de
aprendizagem.

Por isso, recomendo três prioridades:

1.  **Um início inspirador:** a primeira tela precisa convidar à criação
    e não mostrar um painel cheio de métricas.
2.  **Uma arquitetura curricular visual:** o Architect Canvas deve ser
    um dos elementos mais distintivos do produto.
3.  **Um Studio realmente confortável:** o conteúdo precisa ocupar o
    centro da experiência, com a IA aparecendo quando ajuda.

A inovação não virá de adicionar mais componentes, cores ou efeitos.
Virá de criar uma experiência em que cada etapa tenha uma linguagem
visual adequada, sem perder a unidade do produto.

**Primeira entrega de design recomendada:** produzir e aprovar três
telas de alta fidelidade, Workspace, Criar curso e Architect Canvas. Só
depois expandir o restante do sistema.

------------------------------------------------------------------------

## Proveniência e limites

Este plano considera os 13 mockups originais recuperados e as diretrizes
registradas no documento mestre do Neo Study. As telas e recursos
descritos como P1 ou P2 são propostas de evolução, não funcionalidades
já implementadas.

A paleta, tipografia, dimensões, arquitetura de navegação e componentes
são recomendações novas de UX/UI. Devem ser testados em protótipo com
usuários antes de serem tratados como especificação final de
desenvolvimento.
