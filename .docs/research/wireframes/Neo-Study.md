# Neo Study

**Documento mestre de produto, experiência, arquitetura técnica e monetização**  
Versão 1.0 | Consolidação da conversa de 8 de dezembro de 2026  
Estado: concepção de produto e planejamento do MVP, sem implementação validada.

## 0. Como interpretar este documento

Este documento consolida as definições discutidas e aprovadas em conversa, propostas técnicas e comerciais e os wireframes recuperados. Não é uma transcrição literal nem uma especificação de software já implementado. As informações recuperadas sobre as primeiras etapas foram sintetizadas com base no contexto disponível.

- **Diretriz acordada:** visão, cinco módulos de produto, workflow conversacional, biblioteca compartilhada, especialização dos agentes, prioridade prática, preferência visual minimalista e premium, monetização por créditos e registro de consumo desde o MVP.
- **Proposta recomendada:** tecnologias específicas, desenho de infraestrutura, detalhamento de serviços, regras de implementação e modelo comercial híbrido. A recepção foi positiva, mas não representa contratação de serviços nem aprovação de todos os detalhes.
- **Ilustração:** valores em créditos, carga horária, dados de cursos, referências, vagas, repositórios e métricas exibidos nos mockups.
- **Pendente:** preços finais, requisitos legais, capacidade, testes, integrações, critérios de publicação e decisões comerciais.

O pacote inclui as imagens originais em `wireframes/`. Abra o Markdown com um visualizador compatível, mantendo essa pasta ao lado do arquivo. Diagramas Mermaid são opcionais; o texto explica os mesmos fluxos.

## 1. Visão do produto

O Neo Study será um ecossistema de criação, personalização, consumo e publicação de conhecimento com inteligência artificial. A proposta é transformar uma intenção de aprendizagem ou um conjunto de referências em um curso estruturado, contextualizado, atualizado, com prática e avaliação de competências.

O produto atende tanto quem quer estudar um tema para desenvolver habilidades profissionais quanto quem quer criar, distribuir ou comercializar cursos. Uma pessoa pode começar descrevendo um objetivo, enviando uma ementa, currículo, PDF, livro ou link; a plataforma investiga necessidades, pesquisa referências, identifica lacunas, propõe um currículo e ajuda a produzir cada capítulo.

O diferencial não é simplesmente gerar texto ou emitir certificados: é organizar um processo de desenvolvimento educacional com evidências, controle humano, produção modular e comprovação da capacidade de executar, explicar, corrigir e defender o conhecimento aprendido.

### 1.1 Públicos e casos de uso

- Estudante autodidata ou profissional em transição de carreira: curso personalizado conforme seu conhecimento prévio e objetivo profissional.
- Professor, instrutor e criador: desenvolvimento de cursos para um público definido, com materiais didáticos, atividades e avaliações.
- Organizações e equipes: capacitação baseada em competências e lacunas profissionais; plano coletivo é uma possibilidade futura.
- Criador comercial: publicação na Neo Academy ou exportação de materiais; distribuição por plataformas externas, como Udemy, é hipótese a investigar, sem parceria ou integração confirmada.

### 1.2 Princípios de produto

1. Conversar naturalmente com agentes em vez de preencher formulários extensos.
2. Estruturar e preservar os resultados dessas conversas no sistema.
3. Usar referências pesquisáveis, rastreáveis e verificáveis.
4. Oferecer diferentes profundidades, como introdutória, intermediária e avançada, conforme o perfil.
5. Manter revisão humana em decisões críticas, liberdade para editar e controle de versões.
6. Priorizar aplicação prática e medir competências, não apenas consumo de conteúdo.
7. Adotar interface minimalista, premium e com divulgação progressiva de informações.
8. Informar o consumo de créditos antes de executar tarefas cobradas.

## 2. Ecossistema e módulos

| Módulo | Responsabilidade | Principais entregas |
|---|---|---|
| **Neo Research** | Pesquisa, curadoria e análise de mercado | Ementas externas, vagas, bibliografia, tendências, lacunas e fontes rastreáveis |
| **Neo Architect** | Contextualização e arquitetura curricular | Perfil, objetivos, estratégia pedagógica, matriz de competências, ementa e especificação de capítulos |
| **Neo Studio** | Produção e revisão de capítulos | Conteúdo teórico, práticas, materiais multimídia, versões e validação |
| **Neo Lab** | Desenvolvimento e demonstração de competências | Exercícios, laboratórios, projetos, testes, integração GitHub e avaliação |
| **Neo Academy** | Experiência do estudante e distribuição | Estudo, tutoria, progresso, publicação e possível marketplace/exportação |

Componentes internos adicionais: **Neo Orchestrator** (coordenação), **Neo Quality** (validação), **Neo Knowledge Base** (memória compartilhada) e **Neo Billing** (créditos e custos). Eles não precisam aparecer como novos módulos na navegação principal.

## 3. Arquitetura pedagógica

A estrutura deve ser orientada a competências e objetivos de aprendizagem mensuráveis. A divisão de referência discutida para cursos técnicos é:

| Componente | Proporção de referência |
|---|---:|
| Teoria | 25% |
| Exercícios e laboratórios | 35% |
| Projetos práticos | 40% |
| Total | 100% |

Portanto, teoria representa 25% e prática 75%. Trata-se de uma diretriz configurável conforme o tipo de curso, e não de uma regra universal. A unidade de medição deve ser definida (por exemplo, carga horária planejada), evitando confundir proporção de tempo com quantidade de capítulos.

### 3.1 Hierarquia educacional

Curso → módulos → capítulos → aulas/unidades → atividades e avaliações.

Cada unidade deve relacionar objetivos, pré-requisitos, competências, conteúdos, referências, profundidade, carga horária prevista e critérios de avaliação. A matriz de competências permite verificar cobertura e progressão, relacionando evidências de aprendizagem a exercícios e projetos. O aluno deve poder acompanhar competências demonstradas e pontos a reforçar.

### 3.2 Personalização

Definir o público é obrigatório no fluxo proposto; enviar currículo não é. O agente pode obter informações por entrevista, currículo autorizado ou descrição manual do público. Identificar nível atual, lacunas, objetivos, disponibilidade e experiência. Para um curso voltado ao próprio usuário, considerar seu perfil individual; para publicação, considerar o público coletivo. Evitar tratar inferências do agente como fatos confirmados: permitir edição e aprovação do contexto.

## 4. Workflow de criação de cursos

A primeira tela recebe a intenção e referências. Em seguida, o usuário entra no planejamento guiado. O chat mantém continuidade, mas os resultados são estruturados e persistidos. As etapas opcionais podem ser puladas com indicação do impacto. O software controla dependências e aprovações; o agente não decide sozinho que uma etapa está completa.

| Etapa | Caráter proposto | Saída |
|---|---|---|
| 1. Entendimento inicial | Obrigatória | Briefing e referências iniciais |
| 2. Perfil do público ou aluno | Obrigatória | Contexto validável, obtido via entrevista, currículo ou descrição |
| 3. Pesquisa de cursos existentes | Opcional | Ementas externas, tópicos e comparativos |
| 4. Pesquisa de vagas e mercado | Opcional | Competências profissionais demandadas e evidências |
| 5. Análise de lacunas | Condicional às fontes e objetivos; recomendada | Gaps e oportunidades, com limitações explícitas |
| 6. Estratégia pedagógica | Obrigatória | Nível, objetivos, horas, distribuição teoria/prática |
| 7. Ementa e aprovação | Obrigatória | Currículo versionado, especificação dos capítulos |
| 8. Produção modular | Conforme escopo | Conteúdos, práticas e formatos derivados |
| 9. Validação | Antes da disponibilização | Revisões, testes e aprovação humana |
| 10. Estudo/publicação | Conforme finalidade | Curso disponível ao usuário ou público autorizado |

```mermaid
flowchart TD
    A[Ideia e referências] --> B[Entrevista e perfil]
    B --> C{Pesquisa externa selecionada?}
    C -->|Sim| D[Pesquisa de cursos e/ou vagas e bibliografia]
    C -->|Não| E[Contexto e fontes disponíveis]
    D --> F[Curadoria e análise de lacunas]
    E --> F
    F --> G[Estratégia pedagógica]
    G --> H[Ementa e matriz de competências]
    H --> I{Aprovação humana}
    I -->|Revisar| H
    I -->|Aprovar| J[Produção de capítulos]
    J --> K[Validação pedagógica e técnica]
    K --> L{Aprovação para disponibilizar}
    L -->|Revisar| J
    L -->|Aprovar| M[Neo Academy / estudo ou publicação]
```

### 4.1 Estados e navegação

Cada etapa pode estar não iniciada, em execução, aguardando usuário, concluída, pulada, com falha ou desatualizada. O progresso deve ser salvo e retomável. Alterar o público, uma fonte ou objetivos pode invalidar resultados dependentes, sem apagar versões aprovadas. Indicar o impacto e permitir revisão. A lista de etapas e o painel de contexto devem ser acessíveis, mas recolhíveis conforme o momento.

### 4.2 Exemplo condutor: Forward Deployed Engineering (FDE)

O usuário quer um curso alinhado às demandas profissionais de Forward Deployed Engineering. O agente entrevista sobre objetivos e experiência, pesquisa ementas e anúncios de vagas, organiza evidências de habilidades, compara o que é ensinado com o que é solicitado no mercado, propõe uma matriz de competências e uma ementa. O exemplo é conceitual: não há nesta consolidação uma pesquisa real de vagas, instituições ou demanda quantitativa. O sistema deve comunicar essa diferença.

## 5. Neo Research: pesquisa e curadoria

### 5.1 Pesquisa educacional

A partir de tema, público e profundidade, buscar ementas, descrições de cursos, materiais acadêmicos e documentação relevante. Se o agente encontrar cinco cursos, por exemplo, deve preservar a origem e o material disponível, não apenas devolver um resumo da pesquisa. Comparar objetivos, tópicos, sequência, requisitos e abordagens práticas; evitar copiar uma ementa protegida como curso próprio.

### 5.2 Pesquisa profissional

Pesquisar vagas relacionadas ao objetivo do curso, extrair requisitos e competências, identificar recorrências, níveis de experiência e diferenças de contexto. A pesquisa deve ser opcional, principalmente para cursos não profissionais. Registrar data, critérios e escopo; evitar generalizar a amostra para o mercado inteiro ou contar anúncios duplicados como demandas independentes. Distinguir competência expressamente citada de interpretação da IA.

### 5.3 Análise de gaps

Cruzar perfil do aluno ou público, ementas externas, fontes técnicas e requisitos profissionais. Identificar temas cobertos, lacunas, redundâncias, oportunidades e prioridades. Cada recomendação deve ter justificativa, evidência quando disponível e indicação de confiança/limitações. Se não houver fontes suficientes, mostrar a lacuna de evidência, não inventar demanda. A decisão de incorporar um tópico permanece com o criador.

### 5.4 Curadoria

A tela de pesquisa permite buscar, filtrar categorias, abrir originais/texto extraído, aprovar, descartar, priorizar, adicionar manualmente e pedir novas pesquisas ao agente. A biblioteca continua acessível depois da etapa de planejamento. Descartar uma fonte significa removê-la do conjunto ativo, com política de retenção a definir; não equivale necessariamente a apagá-la fisicamente.

## 6. Biblioteca de Referências: memória intelectual do curso

O NotebookLM foi citado apenas como exemplo de trabalhar com fontes. O Neo Study terá identidade própria e arquitetura orientada especificamente à criação e ao desenvolvimento educacional.

### 6.1 Conteúdos e armazenamento

Categorias: ementas de cursos, vagas, livros, artigos, sites, documentação técnica, vídeos, arquivos enviados e outros materiais autorizados. Para cada fonte, preservar quando disponível e permitido:

- Título, autor/instituição, categoria, URL de origem, data de publicação se conhecida e data de coleta.
- Documento original ou referência de acesso, texto extraído pesquisável, formato e estado de processamento.
- Resumo identificado como produzido por IA, tópicos e competências extraídos, evidências e localizadores (página, seção, trecho ou timestamp).
- Relação com curso, módulos, capítulos e objetivos; prioridade, aprovação, versão e restrições de uso.

O usuário pode consultar originais e textos extraídos, pesquisar dentro de documentos, conversar com fontes, compará-las, detectar contradições, apontar insuficiências e pedir nova pesquisa. Em materiais não acessíveis ou cuja reprodução não seja permitida, armazenar apenas metadados e conteúdos autorizados. Não contornar paywalls ou restrições de acesso.

### 6.2 RAG e rastreabilidade

Proposta: armazenamento de objetos para originais, PostgreSQL para metadados, texto e relações e pgvector para embeddings, combinando busca lexical e semântica. Pipeline sugerido: coleta → validação de formato e segurança → extração → segmentação com localizadores → indexação → curadoria → recuperação contextual → geração com referências.

Não criar bases independentes para cada agente. Todos usam uma base compartilhada por curso, com filtros de autorização, versão, escopo e relevância. O capítulo recebe apenas as fontes necessárias, além do contexto pedagógico. Permitir ao professor incluir, excluir ou priorizar fontes específicas. Manter citação vinculada à versão da fonte e indicar capítulos potencialmente impactados por alterações.

A rastreabilidade curricular responde por que um tópico foi incluído: necessidade do aluno, evidência de mercado, referência educacional ou decisão editorial explícita. A IA não deve fabricar citações ou apresentar paráfrases como texto literal. O documento original e interpretações precisam permanecer distintos.

### 6.3 Camadas de contexto

| Camada | Conteúdo |
|---|---|
| Global do curso | Público, objetivos, estratégia, ementa aprovada, competências, preferências |
| Conhecimento compartilhado | Documentos, trechos, referências e relações |
| Capítulo | Objetivos, pré-requisitos, tópicos, fontes selecionadas, critérios e versões |
| Tarefa | Instrução específica, resultado esperado, ferramentas e limites |

Não transferir todo o histórico a cada agente; recuperar contexto relevante, registrar IDs e versões usados, preservar decisões estruturadas e reduzir duplicação e custos.

## 7. Neo Architect: arquitetura curricular

Após pesquisa e gaps, o agente especializado gera a estrutura do curso, não as aulas completas. O editor permite revisar e reorganizar a hierarquia de módulos, capítulos e aulas, adicionar/excluir unidades e editar detalhes. Indicadores de carga horária, cobertura de competências e distribuição pedagógica devem ficar disponíveis sem poluir a tela.

### 7.1 Especificação de capítulo

Cada capítulo nasce com título, posição, objetivos mensuráveis, tópicos, pré-requisitos, nível, carga horária estimada, competências, referências e evidências, exercícios e projetos previstos, dependências e orientações ao agente produtor. O agente curricular pode alterar uma unidade ou a estrutura global. Deve sinalizar dependências, sobreposição e lacunas de cobertura.

### 7.2 Aprovação e versionamento

Salvar versões comparáveis da ementa, permitir editar manualmente e propor mudanças via agente. Após aprovação explícita, iniciar produção do curso e criar ambientes individuais de capítulo no Neo Studio. Alterações posteriores devem indicar quais conteúdos e avaliações precisam de revisão. Não sobrescrever silenciosamente trabalho aprovado.

## 8. Neo Studio: produção dos capítulos

O Studio é um editor de documentos premium, não um dashboard administrativo. A interface central deve priorizar o trabalho atual. Navegação, biblioteca e agente contextual podem ser abertos quando necessários e recolhidos para foco total.

### 8.1 Aba Conteúdo

Editor rico para estruturar a teoria, exemplos e explicações. O agente herda o contexto global, a especificação do capítulo e fontes selecionadas. Pode gerar rascunhos, revisar, explicar, aprofundar, sugerir exemplos e inserir citações verificáveis. O professor aceita, edita ou rejeita sugestões. Referências abrem em painel sob demanda. Manter histórico de versões e separar geração de publicação.

### 8.2 Aba Prática

Ambiente de autoria de exercícios, laboratórios e projetos, ligado ao Neo Lab. Editor central para instruções/código, testes e competências avaliadas. O agente ajuda a criar enunciados, dicas graduais e casos de teste. É importante distinguir a visão do autor (configuração e testes) da visão do aluno (resolução sem exposição de testes ocultos ou gabaritos). Feedback deve explicar falhas e orientar o raciocínio sem entregar automaticamente a solução.

### 8.3 Aba Multimídia

Derivar slides, materiais, narrações (TTS) e videoaulas do conteúdo canônico do capítulo. Avatares e voz personalizada são possibilidades opcionais, não requisitos do primeiro MVP. Clonagem de voz ou imagem exige consentimento específico e direitos de uso. Separar conhecimento pedagógico de formatos de apresentação para que alterações de conteúdo possam indicar quais mídias estão desatualizadas. Geração e regeneração devem respeitar orçamento e validação humana.

### 8.4 Aba Validação

Revisar consistência técnica, cobertura de objetivos, coerência pedagógica, fontes, citações e alinhamento entre teoria, prática e avaliação. Usar ferramentas objetivas sempre que aplicáveis. Indicar problemas por gravidade e permitir correção e reavaliação. Validar capítulos individualmente e a coerência do curso completo.

## 9. Neo Lab: prática e avaliação de competências

### 9.1 Exercícios interativos

Inspirado na experiência de plataformas de exercícios de programação, sem limitar o produto a algoritmos. Gerar atividades ligadas aos tópicos estudados, dificuldade progressiva, editor de código, testes automatizados, dicas graduais e avaliação por IA. Priorizar o processo de aprendizagem. Começar com poucas linguagens e ambientes limitados; não aceitar execução arbitrária no backend principal.

### 9.2 Laboratórios

Ambientes preparados para situações profissionais, por exemplo SQL, Python, bancos de dados, Docker ou pipelines de dados em um curso de Data Engineering. A amplitude dos ambientes é visão de produto, não escopo garantido do MVP. Cada laboratório define recursos, limites, duração, instruções e critérios de conclusão. Execução isolada, sem credenciais internas, com controle de rede, CPU, memória, armazenamento e tempo.

### 9.3 Projetos profissionais e GitHub

Projetos progressivamente mais complexos, com descrição do desafio, requisitos, competências, etapas de preparação, implementação, testes e entrega. Conexão GitHub mediante autorização; iniciar com permissões somente leitura e acesso limitado aos repositórios selecionados. Visualizar arquivos, branches, commits e pull requests conforme permissões. Avaliar organização, arquitetura, documentação, testes, segurança, requisitos e boas práticas.

Combinar testes automatizados e análise estática com avaliação qualitativa por IA. Não tratar julgamento de modelo como prova objetiva. Registrar versão/commit analisado, resultados, critérios e limitações. Executar verificações em ambiente isolado; nunca executar código de repositório diretamente no servidor da aplicação.

### 9.4 Avaliação e banca virtual

Rubrica por competência com evidências de exercícios e projetos. Uma futura tela de avaliação apresenta resultados dos testes, qualidade, riscos, pontos fortes, melhorias e evidência por competência. Agente entrevistador realiza banca virtual e pergunta ao aluno sobre decisões técnicas e alternativas, verificando compreensão mesmo quando ele usou IA para desenvolver o projeto. Não confundir essa avaliação com garantia de autoria ou certificação profissional reconhecida. Permitir contestação e revisão humana, conforme finalidade.

## 10. Neo Academy: estudo e publicação

Ambiente de consumo de cursos, tutor contextual, acompanhamento de progresso, atividades e competências demonstradas. Permitir estudo privado e publicação de cursos conforme permissões. O tutor ajuda a compreender, praticar e revisar, sem antecipar gabaritos de avaliações quando inadequado.

Publicação na própria plataforma, marketplace e exportação de materiais são direções de produto. Integrações comerciais externas, inclusive Udemy, ainda precisam de validação de formato, regras, direitos e modelo financeiro. Certificados, se implementados, devem comunicar o que foi efetivamente avaliado; não prometer reconhecimento externo não confirmado.

## 11. Experiência do usuário e wireframes

Diretriz: estética premium e minimalista, inspirada na simplicidade de interfaces conversacionais e na organização de ferramentas de produtividade, sem reproduzir suas marcas. Tons neutros, acento roxo discreto, tipografia legível, bordas sutis, hierarquia clara, espaços amplos. Navegação e painéis recolhíveis; mostrar apenas as informações necessárias à tarefa atual. Desktop é o ponto de partida; responsividade, acessibilidade e navegação por teclado precisam ser detalhadas.

Os 13 mockups abaixo foram recuperados como arquivos originais de imagem. São estudos visuais estáticos, não protótipos funcionais. Nomes, números, referências, vagas, repositórios e textos de exemplo não são evidência de dados reais. Algumas telas antigas têm inconsistências de conteúdo ou excesso de informação; as diretrizes textuais mais recentes prevalecem.

### 11.1 Dashboard inicial

Atender quem cria e quem estuda. Busca global, Novo Curso, notificações e perfil; acesso aos cinco módulos, projetos recentes, trilhas de estudo, ações rápidas e próximos passos. O primeiro conceito escuro com roxo/azul foi considerado carregado; simplificar e priorizar ações reais do usuário.

![Dashboard inicial original](wireframes/01-dashboard.png)

### 11.2 Criar um curso

Pergunta central: Qual curso você deseja criar? Campo de conversa com o agente, anexos por seleção/arrastar e soltar, links como referências, uma ação principal para iniciar. Não exigir público, profundidade e pesquisa de uma vez. Estados: inicial vazio; anexos com cartões, remoção e processamento; envio e entrevista; validação do contexto editável. O mockup inicial tem painéis adicionais; na próxima revisão, recolhê-los por padrão.

![Criação do curso](wireframes/02-criacao-curso.png)

### 11.3 Planejamento guiado

Passar do briefing para etapas obrigatórias/opcionais, preservando o chat. Navegação de progresso à esquerda, conversa contextual ao centro, contexto do curso editável à direita. Primeiro passo após entendimento: perfil do público ou aluno via entrevista, currículo ou descrição. Permitir voltar, editar, salvar e pular etapas opcionais, com impacto informado.

![Planejamento e entrevista](wireframes/03-planejamento.png)

### 11.4 Neo Research: curadoria de referências

Busca, categorias, adicionar fonte, nova pesquisa, aprovar/descartar/priorizar. Visualização do original ou texto extraído sem perder o fluxo. Agente sugere buscas, não ocupa área permanente quando não necessário.

![Curadoria de referências](wireframes/04-curadoria.png)

### 11.5 Análise de lacunas

Comparar competências, temas cobertos, gaps, oportunidades e evidências. Permitir revisar a recomendação da IA e rastrear fontes. Indicadores do mockup são ilustrativos.

![Análise de gaps](wireframes/05-gaps.png)

Variantes originais recuperadas, úteis como registro da evolução visual (não são propostas simultâneas de layout):

![Variante pesquisa e lacunas](wireframes/06-pesquisa-gaps-variante.png)

![Variante referências e lacunas](wireframes/07-referencias-gaps-variante.png)

### 11.6 Neo Architect: ementa e estrutura

Árvore de módulos, capítulos e aulas; detalhamento central da unidade; agente curricular; indicadores compactos; versões e aprovação. A primeira versão tinha 60%/40%, incompatível com a diretriz; a versão seguinte foi solicitada com 25%/75%. O detalhamento da divisão prática continua 35% exercícios/labs e 40% projetos. Reduzir densidade dos painéis na próxima revisão.

![Ementa FDE, versão revisada](wireframes/08-ementa-fde.png)

![Ementa, versão histórica anterior](wireframes/09-ementa-anterior.png)

### 11.7 Neo Studio: capítulo em desenvolvimento

Editor central com título do curso, capítulo e status. Abas Conteúdo, Prática, Multimídia e Validação. Agente e biblioteca acessíveis por ação discreta e painel recolhível; lista de capítulos sob demanda. O primeiro conceito utiliza IA generativa como assunto de exemplo; o curso condutor do projeto continua FDE.

![Capítulo em desenvolvimento, conceito](wireframes/10-capitulo-conceito.png)

### 11.8 Aba Conteúdo

Escrita e revisão com citações; barra de edição discreta; contexto do capítulo, versões, referências e conversa com o agente. Foco no documento. Evitar misturar títulos de temas de exemplo diferentes na versão final.

![Editor de conteúdo](wireframes/11-studio-conteudo.png)

### 11.9 Aba Prática

Enunciado, editor de código, execução de testes, feedback, competências avaliadas e ação de ajuda contextual. Distinguir autoria e resolução. O wireframe não executa código.

![Workspace de prática](wireframes/12-studio-pratica.png)

### 11.10 Projetos e GitHub

Descrição do desafio, etapas de desenvolvimento e entrega, conexão autorizada com GitHub, visão do repositório e competências. A avaliação completa do projeto, com testes, análise estática, feedback e banca virtual, é o próximo wireframe sugerido e ainda não consta entre as imagens recuperadas.

![Projeto prático e GitHub](wireframes/13-projeto-github.png)

### 11.11 Próximas telas a detalhar

Avaliação de projeto e banca virtual; autoria multimídia; validação do capítulo/curso; experiência do aluno e tutor; publicação/marketplace; biblioteca de referências como área persistente; carteira de créditos, orçamento, histórico e recarga. Estas são extensões propostas, não wireframes já produzidos nesta consolidação.

## 12. Arquitetura multiagente

### 12.1 Modelo hierárquico com workflow determinístico

Diretriz acordada: o usuário percebe uma inteligência integrada, mas agentes especialistas executam tarefas específicas. O software controla etapas, permissões, dependências, limites, orçamento, aprovação humana, persistência e retomada. O agente coordenador interpreta a intenção e delega dentro de contratos permitidos; não deve substituir o controle determinístico do workflow nem conceder privilégios a outros agentes.

Não construir uma malha em que todos os agentes conversam livremente entre si. Isso aumenta custo, propagação de erros, conflitos e dificuldade de depuração. Usar comunicação mediada por resultados estruturados, tarefas e estado persistente.

```mermaid
flowchart TD
    U[Interface Neo Study] --> W[Motor de workflow e estado]
    W --> O[Neo Orchestrator]
    O --> R[Pesquisa e entrevista]
    O --> A[Arquitetura curricular e gaps]
    O --> S[Produção de conteúdo e multimídia]
    O --> L[Prática e projetos]
    O --> T[Tutoria]
    R --> K[Base de conhecimento compartilhada]
    A --> K
    S --> K
    L --> K
    T --> K
    R --> Q[Validação independente]
    A --> Q
    S --> Q
    L --> Q
    Q --> W
    W <--> B[Neo Billing e políticas]
    W <--> H[Aprovações humanas]
```

### 12.2 Catálogo de agentes

| Agente lógico | Responsabilidade | Resultado esperado |
|---|---|---|
| Orchestrator | Interpretar intenção e coordenar tarefas permitidas | Plano/delegação, resposta integrada |
| Interview | Entrevistar e estruturar perfil | Contexto validável |
| Research | Pesquisar cursos, vagas e referências | Evidências com origem e registros de fontes |
| Gap Analysis | Cruzar necessidades e evidências | Matriz de gaps priorizados |
| Architect | Construir e revisar estrutura | Ementa e especificações versionadas |
| Content | Produzir e revisar conteúdo | Rascunho de capítulo fundamentado |
| Practice | Criar exercícios, testes e laboratórios | Atividades e critérios de correção |
| Project | Elaborar e avaliar projetos | Desafio, rubrica e relatório |
| Multimedia | Derivar slides, áudio e vídeo | Artefatos vinculados à versão canônica |
| Quality | Validar técnica, pedagogia e fontes | Relatório de problemas e verificações |
| Tutor | Acompanhar estudante e sua aprendizagem | Orientação contextual e feedback |

Essas especializações não exigem modelos de IA ou servidores distintos. No MVP, agrupar capacidades em poucas implementações independentes, por exemplo, entrevista/pesquisa, currículo, conteúdo/prática e validação, mantendo contratos lógicos separados para expansão. Essa divisão inicial é uma recomendação de implementação, não uma quantidade final de agentes.

### 12.3 Contrato de tarefa (proposta técnica)

Cada execução deve possuir identificador, organização/usuário, curso, capítulo (quando aplicável), tipo de tarefa, versão de entrada, contexto recuperado, referência de instruções, ferramentas autorizadas, teto de custo, prazo/timeout, chave de idempotência, saída esperada e política de revisão. Salvar estados, logs de ferramentas, métricas de uso, artefatos e erros. Não incluir segredos ou informações desnecessárias no contexto.

Exemplo conceitual, não contrato de API implementado:

```json
{
  "task_type": "generate_chapter_draft",
  "course_id": "example_course",
  "chapter_id": "example_chapter",
  "curriculum_version": 3,
  "allowed_tools": ["retrieve_course_sources"],
  "requires_human_review": true,
  "credit_reservation": 40,
  "output_schema": "chapter_draft_v1"
}
```

### 12.4 Paralelismo, persistência e retomada

Depois de validar o perfil, pesquisa de ementas, vagas e bibliografia pode ocorrer em paralelo conforme opções selecionadas, com consolidação e análise posteriores. Depois de aprovar a ementa, executar instâncias de produção por capítulo, respeitando dependências e limites de concorrência. Capítulos independentes podem ser paralelos; capítulos que dependem de conteúdo anterior devem respeitar ordem ou usar especificações estáveis e revisão posterior.

Persistir checkpoints e versões. Interromper quando necessária decisão humana; retomar com contexto estruturado. Se tarefa falhar, usar política de tentativas limitadas, tratamento de erros e cancelamento; nunca entrar em loop ilimitado. O orquestrador não deve iniciar novas tarefas cobradas além do orçamento autorizado.

### 12.5 Validação independente e observabilidade

Combinar validação por regras, testes automatizados, verificação de citações, esquemas estruturados e revisão por agente com contexto apropriado. Revisão por outro modelo não substitui evidência objetiva ou humano. Registrar correlação entre workflow, execução, ferramenta, resultado, custo e versão. Acompanhar tempo, taxa de falha, retries, qualidade e custo por tarefa.

## 13. Infraestrutura recomendada para o MVP

### 13.1 Estratégia

Começar com monólito modular, componentes internos e workers genéricos compartilhados; não um servidor por agente. Cloud gerenciada para reduzir manutenção. Modelos de IA externos por API. Sem Kubernetes, GPU própria ou banco vetorial separado inicialmente. Arquitetura preparada para escalar workers e separar serviços quando métricas justificarem.

```mermaid
flowchart TD
    U[Usuário] --> V[Vercel: Next.js]
    V --> API[Railway: FastAPI]
    API --> DB[Supabase: PostgreSQL, pgvector, Auth e Storage]
    API --> Q[Redis e fila]
    Q --> W[Workers compartilhados: LangGraph]
    W --> DB
    W --> M[Gateway de modelos e pesquisa externa]
    W --> OBS[Observabilidade e consumo]
    W --> GH[GitHub autorizado]
    W --> SB[Sandbox externo isolado]
    API --> BILL[Neo Billing]
    BILL --> DB
```

### 13.2 Stack candidata

| Camada | Escolha proposta | Observação |
|---|---|---|
| Frontend | Next.js + TypeScript | Vercel; interface e streaming de respostas |
| UI | Tailwind CSS + shadcn/ui | Componentes acessíveis e consistentes |
| Backend | Python + FastAPI | API, autenticação/autorização, regras de negócio |
| Orquestração | LangGraph | Estado, checkpoints, fluxos e interrupções |
| Banco | PostgreSQL | Supabase gerenciado; dados transacionais e estado |
| Busca vetorial | pgvector | RAG no mesmo banco inicialmente |
| Auth | Supabase Auth | Validação de sessão e permissões por usuário/curso |
| Storage | Supabase Storage | Originais, mídias e artefatos; S3/MinIO como alternativas futuras |
| Tarefas | Celery + Redis | Fila e workers; avaliar Temporal se durabilidade/complexidade justificar |
| Backend/worker hosting | Railway | Serviços separados por tipo de processo, não por agente |
| Observabilidade | Langfuse | Traces, avaliações e métricas; política de retenção/redação |
| Sandbox | E2B como candidato | Validar isolamento, linguagens e preço antes de integrar |
| CI/CD | GitHub Actions | Testes, migrações e deploy controlado |

A stack foi recomendada e bem recebida, sem prova de conceito ou testes de integração. Verificar documentação atual, limites, disponibilidade regional, custos, compatibilidade e requisitos de tratamento de dados antes de contratar. Não há integrações implementadas neste documento.

### 13.3 Operação técnica do MVP (detalhamento recomendado)

- Frontend recebe autenticação e chama backend; o backend revalida identidade e autorização. Não confiar em IDs vindos do cliente nem em controles de interface.
- Solicitações demoradas viram tarefas persistidas; a API retorna identificador e estado. UI acompanha progresso e permite retomada. Avaliar SSE para eventos de progresso e streaming, com reconexão e polling de fallback.
- Banco transacional é fonte de verdade para tarefas, aprovações e créditos. Redis pode coordenar fila/cache, mas não deve ser o único registro durável de saldo ou resultados.
- Workers executam tarefas idempotentes, com timeouts, retries limitados e política de falha definitiva. Controlar concorrência por curso/usuário e globalmente.
- Arquivos armazenados privadamente e acessados mediante autorização; URLs assinadas quando necessárias; limites de formato/tamanho e verificação de conteúdo.
- Ambientes de desenvolvimento, homologação e produção separados conforme maturidade; segredos gerenciados, migrações versionadas, backups e teste de restauração.
- Gateway de IA abstrai seleção de modelo, orçamento, telemetria e fornecedores; modelos econômicos para tarefas simples e modelos mais capazes quando necessários, sempre medindo qualidade.

### 13.4 Custos de infraestrutura discutidos

| Provedor/plano de referência | Valor mensal discutido |
|---|---:|
| Supabase Pro | US$ 25 |
| Railway Pro | US$ 20 |
| Vercel Pro | US$ 20 |
| Soma de referência | **US$ 65** |

Esses são valores de referência mencionados na conversa anterior, não uma nova cotação nem custo garantido. Os planos podem envolver uso incluído, cobrança por consumo, assentos, excedentes e impostos. Você deve verificar as tarifas vigentes e limites. Não estão incluídos IA, pesquisa web, geração de mídias, sandboxes, observabilidade adicional, transferência de dados, pagamentos, impostos, suporte ou trabalho operacional. Não converter para reais sem definir câmbio e encargos.

Alternativa discutida: VPS Hetzner, Docker Compose, 4 vCPUs e 8 GB de RAM, com preço de referência histórico de € 8,49/mês para CX33 (sem impostos e IPv4, conforme conversa). Não revalidado nesta consolidação. Menor custo nominal pode significar maior responsabilidade por segurança, atualizações, backup, disponibilidade e recuperação. A opção gerenciada permanece a recomendação inicial. Dimensionamento depende de usuários simultâneos, número/tamanho dos documentos, volume de cursos e capítulos, frequência das tarefas e carga de execução prática.

## 14. Modelo de dados conceitual (proposta de implementação)

Este detalhamento foi acrescentado para tornar a arquitetura acionável; nomes e relacionamentos ainda serão validados.

| Entidade | Finalidade |
|---|---|
| users, organizations, memberships | Identidade, organização e papéis |
| courses, course_context_versions | Curso e contexto global versionado |
| curriculum_versions, modules, chapters, lessons | Estrutura curricular e hierarquia |
| competencies, chapter_competencies | Matriz e cobertura |
| references, reference_versions, reference_chunks | Metadados, originais/texto, versões e índices |
| chapter_references, competency_evidence | Relações rastreáveis com fontes |
| chapter_artifacts, artifact_versions | Conteúdo canônico e formatos derivados |
| exercises, test_cases, projects, rubrics | Prática, testes, entregas esperadas e critérios |
| submissions, evaluation_runs, learner_progress | Resoluções, resultados e progresso |
| workflows, tasks, agent_runs, approvals | Orquestração, checkpoint, execução e supervisão |
| wallets, credit_ledger, reservations, price_versions | Carteiras, movimentos e reservas de créditos |
| usage_events, provider_costs, payment_events | Consumo real, custo e conciliação |

Aplicar integridade referencial, isolamento por organização/curso, versionamento e trilha de auditoria. A exclusão/retificação de dados pessoais deve respeitar políticas de retenção e dependências. Modelo não substitui schema SQL, migrações ou política de privacidade.

## 15. Segurança, privacidade e governança

- **Documentos não confiáveis:** PDFs, sites, currículos, vagas e repositórios podem conter instruções maliciosas. Tratá-los como dados de pesquisa; não autorizar ações, acesso a segredos ou mudança de políticas a partir de texto externo. Detectar e sinalizar tentativas de manipulação; não considerar detecção automática suficiente.
- **Permissões:** menor privilégio, isolamento de dados por usuário/organização, autorização no backend, filtros de acesso em consultas e RAG. Credenciais de provedores nunca no navegador nem no contexto dos agentes.
- **Ferramentas:** lista permitida por agente/tarefa, validação de argumentos e resultados, limites de rede e orçamento. Ações críticas com aprovação explícita. Prevenir acesso a URLs internas ou recursos privados no coletor web; limitar downloads e redirecionamentos.
- **Código de terceiros:** sandbox separado, efêmero, sem acesso ao banco/segredos, limites de recursos e rede; avaliar ameaças e isolamento do fornecedor. GitHub inicialmente somente leitura, escopo mínimo, revogação e auditoria.
- **Dados pessoais:** currículos, entrevistas, progresso e repositórios podem conter dados pessoais/confidenciais. Minimizar coleta, explicitar finalidades, acesso e retenção; revisar LGPD, contratos e transferências com fornecedores. Não pressupor que consentimento é a única base legal possível.
- **Direitos autorais e mídias:** manter proveniência, respeitar licenças e condições de acesso; autorização específica para clones de voz/imagem; procedimentos de remoção e reclamação para publicação.
- **Confiabilidade:** backups restauráveis, logs com redação de dados sensíveis, alertas de falha/abuso, limites de taxa, testes e recuperação. Auditoria de alterações e aprovações.

Esses controles são requisitos/propostas, não certificação de segurança ou conformidade. A implementação e a análise jurídica precisam ser verificadas.

## 16. Monetização e Neo Billing

### 16.1 Princípio acordado

Cobrar créditos por capacidade de produção e tarefas agênticas, em vez de expor tokens dos provedores ao usuário. O custo de operações varia com modelos, pesquisa, documentos, ferramentas, execução de código e multimídia. A UX mostra preço ou teto antes da tarefa, saldo disponível, orçamento estimado e consumo confirmado. Permitir criação gradual do curso ou aprovação de um orçamento maior.

### 16.2 Operações gratuitas e pagas

Navegar, consultar conteúdo/referências já armazenados, editar manualmente e acompanhar progresso não deveriam consumir créditos de IA. Isso não implica armazenamento ou tráfego ilimitados; definir limites de plano e política de retenção. Conversar com agente, pesquisar fontes, gerar/revisar conteúdo, exercícios, avaliações e mídias pode consumir créditos; informar antes. A entrevista inicial pode ser subsidiada como parte do teste gratuito, hipótese comercial a validar.

Tabela de valores puramente ilustrativos da conversa (não tabela de preços final):

| Operação | Créditos de exemplo |
|---|---:|
| Entrevista inicial | 5 |
| Pesquisa de ementas | 20 |
| Pesquisa de vagas | 30 |
| Análise de lacunas | 15 |
| Geração da ementa completa | 25 |
| Desenvolvimento de um capítulo | 40 |
| Geração de exercícios | 15 |
| Avaliação de projeto GitHub | 30 |
| Geração de videoaula | 100 |

Uma tarefa pode ter preço fixo por escopo ou variável com teto previamente autorizado. Definir unidades claras (por capítulo, pesquisa com limite de fontes, duração de vídeo, etc.). Alteração de escopo exige novo orçamento. Não cobrar duas vezes uma tarefa por falha de infraestrutura ou repetição automática.

### 16.3 Modelo híbrido sugerido

| Plano | Proposta |
|---|---|
| Free | Créditos iniciais e limites para experimentar |
| Pay as you go | Compra avulsa de créditos |
| Pro | Assinatura mensal com créditos incluídos e recargas |
| Teams | Créditos compartilhados, permissões e limites por equipe |
| Enterprise | Contratação personalizada, governança e condições específicas |

O usuário aprovou a direção geral de créditos e billing. A combinação de assinatura e créditos é recomendação comercial; preços, cotas, expiração, rollover, limites e condições ainda não definidos. Evitar cobrar para acessar conteúdo próprio já gerado sem política transparente.

### 16.4 Orçamento antes da produção

Exemplo ilustrativo, FDE com 12 capítulos e 60 horas:

| Etapa | Créditos |
|---|---:|
| Pesquisa e planejamento | 100 |
| Arquitetura curricular | 50 |
| Produção dos capítulos (12 × 40) | 480 |
| Exercícios e laboratórios | 180 |
| Projetos práticos | 90 |
| **Estimativa** | **900** |

É uma simulação agregada, não derivação completa da tabela anterior e não inclui necessariamente multimídia ou todas as avaliações. Não representa R$, US$ ou consumo real. Permitir incluir/excluir etapas, comparar estimativas, aprovar produção completa ou avançar por capítulo.

### 16.5 Arquitetura transacional do Neo Billing

Proposta de funcionamento:

1. Cotar tarefa com preço, escopo, versão da tabela de preços, validade e teto.
2. Usuário autoriza; verificar saldo e reservar créditos atomicamente antes de colocar na fila.
3. Worker executa com identificador único e limites. Registrar eventos de uso real por agente, modelo, ferramenta e tentativa.
4. Após conclusão válida, efetivar cobrança conforme contrato e liberar reserva excedente. Se falhar por responsabilidade do sistema, devolver/liberar créditos; custos do provedor podem ainda existir e devem ser registrados internamente.
5. Em cancelamentos, tarefas parciais e resultados rejeitados, aplicar política previamente comunicada. Não assumir cobrança parcial sem política definida.
6. Registrar saldo, histórico, recarga, reserva, consumo, devolução e ajustes num ledger auditável; conciliar com pagamentos e custos.

```mermaid
flowchart TD
    A[Cotação] --> B{Autorização e saldo suficiente?}
    B -->|Não| C[Não executar tarefa cobrada]
    B -->|Sim| D[Reservar créditos em transação]
    D --> E[Executar tarefa e medir custo real]
    E --> F{Resultado válido?}
    F -->|Sim| G[Efetivar consumo e liberar excedente]
    F -->|Falha do sistema| H[Liberar reserva ou devolver]
    F -->|Parcial ou cancelada| I[Aplicar política comunicada]
    G --> J[Ledger e conciliação]
    H --> J
    I --> J
```

Usar operações idempotentes, restrições de unicidade e transações para impedir cobrança duplicada, gasto simultâneo acima do saldo e inconsistência entre fila e reserva. Uma sugestão é usar outbox transacional ou processo de reconciliação entre banco e fila. Registrar webhooks de pagamento com assinatura e deduplicação; não creditar apenas com base em retorno do navegador. Gateway de pagamento ainda não escolhido.

### 16.6 Medição de custos e unit economics

Implementar Neo Billing desde o MVP, mesmo sem cobrança real, com créditos de teste e telemetria. Medir por tarefa, agente, curso, organização e versão do modelo:

- Tokens de entrada/saída, embeddings e consumo de APIs de modelos.
- Chamadas de pesquisa, processamento de arquivos, armazenamento e transferência atribuíveis.
- Tempo de sandbox, geração de mídia e demais ferramentas pagas.
- Falhas, retries, cancelamentos e tarefas subsidiadas.
- Créditos cotados, reservados, consumidos e devolvidos.

Custo variável = modelos + pesquisa + processamento atribuível + sandbox + mídia + demais custos variáveis. Separar custos fixos de infraestrutura e custos operacionais. Margem bruta estimada = (receita líquida atribuída - custo variável atribuível) / receita líquida atribuída, quando positiva. Para precificar, considerar variação de uso, percentis de custo, falhas, taxas de pagamento, impostos e suporte; calcular cenários e revisar a tabela de créditos com versionamento. Não escolher margem nem preço do crédito sem dados de pilotos. A contabilização fiscal/contábil de créditos vendidos e ainda não consumidos requer orientação especializada.

### 16.7 Experiência de billing a desenhar

Saldo discreto no topo; orçamento antes de iniciar tarefa; confirmação do escopo; histórico por curso/tarefa; recarga e planos; limites para equipes; mensagens de saldo insuficiente, reserva pendente, falha e devolução. Manter linguagem clara, sem cobrar por navegação passiva. O agente não deve ser capaz de modificar o ledger diretamente; apenas solicitar tarefas dentro das regras do software.

## 17. Roadmap recomendado

Não tentar implementar todos os módulos com todas as funcionalidades de uma vez. Validar primeiro a hipótese principal: a plataforma consegue criar cursos melhores e mais úteis usando contexto, referências e competências, com custo mensurável e experiência controlável?

| Fase | Escopo proposto | Critério de saída sugerido |
|---|---|---|
| 0. Fundação | Repositório, frontend/backend, Auth, dados, storage, jobs, logs, orçamento simulado | Criar curso privado e retomar tarefa persistida |
| 1. Planejamento | Chat/briefing, entrevista, fontes, pesquisa opcional, gaps, ementa, aprovação | Ementa rastreável e editável a partir de um caso piloto |
| 2. Studio | Capítulos, editor, RAG, citações, versionamento, validação | Produzir e revisar capítulos coerentes com ementa |
| 3. Prática | Exercícios, testes e sandbox limitado; projetos com GitHub somente leitura quando seguro | Avaliações com evidências e feedback reproduzível |
| 4. Comercial | Medir custos, validar preços, carteira real, pagamento e conciliação | Cobrança transparente, sem duplicação, com política de falhas |
| 5. Academy | Estudo, tutor, progresso, publicação controlada | Validar aprendizagem e fluxo de publicação |
| 6. Expansão | Multimídia avançada, banca, marketplace, equipes, integrações e escala | Demanda e economia unitária justificam investimento |

Instrumentação de billing começa na fase 0; comercialização real depende de validação. A ordem de Academy, mídia e GitHub pode ser ajustada conforme feedback. Para MVP estrito, priorizar planejamento → ementa → alguns capítulos com prática simples, em vez de marketplace, vídeo e laboratórios complexos desde o início. Escalar workers horizontalmente após medir gargalos; separar serviços especializados e considerar alta disponibilidade/Kubernetes apenas quando necessário.

## 18. Métricas e testes de aceitação sugeridos

| Dimensão | O que medir/testar |
|---|---|
| Ativação | Usuário chega do briefing à primeira ementa aprovada |
| Qualidade curricular | Cobertura de competências, redundância, fontes verificáveis |
| Produção | Capítulos aprovados, retrabalho, custo e duração por tarefa |
| Aprendizagem | Desempenho em exercícios/projetos e competências demonstradas |
| Experiência | Facilidade de editar, retomar, localizar fonte e entender cobrança |
| Confiabilidade | Falhas, retries, retomada após reinício, consistência de versões |
| Segurança | Isolamento entre usuários, permissões, documentos adversariais, sandbox |
| Billing | Reserva atômica, cobrança idempotente, falha e devolução, conciliação |
| Negócio | Conversão, retenção, gasto por curso e margem após custos reais |

Casos mínimos: criação sem arquivos; upload de múltiplos documentos; etapa opcional pulada; revisão de público invalidando resultados dependentes; fonte retirada de capítulo; aprovação de ementa; capítulo gerado com citação rastreável; tentativa de acesso a curso alheio; falha de tarefa reservada; duas tarefas simultâneas com saldo insuficiente; cancelamento/retomada; repositório não autorizado. Metas quantitativas ainda não estabelecidas.

## 19. Registro de decisões e pendências

### Diretrizes acordadas

- Cinco módulos de produto, workflow conversacional com etapas, ementa aprovada antes da produção e visão de criação, estudo e publicação.
- Biblioteca persistente e pesquisável por curso, compartilhada entre agentes, com fontes originais quando permitido e texto extraído, contexto por capítulo e rastreabilidade.
- Design premium minimalista, evitando sobrecarregar telas; corrigir proporção para 25% teoria/75% prática como referência configurável.
- Multiagentes hierárquicos especializados, workflow controlado pelo software, validação e supervisão humana.
- Monetização por créditos associados a tarefas, orçamento informado antes e medição desde o MVP.

### Recomendações técnicas bem recebidas, a validar

- Vercel + Railway + Supabase, Next.js, FastAPI, LangGraph e workers compartilhados; PostgreSQL/pgvector; fila Redis/Celery; observabilidade Langfuse; sandbox externo.
- Modelo comercial híbrido com compra avulsa, assinatura e planos coletivos; Neo Billing como componente interno.
- Divisão do MVP por fases, estrutura de dados e critérios de aceitação deste documento.

### Questões em aberto

- Qual segmento inicial (autodidata, criadores ou equipes), escopo mínimo e curso piloto definitivo?
- Quantidade de usuários/cursos simultâneos, tamanho dos documentos e estimativas de custo por tarefa.
- Provedores/modelos de IA, pesquisa web, extração, multimídia, sandbox e gateway de pagamentos.
- Escolha final de armazenamento, políticas de backup, disponibilidade, residência de dados e segurança.
- Precificação em dinheiro, valor do crédito, limites, recargas, expiração, devoluções, regras de cancelamento, impostos e termos.
- Direitos autorais, privacidade/LGPD, publicação, integração GitHub, exportação e possíveis parcerias comerciais.
- Rubricas, métricas pedagógicas, validação de qualidade, certificação e revisão humana.
- Refinamento visual, mobile, acessibilidade, wireframes de avaliação, multimídia, Academy e Billing.

## 20. Próximo passo recomendado

Converter esta consolidação em backlog técnico e especificações de implementação. Começar por um protótipo navegável das telas essenciais, modelo de dados, contrato de tarefas, workflow de criação de curso e mecanismo de créditos simulados. Executar um piloto FDE ponta a ponta, registrando fontes, custos e resultados. Só depois calibrar o escopo comercial e expandir Neo Lab/Academy.

---

**Nota de proveniência:** consolidação das conversas disponíveis sobre o Neo Study em 8/12/2026, incluindo recuperação de 13 imagens originais. Não foi possível recuperar uma transcrição literal integral de toda a primeira discussão nem um documento textual anterior completo; o conteúdo inicial foi sintetizado a partir do contexto recuperado. Os detalhes de implementação, segurança, modelo de dados, métricas e roadmap foram organizados e ampliados como recomendações explícitas, não como decisões já homologadas. Valores de infraestrutura são os mencionados na conversa, não foram recotados neste trabalho. Nenhuma referência ou vaga de exemplo dos wireframes foi verificada como real.
