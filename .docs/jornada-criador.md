# Jornada do criador — experiência desejada

Data: 2026-12-03
Status: Jornada consolidada após entrevista — pronta para revisão de produto.
Origem: relato do criador nesta conversa.
Escopo: visão do uso comum do produto completo; não amplia automaticamente a feature 005 nem aceita as ADRs propostas.

## Propósito

Permitir que um criador transforme sua intenção e seus materiais em um curso estruturado, apoiado por pesquisa verificável e desenvolvido aula a aula com assistência de IA.

O resultado da fase de planejamento é uma estrutura curricular e um contexto de produção detalhado por seção/aula. O conteúdo final das aulas será produzido depois, no editor, com o criador.

## Vocabulário

- **Curso/treinamento em criação:** projeto do criador na plataforma, com identidade, histórico, materiais e workflow.
- **Programa de referência:** curso existente encontrado na pesquisa. Não é o curso que o criador está produzindo.
- **Kit do curso:** acervo contínuo de insumos, bibliografia e análises, conforme o plano mestre.
- **Estrutura curricular:** organização proposta do curso, com seções e aulas.
- **Contexto de produção da aula:** especificação detalhada do que deve ser desenvolvido, acompanhada de prompt e referências. Não equivale ao conteúdo final.

Hierarquia aprovada: **Curso → Seções → Aulas**. “Capítulo” foi usado no relato inicial como sinônimo de aula, sem nível adicional. Cada aula reúne plano, texto, materiais e agente.

## Visão resumida

**Entrar → Criar curso e anexar materiais → Esclarecer e aprovar a definição → Pesquisar cursos e selecionar referências, se desejado → Pesquisar vagas, se desejado → Analisar insumos → Aprovar estrutura e planos de aula → Produzir e aprovar aulas → Revisar e aprovar o curso.**

Bibliografia pode entrar desde os insumos. Consumo do agente depende de limite de créditos aprovado. A audiência e o objetivo ficam fixos ao aprovar a definição; a estrutura pode evoluir com análise de impacto.

| Marco | Entrega para o criador | Decisão do criador |
| --- | --- | --- |
| Definição | Resumo de audiência, objetivo, nível e restrições | Aprovar e travar audiência/objetivo. |
| Referências, quando pesquisadas | Programas, arquivos obtidos, qualidade e lacunas | Escolher o que manter e apagar descartados; pode continuar com lacunas explícitas. |
| Estrutura curricular | Seções/aulas e planos detalhados, sem conteúdo final gerado | Aprovar a estrutura e editar quando necessário. |
| Aula | Texto e materiais desenvolvidos com assistência, mais verificação do plano | Aprovar a aula como pronta. |
| Curso | Conjunto revisado de estrutura e aulas | Aprovar o curso dentro da plataforma. |

## Jornada principal

### 1. Acesso e painel

Como criador, acesso a plataforma, faço login e entro no painel. Aciono “Criar curso/treinamento”.

A tela de criação oferece anexos e chat para descrever o que quero criar.

Exemplo: “Quero criar um curso de Forward Deployed Engineer”, acompanhado de arquivos que já possuo.

### 2. Esclarecimento do curso

O agente inicia um workflow passo a passo e conversa para esclarecer:

- O que é o curso e qual problema pretende resolver.
- Perfil do aluno/audiência.
- Objetivos e resultados esperados.
- Nível e conhecimentos prévios.
- Outros elementos necessários para orientar a pesquisa e o desenho curricular.

A definição deve ser recuperável e o agente apresenta um resumo para aprovação do criador antes de avançar. O criador aprova os marcos de definição do curso, referências selecionadas e estrutura curricular; dentro de cada etapa, o agente trabalha de forma autônoma. Ao aprovar a definição do curso, antes de iniciar a pesquisa, audiência e objetivo ficam travados. O criador informa restrições de duração, profundidade e formato; o agente propõe uma estrutura viável e aponta conflitos antes da aprovação, sem alterar audiência/objetivo travados para fazê-la caber. Como padrão editorial de planejamento, adotar média-alvo de 5 minutos por aula e até 10 minutos como referência; isso é preferência de produto, não afirmação de validade pedagógica universal. Conflitos entre duração, profundidade e objetivos devem ser apresentados ao criador.

Cada curso define sua audiência. Currículo individual é opcional para cursos personalizados; não se presume que o criador seja o aluno nem que sua formação descreva o público do curso.

### 3. Research de cursos

A pesquisa de cursos externos é opcional: o criador pode usar somente seus materiais. Quando solicitada, o agente pesquisa cursos relacionados na internet, obtém informações e baixa/salva os materiais disponíveis. Se não encontrar ementas úteis, o criador pode continuar após revisar as lacunas, sem indicação falsa de validação externa.

O criador revisa os programas de referência e escolhe o que manter por programa.

A seleção deve ficar distinguível dos estados de obtenção e qualidade: escolher um programa não comprova que sua ementa foi coletada. Originais, fontes e lacunas continuam visíveis.

Descartar um programa de referência significa apagar o curso de referência e seus arquivos associados do acervo daquele curso em criação, por decisão do criador. Não se trata apenas de ocultar ou arquivar. O trabalho já produzido é preservado; os trechos dependentes são marcados como sem fonte disponível e o impacto é apresentado para o criador decidir se refaz. A exclusão não provoca regeneração automática nem deve manter cópias disfarçadas dos arquivos apagados. Isso não autoriza apagar outros programas de aprendizagem, materiais independentes do usuário ou dados de outras contas.

### 4. Pesquisa de vagas — opcional

O agente pesquisa vagas relacionadas ao tema e salva os materiais obtidos.

O criador pode pular essa etapa. Não pesquisar vagas não impede continuar com os insumos disponíveis.

Não inventar análise de mercado quando vagas não tiverem sido pesquisadas ou fornecidas.

### 5. Fase analítica

O agente:

1. Analisa os insumos disponíveis e as informações fornecidas pelo criador, incluindo materiais de cursos quando essa pesquisa tiver sido feita.
2. Quando houver vagas, analisa suas descrições e extrai requisitos.
3. Combina as análises para propor o programa do novo curso, distinguindo o papel de cada fonte.

Seleção de referências, relevância dos requisitos e informações de audiência devem ficar rastreáveis. Quando houver cursos de referência, sua análise orienta uma proposta própria, com fontes identificadas.

Se um tópico necessário ao objetivo não tiver apoio nos insumos, o agente marca a lacuna e propõe buscar fontes ou receber material. Produzir conteúdo sem apoio nos insumos exige autorização explícita do criador e identificação dessa condição no resultado. Essa autorização não permite inventar referências ou apresentar o conteúdo como fundamentado em uma fonte não consultada.

Bibliografia é opcional desde os insumos e durante a pesquisa. O criador pode pedir recomendações ao agente ou sugerir livros para avaliação de pertinência. Indicações sem arquivo e arquivos efetivamente disponíveis são distinguíveis. Inclusões posteriores geram análise de impacto no plano; alterações decorrentes continuam sujeitas à aprovação do criador.

### 6. Proposta da estrutura do curso

A plataforma apresenta:

- Título.
- Visão geral.
- Descrição do curso.
- Informações do instrutor.
- Conteúdo organizado em seções e aulas.

O conteúdo final de cada aula ainda não é gerado nessa fase.

Cada aula guarda um plano editável com objetivos, pré-requisitos, tópicos, profundidade, exercícios/avaliação, referências precisas e critérios de pronto. Desse plano deriva o prompt detalhado que orienta a IA. A seção também conserva a descrição do que será desenvolvido e suas referências; o plano da aula não é substituído apenas por um prompt longo.

O criador pode reutilizar seu perfil como instrutor ou cadastrar outro instrutor no curso. A IA redige apenas com base nas informações fornecidas, sem inventar biografia ou credenciais. Dados pendentes do instrutor não bloqueiam a pesquisa.

A estrutura curricular precisa da aprovação do criador e poderá ser alterada: adicionar, excluir, mover, dividir e unir aulas. O sistema mostra o impacto e propõe ajustes no plano e no conteúdo; alterações feitas pela IA só são aplicadas com aprovação do criador, preservando versões anteriores. Audiência e objetivo permanecem travados desde a aprovação da definição, antes da pesquisa.

### 7. Produção de cada aula

Na primeira abertura, a aula apresenta plano e contexto visíveis e texto vazio. O criador pode escrever manualmente ou pedir a primeira geração com consumo autorizado; abrir o editor ou aprovar a estrutura não dispara geração automática.

O assistente de IA dispõe da definição e estrutura do curso, plano e fontes da aula e contexto relevante das outras aulas. Isso orienta o que ensinar, a profundidade e os pré-requisitos, reduzindo repetição e contradições. O agente aponta conflitos e só altera outras aulas com aprovação do criador.

Cada aula possui texto e acesso ao agente para desenvolver e aprofundar seu conteúdo. A produção acontece com o criador no editor; não se presume geração integral automática ao aprovar a estrutura.

A plataforma oferece texto/roteiro, slides e narração para montar a aula e permite anexar vídeo produzido fora. Geração audiovisual completa fica para depois. O usuário poderá desenvolver mais o conteúdo com o agente em cada aula.

Capítulo e aula representam a mesma unidade; o termo de interface é aula. O contexto das outras aulas é utilizado quando relevante, sem significar autorização para reescrevê-las.

### Aprovação da aula

A IA verifica o atendimento ao plano e aponta lacunas. O criador decide e aprova quando a aula está pronta. Texto é obrigatório; slides, narração e vídeo são opcionais conforme o formato. Geração concluída e aprovação do criador são estados diferentes.

### 8. Autorização de consumo

Antes de executar uma etapa ou pedido de geração com consumo, a plataforma apresenta a estimativa e pede aprovação de um limite de créditos. O agente pode agir dentro desse limite; ao atingi-lo, deve parar e solicitar ampliação. Isso vale também para os aprofundamentos solicitados no editor da aula.

### 9. Revisão e aprovação do curso

Depois de desenvolver as aulas, o criador revisa o conjunto e aprova o curso dentro da plataforma. Essa aprovação é distinta da aprovação inicial da estrutura e da conclusão de uma execução do agente.

A jornada comum descrita aqui termina com o curso revisado e aprovado pelo criador. Exportação, publicação e acesso dos alunos terão jornadas próprias; aprovar o curso não o publica automaticamente.

## Restrições e decisões já confirmadas

- O criador é quem usa créditos; as contas de API são da plataforma.
- O agente atua autonomamente dentro das etapas; o criador aprova definição do curso, referências selecionadas e estrutura curricular.
- A audiência é definida por curso; currículo individual é opcional para personalização.
- Descartar um curso de referência implica apagá-lo com seus arquivos associados; trabalho já produzido é preservado e trechos dependentes ficam marcados como sem fonte disponível, com impacto apresentado para decisão do criador.
- Audiência e objetivo ficam travados ao aprovar a definição do curso, antes de iniciar pesquisa.
- A estrutura pode ser alterada, incluindo adicionar, excluir, mover, dividir e unir aulas. A IA apresenta impacto e propostas; aplica ajustes apenas com aprovação do criador, preservando versões.
- Cada aula possui texto e acesso ao agente para desenvolver seu conteúdo. Texto/roteiro, slides, narração e upload de vídeo externo compõem a visão confirmada; geração audiovisual completa é posterior.
- Cada aula possui plano editável com objetivos, pré-requisitos, tópicos, profundidade, exercícios/avaliação, referências precisas e critérios de pronto; o prompt detalhado deriva desse plano.
- Pesquisa de vagas é opcional.
- Pesquisa de cursos externos também pode ser dispensada; o criador pode usar somente seus materiais ou continuar após pesquisa sem ementas úteis, revisando as lacunas.
- O sistema mostra estimativa de créditos e solicita aprovação de um limite por etapa ou pedido de geração. Ao atingir o limite, deve parar e pedir ampliação; saldo disponível não significa autorização ilimitada.
- Originais, proveniência, derivados e lacunas devem continuar distinguíveis.
- Bibliografia pode existir como indicação sem arquivo ou com arquivo associado; é opcional desde os insumos/pesquisa e pode ser ampliada depois com análise de impacto.
- O criador informa restrições; o agente propõe dimensionamento viável e aponta conflitos sem alterar audiência/objetivo travados. Padrão editorial: média-alvo de 5 minutos por aula e referência de até 10 minutos.
- O agente da aula usa definição e estrutura do curso, plano/fontes locais e contexto relevante de outras aulas; mudanças nessas outras aulas exigem aprovação.
- O planejamento não deve ser apresentado como conteúdo final das aulas; o editor abre com plano/contexto e texto vazio, sem consumo automático de geração.
- O criador escreve manualmente ou solicita geração autorizada. A IA verifica o plano e aponta lacunas; somente o criador aprova a aula como pronta, com texto obrigatório e demais formatos opcionais.
- O instrutor pode ser o criador ou outra pessoa cadastrada no curso; seus dados são fornecidos, não inventados, e não bloqueiam a pesquisa quando pendentes.
- Tópicos sem apoio nos insumos ficam marcados; o agente propõe novas fontes/materiais. Gerar sem esse apoio exige autorização explícita e identificação da condição.
- A jornada termina com revisão e aprovação do curso pelo criador na plataforma; exportação e publicação são jornadas separadas.
- O fluxo descrito é visão do produto completo; não significa implementar tudo na 005.
- A descrição desta jornada não escolhe stack nem autoriza chamadas pagas ou deploy.

## Histórico das decisões da entrevista

As rodadas abaixo preservam a sequência da conversa. Respostas posteriores esclarecem as anteriores; as regras vigentes estão na jornada principal e nas decisões consolidadas acima.

### Primeira rodada — respondida

1. **Autonomia e aprovação:** o criador aprova definição do curso, referências selecionadas e estrutura curricular; dentro das etapas o agente trabalha sozinho.
2. **Audiência:** definida por curso; currículo individual opcional para cursos personalizados.
3. **Seleção de referências:** apagar cursos de referência descartados e seus arquivos.

### Segunda rodada — respondida

1. **Exclusão de fonte usada:** preservar trabalho, marcar trechos dependentes como sem fonte disponível e apresentar o impacto para o criador decidir se refaz.
2. **Mudanças posteriores:** audiência e objetivo não poderão mudar; somente a estrutura poderá ser alterada. Marco da trava e efeitos de edição estrutural ainda precisam de detalhamento.
3. **Contexto do capítulo:** plano editável detalhado, com objetivos, pré-requisitos, tópicos, profundidade, exercícios/avaliação, referências precisas e critérios de pronto; o prompt deriva dele.

### Terceira rodada — respondida

1. **Trava de audiência e objetivo:** na aprovação da definição do curso, antes da pesquisa.
2. **Alterações estruturais:** adicionar, excluir, mover, dividir e unir; mostrar impacto e propor ajustes; aplicar ajustes da IA só com aprovação e preservar versões.
3. **Produção de aulas:** texto/roteiro, slides, narração e upload de vídeo externo; geração audiovisual completa posterior. Cada aula possui texto e acesso ao agente para desenvolver mais o conteúdo.

### Quarta rodada — respondida

1. **Hierarquia:** Curso → Seções → Aulas; capítulo e aula são a mesma unidade. Cada aula tem plano, texto, materiais e agente.
2. **Pesquisa externa:** pode ser dispensada em favor dos materiais próprios; sem ementas úteis, continuar após revisar as lacunas, sem fingir validação externa.
3. **Créditos:** estimativa e aprovação de limite por etapa/pedido de geração; ao atingir o limite, parar e pedir ampliação.

### Quinta rodada — respondida

1. **Dimensionamento:** criador informa restrições; agente propõe estrutura viável e aponta conflitos sem alterar audiência/objetivo. Preferência editorial de aulas com média de 5 minutos e até 10 minutos como referência.
2. **Bibliografia:** opcional desde os insumos/pesquisa; recomendações ou sugestões avaliadas; inclusões posteriores geram análise de impacto no plano.
3. **Contexto:** definição/estrutura do curso, plano/fontes da aula e contexto relevante das outras aulas; apontar conflitos e alterar outras aulas só com aprovação.

### Sexta rodada — respondida

1. **Editor inicial:** plano/contexto visíveis e texto vazio; criador escreve ou pede geração com consumo autorizado.
2. **Aula pronta:** IA verifica plano e aponta lacunas; criador aprova. Texto obrigatório; slides, narração e vídeo opcionais conforme formato.
3. **Instrutor:** reutilizar perfil do criador ou cadastrar outro; IA só usa dados fornecidos; pendência não bloqueia pesquisa.

### Sétima rodada — respondida

1. **Fim da jornada:** curso revisado e aprovado pelo criador na plataforma; exportação e publicação terão jornadas próprias.
2. **Tópico sem apoio nos insumos:** marcar lacuna e propor busca de fontes/recebimento de material; gerar sem apoio somente com autorização e condição explícita.

### Encerramento da entrevista

As sete rodadas estão respondidas. Não há perguntas de produto abertas nesta entrevista. Este documento registra a experiência desejada, sem equivaler à entrega implementada.

Detalhes de tela, estimativas, comparação de versões e organização dos materiais serão tratados nas specs correspondentes, respeitando as decisões aprovadas.

## Relação com documentos existentes

- [Plano mestre](./plano.md): visão e componentes do produto.
- [Spec 005](../.sdd/specs/005-entrada-web-research-kit/spec.md): entrega de entrada web e Research Kit, cujo ponto de início precisará ser conciliado com a etapa de esclarecimento após a entrevista.
- [Arquitetura proposta](./arquitetura-proposta.md): decisões técnicas ainda propostas.

O relato atual estabelece: esclarecer audiência e objetivos por curso é a primeira etapa; currículo individual é opcional para personalização. A posição futura da coleta desse currículo no onboarding ainda pode ser definida, mas não substitui a audiência de cada curso.

A exclusão explícita de referências é uma evolução de produto que precisará ser conciliada com as regras de preservação da constitution e das specs anteriores, distinguindo exclusão deliberada de perda acidental em falhas/retomadas. Este documento não altera essas regras implicitamente nem executa exclusões.

Antes do desenvolvimento, conciliar também a 005 com esclarecimento/aprovação antes de pesquisar, pesquisa externa opcional e controle de créditos. O restante da jornada — análises curriculares, estrutura, produção de aulas e revisão do curso — exige entregas próprias. As ADRs técnicas propostas não passam a aceitas pela conclusão desta entrevista.

## Registro de clarificações

### 2026-12-03 — rodada 1

- Q: Quem decide quando avançar? → A: O agente propõe e o criador aprova definição do curso, referências selecionadas e estrutura curricular; o agente trabalha sozinho dentro das etapas.
- Q: Como definir o perfil do aluno? → A: Cada curso define sua audiência; currículo individual é opcional para cursos personalizados.
- Q: O que significa descartar uma referência? → A: Apagar os cursos descartados e seus arquivos.

### 2026-12-03 — rodada 2

- Q: O que acontece com trabalho baseado em uma fonte apagada? → A: Preservar o trabalho, marcar trechos dependentes como sem fonte disponível e apresentar o impacto para o criador decidir se refaz.
- Q: Como tratar mudanças de audiência, objetivo ou estrutura depois de produzir capítulos? → A: Não será possível mudar audiência e objetivo; somente a estrutura. O ponto exato da trava ainda será esclarecido.
- Q: O que guardar no contexto de cada capítulo? → A: Plano editável com objetivos, pré-requisitos, tópicos, profundidade, exercícios/avaliação, referências precisas e critérios de pronto; dele deriva o prompt detalhado da IA.

### 2026-12-03 — rodada 3

- Q: Quando audiência e objetivo ficam travados? → A: Ao aprovar a definição do curso, antes de iniciar a pesquisa.
- Q: Quais alterações estruturais são permitidas e como aplicar seus efeitos? → A: Adicionar, excluir, mover, dividir e unir capítulos; mostrar impacto e propor ajustes; aplicar ajustes da IA somente com aprovação do criador, preservando versões.
- Q: Qual é o resultado esperado de criar vídeo? → A: Texto/roteiro, slides e narração para montar a aula, com upload de vídeo externo; geração completa posterior. Cada aula tem texto e acesso ao agente para desenvolver mais o conteúdo.

### 2026-12-03 — rodada 4

- Q: Aula e capítulo são unidades distintas? → A: Não. Curso → Seções → Aulas; cada aula tem plano, texto, materiais e agente.
- Q: Pode dispensar pesquisa externa ou continuar sem ementas úteis? → A: Sim, usar só materiais próprios ou continuar após revisar lacunas, sem fingir validação externa.
- Q: Como autorizar consumo de créditos? → A: Mostrar estimativa e aprovar limite por etapa ou pedido de geração; ao atingir o limite, parar e pedir ampliação.

### 2026-12-03 — rodada 5

- Q: Quem dimensiona duração, profundidade e quantidade de aulas? → A: Criador informa restrições; agente propõe estrutura viável e aponta conflitos sem mudar audiência/objetivo travados. Adotar boas práticas padrão, com preferência por aulas de até 10 minutos e média de 5 minutos.
- Q: Quando a bibliografia entra? → A: Opcional desde insumos/pesquisa; pode pedir recomendações ou sugerir livros; inclusões posteriores geram análise de impacto.
- Q: Quanto contexto o agente da aula usa? → A: Definição e estrutura do curso, plano/fontes da aula e contexto relevante das outras aulas; aponta conflitos e só altera outras aulas com aprovação.

### 2026-12-03 — rodada 6

- Q: Como a aula abre no editor pela primeira vez? → A: Plano/contexto visíveis e texto vazio; o criador pede a geração ou escreve manualmente, com consumo autorizado quando usar a IA.
- Q: Quem considera a aula pronta? → A: IA verifica o plano e aponta lacunas; criador aprova. Texto obrigatório; slides, narração e vídeo opcionais conforme formato.
- Q: De onde vêm os dados do instrutor? → A: Reutilizar perfil ou cadastrar outro instrutor no curso; IA só redige com dados fornecidos; não bloquear pesquisa se pendente.

### 2026-12-03 — rodada 7

- Q: Onde termina esta jornada comum? → A: Curso revisado e aprovado pelo criador dentro da plataforma; exportação e publicação terão jornadas próprias.
- Q: Como tratar tópico sem apoio nos insumos? → A: Marcar lacuna e propor buscar fontes ou receber material; produzir sem apoio somente com autorização, deixando essa condição explícita.

Todas as respostas foram incorporadas às seções afetadas. A consolidação documental não executa pesquisas, exclusões, geração de conteúdo ou consumo de créditos.

