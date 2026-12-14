## Objetivo
Criar um gerador de curso agentico, muito assertivo.
Que facilite a criação de conteudo para plataformas como udemy ou plataforma white label

## Fundacao 1.0
Iniciaremos usando chat + skill + ferramentas/scripts sem ainda ter uma interface. Apos ter todo modelo pronto iremos mover o processo para um interface de uma plicativo web

### 0 - Criamos uma pasta para o curso a ser criado
criamos uma pasta com {guid}-{nome-curso}
com essa estrutura inicial:
data/cursos: pasta que salva dados baixados de conteudo programatico dos cursos referencia
data/vaga: pasga que salva dados da vagas pesquisadas


### 1 - Pesquisa cursos/treinamentos existentes
- Inicialmente começamos com a pesquisa de cursos existentes:
`Pesquise cursos existentes de foward deployed engineer traga o link do que encontrar`

- Depois extraimos/baixamos o conteúdo programatico:
`extraia o contudo programatico de todas ou dos melhores mais conceiturados programas. como sabemos pode existir o conteudo programatico disponivel na pagina, ou pode ser necessario passar dados de email para baixar, para esses casos, me passe o linke que irei baixar caso vc não consiga`


### 2 - Pesquisa mercado de trabalhdo (opcional)
Se estamos estudando para cubri gaps de uma determinada vaga podemos pesquisar vagas existentes e extrair os requirimentos
2.1 - `Pesquise pelo menos 30 vagas existenes de `{palavra-chave}` no linkedin traga descricao da vaga e link`
2.2 - `navegue usando script playwright extraia a descricao das vagas e salve em {guid]-{palavra-chave}\data\vagas\{data-extracao}
2.3 - `Excelente crie um documento .md com todas vagas e descrições na integra + link` 


### 3 - Analise do perfil do Aluno
- inicialmente curriculo, notas com informações relevantes salvos em {curso}\data\aluno

## 4 - Analise e Criação de ementa/roadmap para o curso adaptado ao conhecimento previo do Aluno
- Crie um roadmap baseado nos programas que achou, pontue quantos programas tem o item assim podemos saber a relevancia. Inicialmente use somete como fonte os programas atuais

- com base nas vagas gere uma lista de requirimentos, também pontue quantas vezes cada um é solicitado nas vagas, assim podemos entenrde requisistos mais solicitados

- utilize os requisitos de vagas do mercado atual, para analisar se o roadmap está atendendo as necessidades do mercado, rankeie de 1 - 100% o quao bom é o plano atual, explique porque, depois traga uma analise completa e plano de ajuste.



## Quiz
sessão de perguntas e respostas

## Ia Avatar Videos
Crie avatar, ou clone um tutore real para apresentar oc curso

## Clone de voz
utilize sua propria voz para ler o curso

## Multi-format translation
traduzir curso criado em varias linguas


## Acesso Criador e aluno
Como criado acesso a criacao, edicao e publicacao, gerar arquivos prontos para udemy.
Como aluno acesso ao curso criado por meio de acesso concedido


## Decisões aprovadas — interface e kit do curso (2026-12-02)

Esta seção atualiza a sequência de entrega e detalha o kit com base nas decisões mais recentes do usuário. A Fundação 1.0 acima descreve a partida por chat/skills; a interface web agora pode evoluir progressivamente, começando pela feature 005, sem esperar concluir todas as etapas. Publicação/deploy continua separado.

### Pesquisa de vagas opcional

O usuário pode solicitar pesquisa de vagas para estudar requisitos do mercado. Essa pesquisa não é pré-requisito para organizar o kit ou criar a futura proposta de ementa/plano. Quando não realizada, a análise de mercado fica explicitamente ausente; não deve ser inventada ou substituir fontes curriculares.

### Perfil do aluno — futuro

Prever no onboarding uma forma de fornecer o currículo do usuário e, depois, analisar seu perfil e conhecimento prévio. Isso será especificado posteriormente; não integra a 005 nem bloqueia começar um programa sem currículo.

### Composição do kit do curso

O kit é um acervo construído continuamente no programa, composto por:

- **Insumos/arquivos brutos do usuário:** materiais incluídos inicialmente ou durante o trabalho.
- **Insumos de pesquisa de cursos:** fontes e arquivos obtidos quando o usuário pede pesquisa de cursos existentes.
- **Insumos de vagas:** descrições e fontes obtidas em pesquisas opcionais de vagas.
- **Insumos bibliográficos:** arquivos de bibliografia efetivamente fornecidos ou obtidos.

Originais e proveniência permanecem preservados; resumos e análises são derivados. Um material pode ter mais de um vínculo sem exigir duplicação do arquivo.

### Bibliografia — futuro

O usuário pode pedir ao agente recomendações de livros ou sugerir títulos para avaliação justificada de pertinência. Uma referência pode ser apenas indicação de leitura, sem arquivo. Quando houver PDF ou EPUB, o arquivo também é insumo bibliográfico vinculado à referência. Indicação, arquivo disponível e conteúdo efetivamente analisado são situações distintas; sem leitura não se deve afirmar análise integral.

### Análises — futuro

- **Análise de mercado:** consolidar requisitos e frequências nas vagas, com fontes e amostra. Só se aplica quando houver pesquisa/insumos de vagas.
- **Análise de cursos:** analisar os insumos para propor ementa e plano estruturado, indicando fontes e frequência dos tópicos nos programas de referência.
- A análise de cursos pode utilizar a análise de requisitos de vagas para melhorar a cobertura, sem tornar a pesquisa de vagas obrigatória.
- Bibliografia e, quando disponível, perfil do aluno podem complementar o plano, com contribuições identificadas.

### Limites da feature 005

A 005 entrega landing, login Google, programas privados e Research Kit: texto, arquivos PDF/DOCX/TXT/Markdown/XLSX e URLs, análise contextual dos anexos, pesquisa e coleta curricular, revisão de fontes/lacunas, seleção de referências, complemento manual e novas buscas no mesmo programa. O acervo já começa a compor o kit.

Pesquisa de vagas, onboarding com currículo, gestão/recomendação bibliográfica (incluindo EPUB), análise de mercado e geração de ementa/plano ficam para especificações posteriores. A avaliação da qualidade de uma coleta não equivale à análise curricular que propõe o plano. PDFs continuam aceitos como contexto na 005, sem implementar gestão bibliográfica.

Na navegação, Research Kit é atual; vagas são opcionais e futuras; consolidação/análises do kit são futuras. O kit não é apenas um currículo final ou um arquivo gerado no término. Acesso do aluno, publicação e exportação permanecem na visão futura do produto.

### Perfil do Aluno
descreve curriculo do aluno para o curso a ser criado.