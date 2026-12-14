# Painel local de programas de referência
Status: Convergida
Data: 2026-12-02

## Escopo
Incluído: interface local em português para consultar coleções existentes, pesquisar programas, avaliar qualidade, ler ementas preservadas, baixar originais e derivados, identificar falhas, restrições de acesso e próximos passos; cadastrar referências e importar arquivos manualmente com proveniência.
Fora de escopo: deploy, contas, compras, envio de dados pessoais, nova coleta automática, currículo novo, pesquisa de vagas, OCR e validação semântica automática de uploads.

## User Stories
### US1 — Consultar e avaliar (P1)
Como responsável pelo curso, quero ver os programas da coleção e seus materiais para avaliar a utilidade da coleta.
Aceite: coleção atual selecionada inicialmente; busca por nome/instituição; filtros de qualidade; detalhe com ementa, fonte, data, cobertura e arquivos; evidências históricas e derivadas identificadas; falta de conteúdo e erro legíveis.
### US2 — Resolver pendências (P1)
Como responsável, quero saber o que falta, onde baixar e como incorporar o material.
Aceite: falha de acesso distinta de conteúdo parcial; exigência de e-mail/cadastro somente quando comprovada; link da fonte e próximo passo; arquivo importado aparece imediatamente como aguardando conferência, sem apagar lacunas ou mudar verificação curricular.
### US3 — Cadastrar manualmente (P1)
Como responsável, quero incluir um programa e seu arquivo sem editar JSON.
Aceite: formulário de nome, instituição, URL, idioma e relevância; validação; inclusão persistente na coleção selecionada; importação com programa, arquivo e URL de origem; guia mostra onde os dados são salvos.

## Functional Requirements
- FR-001: DEVE listar todas as referências persistidas e permitir busca e filtro sem ocultar estados desconhecidos.
- FR-002: DEVE distinguir verificado, conferência documental, parcial, insuficiente, acesso pendente e não avaliado; importações aguardando revisão são uma dimensão separada.
- FR-003: DEVE agregar tentativas e lacunas da última execução curricular; revisões editoriais só valem para a execução e os materiais vinculados.
- FR-004: DEVE mostrar ementa com identificação de derivado; originais têm fonte, data, método, tamanho e hash verificáveis.
- FR-005: DEVE cadastrar referência manual preservando snapshots e declarar reputação não verificada.
- FR-006: DEVE importar bytes de arquivo até 25 MiB, preservar nome e proveniência, sem confiar em caminhos enviados pelo navegador ou promover qualidade automaticamente.
- FR-007: DEVE restringir o serviço à máquina local e servir somente arquivos registrados; HTML original é baixado como anexo.
- FR-008: DEVE manter dados anteriores, apresentar falhas de integridade e permitir retomada por GUID.
- FR-009: DEVE incluir guia operacional e feedback acessível de carregamento, erro, sucesso e vazio.

## Key Entities
Coleção/projeto, programa/referência, material original/derivado, execução curricular, pendência e revisão editorial existente. Nenhum novo banco.

## Measurable Outcomes
- SC-001: todos os 20 programas da rodada atual são encontráveis; categorias editoriais 7 verificados, 2 documentais, 8 parciais e 3 acessos pendentes representadas com ressalvas.
- SC-002: cadastro e importação sobrevivem à reabertura em teste isolado, com bytes e hashes iguais.
- SC-003: pendência e origem podem ser consultadas e o formulário de importação iniciado no detalhe do programa.
- SC-004: consulta real em desktop e celular sem rolagem horizontal global; testes de gravação isolados dos dados reais.

## Assumptions
Uso individual local aprovado anteriormente; modo contínuo permanece autorizado. Escolhas técnicas locais ficam no plano. Upload não constitui conferência curricular.
## Clarifications
A solicitação atual já define usuário, objetivo e fluxo manual. Lista pesquisável e detalhes com abas de ementa, arquivos e pendências confirmados pelo usuário.
