# Feature Specification: Pesquisa de cursos de referência

**Feature**: `001-pesquisa-cursos-referencia`
**Created**: 2026-12-02
**Status**: Especificada
**Input**: Criar uma pasta por curso, pesquisar cursos/treinamentos existentes e obter seus conteúdos programáticos reais e integrais.

## Context

O NeoStudy apoiará a criação de cursos a partir de referências verificáveis. Esta primeira feature organiza a pesquisa e a coleta dos conteúdos programáticos dos programas existentes. O primeiro exemplo é Forward Deployed Engineer, sem limitar o fluxo a esse tema.

O ponto de entrada inicial será uma skill/comando do agente. A evolução para aplicação web é uma direção de produto: as regras, os dados e os critérios de aceite descritos aqui devem continuar válidos nessa evolução. A interface web não faz parte desta entrega.

## Scope

### Included

- Iniciar um projeto de curso em uma pasta identificada por `{guid}-{nome-curso}`, com `data/cursos` e `data/vaga` dentro dela.
- Pesquisar cursos e treinamentos de referência em fontes do mundo todo e em qualquer idioma, apresentando os resultados ao usuário em português.
- Listar os programas encontrados com links e evidências, priorizando os mais relevantes e conceituados com justificativa verificável.
- Extrair o conteúdo programático disponível nas páginas e baixar os arquivos originais acessíveis dos programas priorizados ou selecionados pelo usuário.
- Preservar o material original coletado, sua origem e o resultado de cada tentativa, distinguindo material integral, parcial e pendente.
- Registrar links de materiais que exigem e-mail, cadastro ou login e incorporar posteriormente os arquivos fornecidos pelo usuário.

### Out of Scope

- Pesquisar, coletar ou analisar vagas; nesta etapa, somente reservar `data/vaga`.
- Elaborar o currículo do novo curso, aulas, avaliações ou materiais didáticos.
- Implementar a aplicação web ou definir sua arquitetura.
- Comprar cursos, realizar matrículas, submeter dados pessoais ou acessar conteúdos mediante cadastro/login em nome do usuário.
- Obter aulas, vídeos e materiais pagos dos cursos quando o objetivo é somente seu conteúdo programático de referência.
- Prometer cobertura de todos os cursos existentes na internet ou reputação sem evidências.

## User Scenarios & Testing

### User Story 1 - Iniciar uma pesquisa organizada (Priority: P1)

Como criador de cursos, quero informar o tema e iniciar um projeto identificado, para reunir suas referências sem misturá-las com outros cursos.

**Independent Test**: Informar um nome de curso e verificar a criação da pasta identificada e das duas subpastas, sem executar pesquisa externa.

**Acceptance Scenarios**:

1. **Given** um nome de curso válido, **When** inicio um novo projeto, **Then** recebo a identificação e a localização de uma pasta `{guid}-{nome-curso}` com `data/cursos` e `data/vaga`.
2. **Given** dois projetos com o mesmo nome, **When** inicio o segundo, **Then** cada um mantém uma identificação distinta e seus dados são preservados.
3. **Given** um projeto existente, **When** peço a continuação da pesquisa nele, **Then** o fluxo usa esse projeto e conserva os materiais anteriores.

### User Story 2 - Encontrar e comparar referências (Priority: P2)

Como criador de cursos, quero pesquisar programas existentes e entender por que determinadas referências são priorizadas, para escolher fontes adequadas ao tema.

**Independent Test**: Em um projeto existente, pesquisar um tema e conferir a lista, os links e a fundamentação da priorização, sem depender do download dos materiais.

**Acceptance Scenarios**:

1. **Given** o tema Forward Deployed Engineer, **When** solicito a pesquisa, **Then** recebo os programas efetivamente encontrados, suas instituições e links consultados, com explicações em português.
2. **Given** referências diretamente relacionadas e formações apenas adjacentes, **When** visualizo os resultados, **Then** consigo distinguir essas relações e verificar as justificativas de prioridade.
3. **Given** uma lista priorizada, **When** seleciono outras referências ou solicito todas as encontradas, **Then** essa seleção orienta a coleta subsequente.
4. **Given** uma busca sem programas adequados, **When** a pesquisa termina, **Then** recebo esse resultado e as limitações da busca, sem referências inventadas.

### User Story 3 - Reunir conteúdos programáticos verificáveis (Priority: P3)

Como criador de cursos, quero guardar os conteúdos programáticos reais e os arquivos originais, para consultar referências completas e rastrear sua origem.

**Independent Test**: Com links de programas já conhecidos em um projeto existente, obter um conteúdo publicado em página, um arquivo acessível e registrar um material restrito como pendente.

**Acceptance Scenarios**:

1. **Given** um conteúdo programático público em página, **When** executo a coleta, **Then** o conteúdo disponível é preservado com sua estrutura, origem e data da coleta, sem ser substituído por um resumo.
2. **Given** um arquivo original acessível, **When** o obtenho, **Then** ele fica em `data/cursos` do projeto e permanece associado ao programa e à URL de origem.
3. **Given** conteúdo parcialmente disponível, **When** termino a tentativa, **Then** o material preservado é identificado como parcial e a lacuna fica explícita.
4. **Given** um formulário que exige e-mail, cadastro ou login, **When** não posso obter diretamente o material, **Then** recebo o link e o motivo da pendência para fazer o download manual.
5. **Given** um arquivo baixado manualmente e sua referência identificada, **When** o forneço ao fluxo, **Then** ele é incorporado ao mesmo projeto, com indicação da entrega manual e reavaliação da pendência.

### Edge Cases

- Nome de curso vazio ou com caracteres incompatíveis com pastas: solicitar correção ou apresentar uma normalização compreensível, preservando o nome informado no registro do projeto.
- Nome repetido, colisão de identificação ou pasta preexistente: não sobrescrever outro projeto; produzir uma identificação livre ou informar o impedimento.
- Links repetidos, redirecionamentos e várias páginas do mesmo programa: evitar contar o mesmo programa como referências distintas sem motivo.
- Fonte indisponível, bloqueada, removida ou com erro de download: registrar a falha e permitir continuidade nas demais fontes.
- Página de marketing com apenas tópicos resumidos: preservar o que foi encontrado e registrar a insuficiência; não apresentar como programa integral.
- Conteúdo distribuído entre abas, páginas ou arquivos: registrar as partes e quais foram efetivamente obtidas.
- Conteúdo original em outro idioma: conservar o original; eventual tradução ou resumo em português deve ser identificado como derivado.
- Arquivo manual sem origem identificável ou ilegível: conservar a informação disponível e pedir o vínculo faltante; não declarar a pendência resolvida automaticamente.
- Reexecução de pesquisa/coleta ou nova versão de um material: preservar o que já existe e distinguir duplicação de atualização.

## Requirements

### Functional Requirements

- **FR-001**: O fluxo DEVE aceitar o nome/tema de um curso e criar um projeto com identificador GUID distinto e pasta no padrão `{guid}-{nome-curso}`.
- **FR-002**: Cada novo projeto DEVE conter `data/cursos` e `data/vaga`; somente a primeira receberá os materiais coletados nesta feature.
- **FR-003**: O usuário DEVE conseguir identificar o projeto ativo e retomar seu trabalho sem perda ou sobrescrita silenciosa de dados anteriores.
- **FR-004**: A pesquisa DEVE aceitar temas diferentes e consultar fontes internacionais, sem restringir os resultados ao idioma português.
- **FR-005**: Cada programa listado DEVE conter nome, instituição/provedor quando identificável, link consultado, idioma quando identificável, data da consulta e evidência de sua relação com o tema.
- **FR-006**: O fluxo DEVE apresentar os resultados e justificativas ao usuário em português, conservando nomes e materiais originais.
- **FR-007**: A priorização DEVE explicar a relevância temática e os sinais verificáveis de reputação utilizados, com fontes; informação desconhecida ou insuficiente DEVE ser declarada.
- **FR-008**: O usuário DEVE conseguir selecionar referências adicionais ou solicitar a coleta de todas as encontradas. Na ausência de seleção específica, a coleta DEVE seguir a lista priorizada explicitamente apresentada.
- **FR-009**: A coleta DEVE preservar o conteúdo programático efetivamente acessível, incluindo módulos, tópicos, sequência e outros detalhes publicados, sem reconstruir lacunas ou trocar o original por uma síntese.
- **FR-010**: O fluxo DEVE baixar e preservar arquivos originais acessíveis em `data/cursos` do projeto. O conteúdo coletado de páginas DEVE manter vínculo com a página de origem.
- **FR-011**: Cada material DEVE registrar programa de referência, origem, data de obtenção, localização local quando disponível e forma de obtenção automática ou manual.
- **FR-012**: Cada tentativa DEVE informar se o conteúdo está integral em relação ao conteúdo programático disponibilizado pela fonte, parcial, pendente de ação manual, indisponível ou com falha, com motivo e lacunas conhecidas. Uma fonte resumida DEVE ser identificada como tal.
- **FR-013**: O fluxo DEVE registrar uma pendência com link e instrução do próximo passo para materiais que exigirem e-mail, cadastro ou login, sem submeter dados pessoais em nome do usuário.
- **FR-014**: O fluxo DEVE incorporar arquivos posteriormente fornecidos pelo usuário, associá-los ao projeto e ao programa correto e reavaliar sua pendência após verificar o conteúdo.
- **FR-015**: O relatório da coleta DEVE listar materiais obtidos, cobertura conhecida, fontes não selecionadas e pendências/falhas; finalizar uma execução não DEVE significar que todas as fontes foram obtidas integralmente.
- **FR-016**: A execução DEVE continuar nas demais fontes quando uma delas falhar e permitir retomar as pendências preservando os resultados anteriores.
- **FR-017**: O fluxo DEVE ter suas regras e registros descritos sem dependência exclusiva de uma conversa específica, para permitir seu uso posterior por uma aplicação web.

### Key Entities

- **Projeto de curso**: identificador, nome informado, nome usado na pasta, tema, localização e referências vinculadas.
- **Programa de referência**: curso/treinamento encontrado, instituição, links, idioma, relação com o tema, evidências de reputação e seleção para coleta.
- **Material de referência**: conteúdo programático de página ou arquivo original, origem, data, vínculo ao programa, forma de obtenção e cobertura conhecida.
- **Tentativa de coleta / pendência**: fonte, resultado, motivo, lacunas e ação necessária, com possibilidade de resolução posterior.

## Success Criteria

### Measurable Outcomes

- **SC-001**: Em dois projetos com o mesmo nome, existem duas pastas distintas e cada uma contém as duas subpastas exigidas, sem perda de dados.
- **SC-002**: 100% dos programas apresentados como encontrados têm link consultado e relação com o tema registrada; 100% das prioridades têm justificativa verificável ou indicação explícita de evidência insuficiente.
- **SC-003**: 100% dos materiais coletados podem ser rastreados ao programa e à origem, com data e forma de obtenção.
- **SC-004**: Na validação com uma página de programa, um arquivo público e um link restrito, os dois primeiros são preservados conforme sua disponibilidade e o terceiro aparece como pendência acionável, sem declarar cobertura integral indevida.
- **SC-005**: Um arquivo entregue manualmente pode ser incorporado e reavaliar a pendência correspondente sem criar outro projeto nem perder os materiais anteriores.
- **SC-006**: Ao final de cada execução, o usuário consegue distinguir todos os materiais obtidos, as lacunas e os próximos passos para as pendências.

## Assumptions

- O usuário inicial é o criador do curso que opera o agente no repositório.
- A raiz do repositório será a localização inicial das pastas de projetos de curso; uma organização diferente pode ser definida no planejamento sem alterar o padrão interno solicitado.
- Forward Deployed Engineer é o primeiro exemplo de uso, não uma limitação da feature.
- Conteúdo integral significa preservar o conteúdo programático publicado e acessível na fonte, com suas limitações explícitas; não significa obter todas as aulas do curso ou assegurar acesso a materiais restritos.
- A quantidade de resultados depende do tema e das fontes existentes; a feature não fixa um número mínimo artificial nem promete exaustividade da internet.
- A seleção padrão considera relevância para o tema e reputação fundamentada; os critérios operacionais de priorização serão detalhados no planejamento preservando transparência e possibilidade de seleção pelo usuário.
- Esta especificação não constitui execução da pesquisa ou prova de downloads reais.

## Clarifications

### Session 2026-12-02

- Q: Como usar o fluxo no NeoStudy? → A: Inicialmente por skills/comandos; a direção final é uma aplicação web, a ser considerada desde esta especificação.
- Q: Qual o escopo desta primeira especificação? → A: Fluxo reutilizável para qualquer curso, com Forward Deployed Engineer como primeiro exemplo; criar `data/vaga`, mas deixar a pesquisa de vagas para depois.
- Q: Quais idiomas e fontes considerar? → A: Fontes do mundo todo, em qualquer idioma, com resultados apresentados em português.
- Q: Como selecionar os programas para extração? → A: Pesquisar e listar os encontrados; priorizar por relevância e reputação justificadas por evidências, permitindo selecionar outros.
- Q: Como tratar downloads que exigem e-mail, cadastro ou login? → A: Registrar link e pendência para download pelo usuário; incorporar posteriormente o arquivo fornecido.

## Repository Prerequisites

Na inspeção de 2026-12-02, o repositório não continha `.planning`, `.sdd`, constitution, template ou scripts SDD. A tentativa de executar `check-prerequisites.ps1 -Stage specify` falhou por ausência do arquivo. Esta spec e o registro de backlog foram preparados diretamente. Antes de `sdd-plan`, estabelecer a constitution e disponibilizar os pré-requisitos de planejamento exigidos pela skill correspondente.
