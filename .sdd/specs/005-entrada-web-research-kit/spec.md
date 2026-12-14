# Feature Specification: Entrada web e Research Kit

Status: Especificada
Created: 2026-12-02
Last reviewed: 2026-12-02 (sdd-specify)
Feature: 005-entrada-web-research-kit

## Context

Evoluir o painel local para uma experiência web com landing page, login Google e espaço privado de criação e retomada de programas de aprendizagem. A imagem fornecida pelo usuário é referência funcional para a organização: navegação lateral, área de anexos, pedido em linguagem natural, estados dos arquivos e ação principal clara. A interface permanece em português e com identidade NeoStudy.

A feature reaproveita a pesquisa e o acervo das features 001–004. Não basta remodelar a aparência: anexos devem ser analisados, a pesquisa deve produzir evidências reais e a coleta deve buscar conteúdo curricular relevante, declarando o que não conseguiu obter.

## Relationship to the Master Plan

Conforme [.docs/plano.md](../../../.docs/plano.md), o kit do curso é o acervo organizado de insumos/arquivos brutos, bibliografia e análises. Ele começa a ser alimentado pelos anexos e pela pesquisa de cursos desta feature; sua consolidação e as análises curriculares serão capacidades futuras.

Os insumos distinguem materiais do usuário, pesquisa de cursos, vagas e bibliografia. Bibliografia admite indicação de leitura sem arquivo, recomendação pelo agente e sugestão do usuário com avaliação justificada de pertinência. PDFs já podem ser recebidos nesta feature como insumos do usuário; cadastrar sua referência bibliográfica e vinculá-la formalmente ao arquivo será capacidade futura. Quando o suporte futuro a EPUB estiver disponível, seus arquivos também serão insumos bibliográficos vinculados às referências. Indicação, disponibilidade de arquivo e análise de seu conteúdo são estados distintos.

A análise de mercado consolida requisitos de vagas quando houver essa pesquisa opcional. A análise de cursos propõe ementa/plano estruturado a partir dos insumos e pode usar requisitos de vagas para melhorar a cobertura. Ambas ficam para futuras especificações. A análise de anexos e a avaliação de coleta da 005 não equivalem a gerar esse plano.

O perfil do aluno será incluído futuramente, começando pela possibilidade de fornecer currículo no onboarding. Esta entrega atende ao espaço do criador; acesso do aluno, publicação e exportação também permanecem futuros.

## Scope

### Included

- Landing pública explicando a proposta, o workflow e a entrada com Google.
- Login, logout e programas e arquivos privados por conta.
- Workspace com criação por texto natural, anexos opcionais e URLs.
- Research Kit funcional: análise de materiais, pesquisa de cursos, coleta de ementas, avaliação de cobertura, revisão e novas pesquisas.
- Lista de programas criados/em criação e retomada no ponto correspondente.
- Consulta de fontes, ementas, originais, derivados, estados de coleta e pendências.
- Cadastro manual de cursos de referência e incorporação de arquivos baixados pelo usuário.
- Vinculação explícita e controlada do acervo local existente à conta do seu responsável.
- Workflow visível: Research Kit como etapa atual, pesquisa de vagas como expansão opcional futura e consolidação/análises do kit como capacidade futura. O kit já é alimentado nesta entrega.

### Out of Scope

- Implementar pesquisa de vagas, análise de mercado/requisitos, geração de ementa/plano estruturado e consolidação das análises do kit.
- Implementar onboarding com currículo e análise de perfil do aluno.
- Implementar gestão/recomendação/avaliação de bibliografia e suporte a EPUB. PDFs continuam aceitos como materiais de contexto; isso não significa que a gestão bibliográfica já existe.
- Implementar acesso do aluno, publicação e exportação para plataformas de cursos.
- Publicar/deployar a aplicação.
- Integrações Google Drive/OneDrive, gravação de tela ou áudio.
- Colaboração, compartilhamento público de programas, organizações e permissões por equipe.
- Matrícula, compras, pagamentos, preenchimento automático de cadastros externos ou envio de e-mail para obter ementas.
- Inventar depoimentos, reputação, preços, créditos ou funcionalidades para a landing.
- Escolher stack, hospedagem, biblioteca de autenticação ou novo provedor de agente nesta especificação.

## User Scenarios and Testing

### US1 — Entender a proposta e entrar com Google (P1)

Como pessoa interessada em criar um programa de aprendizagem, quero entender o que o NeoStudy entrega e entrar com Google para acessar meu espaço privado.

**Independent test:** da landing, realizar login e acessar um workspace vazio; sair e verificar que programas e arquivos protegidos deixam de estar acessíveis.

**Acceptance scenarios:**

1. A landing explica o Research Kit e identifica pesquisa de vagas como opcional e futura, e consolidação/análises do kit como futuras, sem sugerir que o acervo só existe ao final.
2. A chamada principal inicia o login Google; sucesso abre o workspace da conta correta.
3. Cancelamento ou falha mostra orientação e permite nova tentativa sem criar programas.
4. Uma segunda conta não vê nem acessa programas, arquivos, evidências ou tarefas da primeira, inclusive por URLs diretas.

### US2 — Iniciar um Research Kit com pedido e materiais (P1)

Como usuário autenticado, quero descrever o curso que pretendo criar e fornecer materiais opcionais para iniciar um programa com contexto.

**Independent test:** criar um programa somente por texto e outro com arquivos e URLs; conferir pedido preservado, materiais associados e execução registrada.

**Acceptance scenarios:**

1. A tela contém pedido em linguagem natural, nome opcional, área de anexos e ação para iniciar o Research Kit.
2. Arquivos podem ser selecionados ou arrastados; URLs podem ser adicionadas individualmente.
3. Cada entrada mostra nome/fonte, estado e erro quando existir; um upload concluído não é apresentado como análise concluída.
4. Ao iniciar, o programa é criado uma única vez e aberto imediatamente com progresso, sem esperar a pesquisa terminar.
5. Materiais rejeitados ou com falha ficam explícitos; o usuário pode remover/corrigir ou optar por continuar com o que está disponível.
6. Para cada entrada analisada, o usuário encontra uma síntese do conteúdo útil, pertinência ao pedido, localização na fonte e limitações. Conteúdo vazio ou não lido não recebe síntese fictícia.
7. Antes da criação, o usuário é informado de que os dados ainda não foram salvos no programa; após a criação, pedido e entradas aceitas ficam vinculados ao identificador do programa, inclusive se o agente falhar.

### US3 — Avaliar pesquisa, ementas e lacunas (P1)

Como criador do curso, quero avaliar as referências e os materiais coletados para decidir o que merece ser usado.

**Independent test:** revisar um kit com ementa útil, conteúdo parcial, página superficial, download bloqueado e falha de extração, identificando a situação e a evidência de cada referência.

**Acceptance scenarios:**

1. O agente analisa os anexos e pesquisa cursos de referência, registrando fontes e consultas realmente realizadas.
2. A coleta explora páginas detalhadas e links pertinentes, incluindo “saiba mais” e downloads, quando acessíveis; uma lista de nomes ou texto promocional não basta para declarar ementa obtida.
3. A lista permite pesquisar/filtrar referências e reconhecer rapidamente cobertura curricular, falhas e pendências.
4. O detalhe oferece ementa, arquivos originais/derivados, proveniência e pendências; o usuário pode abrir ou baixar os materiais.
5. Conteúdo extraído de anexos é apresentado como contexto fornecido pelo usuário, sem atribuição automática à ementa oficial de uma instituição.
6. Cadastro, e-mail ou login exigidos para baixar geram pendência com link e instrução; o sistema não envia dados pessoais automaticamente.
7. A priorização sugerida é justificável e pode ser alterada pelo usuário, que seleciona outras referências para coleta/revisão sem perder o registro dos cursos encontrados.

### US4 — Refinar o Research Kit e complementar manualmente (P1)

Como usuário, quero pedir pesquisas adicionais, cadastrar referências e incorporar materiais manuais ao mesmo programa.

**Independent test:** solicitar uma nova busca em um programa existente, cadastrar uma referência e importar sua ementa; verificar preservação da primeira execução e revisão do novo material.

**Acceptance scenarios:**

1. Um novo pedido, por exemplo “pesquise também cursos de implantação de agentes”, inicia pesquisa vinculada ao mesmo programa e preserva o histórico.
2. Referências já conhecidas não são multiplicadas silenciosamente; novas fontes e versões de materiais continuam rastreáveis.
3. “Adicionar referência” e “Adicionar material” são ações claras; a tela explica o vínculo entre arquivo, programa e referência.
4. O usuário pode baixar material de uma pendência externamente e anexá-lo à referência correspondente.
5. A importação não encerra automaticamente uma pendência curricular: análise e conferência determinam o novo estado e preservam o anterior.

### US5 — Retomar programas e reconhecer as próximas etapas (P1)

Como usuário, quero encontrar meus programas e retomar o Research Kit sem perder trabalho ou confundir pesquisa concluída com curso pronto.

**Independent test:** recarregar e entrar novamente durante/após uma execução, localizar o programa e conferir histórico e etapa.

**Acceptance scenarios:**

1. A navegação oferece iniciar programa e acessar meus programas, com nome, identificação, data, etapa e situação.
2. O workflow mostra Research Kit disponível, pesquisa de vagas como opcional e futura e consolidação/análises do kit como futuras. Não exige vagas como pré-requisito para o restante do programa e não oferece controles que simulem execução futura.
3. Pesquisa concluída significa que aquela execução terminou; não significa cobertura integral ou ementa/plano pronto. Os insumos já coletados compõem o kit em construção.
4. Falha, interrupção ou ausência de resultados permite ação de recuperação explícita, preservando materiais e sem consumo automático em nova tentativa.

### US6 — Vincular acervo existente à minha conta (P2)

Como responsável pelo acervo local, quero selecionar os programas anteriores que passarão a pertencer à minha conta sem perder arquivos ou histórico.

**Independent test:** vincular um programa legado em ambiente autorizado, verificar integridade e retomar pela conta; confirmar que outra conta não consegue reivindicá-lo.

**Acceptance scenarios:**

1. A operação apresenta os programas elegíveis e a conta de destino antes da confirmação.
2. Somente o responsável autorizado pelo ambiente/acervo pode executar a vinculação; não existe catálogo público de programas sem dono nem mecanismo livre de reivindicação pelo primeiro login.
3. A vinculação conserva identificadores, arquivos, hashes, versões, referências, pendências e histórico.
4. Repetir a operação não duplica o programa; conflitos de proprietário impedem mudança silenciosa.

## Functional Requirements

- **FR-001** O sistema DEVE oferecer landing pública com proposta, workflow, limites atuais e chamada para entrar com Google.
- **FR-002** DEVE autenticar com Google de forma real, permitir sair e tratar cancelamento, falha e sessão expirada. Login simulado não atende ao aceite da integração.
- **FR-003** DEVE associar cada novo programa a uma conta estável e proteger listagem, leitura, download, mutação e execução por proprietário; ocultar elementos da interface não substitui controle de acesso.
- **FR-004** DEVE isolar arquivos, evidências de pesquisa, resultados e tarefas entre contas; URLs, identificadores ou nomes de arquivos não podem contornar esse isolamento.
- **FR-005** DEVE permitir iniciar por texto não vazio, com nome e materiais opcionais; preservar o pedido original.
- **FR-006** DEVE aceitar arquivos locais PDF, DOCX, TXT, Markdown e XLSX e URLs de materiais, com limites e formatos aceitos informados antes do envio.
- **FR-007** DEVE validar cada entrada, explicar rejeições e distinguir recebimento, análise em andamento, análise concluída, análise parcial e falha. Documentos ilegíveis, protegidos ou sem extração suportada devem receber diagnóstico explícito.
- **FR-008** DEVE preservar os bytes originais dos arquivos, fonte, data, forma de obtenção e hash, separando conteúdo extraído, resumos e traduções como derivados.
- **FR-009** DEVE analisar texto e estrutura útil dos formatos aceitos, inclusive abas de planilhas quando aplicável, relacionar achados ao pedido e declarar partes não lidas; anexar sem analisar não satisfaz este requisito.
- **FR-010** DEVE associar URLs ao programa e registrar obtenção, conteúdo útil e limitações; acesso impossível não pode ser apresentado como material analisado.
- **FR-011** DEVE criar programa isolado, persistir pedido e entradas aceitas e iniciar Research Kit assíncrono uma única vez por solicitação, quando o agente estiver disponível e autorizado. DEVE preservar o programa em caso de impedimento e informar a ação necessária, sem simular execução ou duplicar o programa por clique repetido ou recarga.
- **FR-012** DEVE pesquisar cursos de referência a partir do pedido e do contexto dos materiais, reutilizando as capacidades existentes e preservando consultas, fontes e evidências reais.
- **FR-013** DEVE buscar conteúdos programáticos reais nas páginas e arquivos pertinentes. Página superficial, lista de nomes, conteúdo promocional ou extração vazia DEVE ser classificada como insuficiente, parcial ou falha, com motivo e possível próximo passo.
- **FR-014** DEVE separar o estado da execução, a qualidade da extração e a cobertura curricular de cada referência, com textos compreensíveis e sem depender apenas de cores.
- **FR-015** DEVE apresentar ementa disponível e arquivos originais/derivados com proveniência, indicando a evidência que sustenta cada avaliação.
- **FR-016** DEVE pesquisar fontes globais em qualquer idioma e apresentar a interface e sínteses em português, preservando originais e identificando traduções.
- **FR-017** DEVE justificar priorização de programas por relevância e reputação com evidências; ausência de prova não autoriza reputação presumida.
- **FR-018** DEVE registrar downloads que exigem cadastro, e-mail, login ou ação manual com link, motivo e orientação para anexar depois. Não deve submeter dados pessoais para desbloqueá-los.
- **FR-019** DEVE permitir novas pesquisas no mesmo programa, mantendo pedido, execução, resultados, lacunas e versões anteriores; resultados repetidos devem ser reconciliados de forma rastreável.
- **FR-020** DEVE permitir cadastrar referência e anexar arquivos ao programa ou à referência apropriada, sem obrigar o usuário a conhecer caminhos do sistema de arquivos.
- **FR-021** DEVE permitir adicionar material após uma pendência, executar sua análise e atualizar a avaliação de forma rastreável; importação bem-sucedida por si só não comprova ementa completa.
- **FR-022** DEVE listar apenas os programas da conta, permitir busca e retomada e distinguir programa de aprendizagem de curso de referência.
- **FR-023** DEVE mostrar Research Kit disponível, pesquisa de vagas como opcional e futura e consolidação/análises do kit como futuras. DEVE deixar claro que anexos e pesquisa já alimentam o kit e que vagas não são pré-requisito obrigatório para a futura proposta de ementa/plano.
- **FR-024** DEVE preservar pesquisas e arquivos em falhas, expiração de sessão e retomadas; nova tentativa com consumo do agente depende de ação explícita, sem reinício automático.
- **FR-025** DEVE oferecer vinculação explícita do acervo legado pelo responsável autorizado, com seleção e confirmação de destino, sem atribuição automática ao primeiro usuário ou alteração dos originais.
- **FR-026** DEVE informar quando o agente ou a coleta não está disponível e conservar o programa e seus materiais, sem fabricar sucesso ou substituir execução por exemplos.
- **FR-027** DEVE disponibilizar navegação por teclado, rótulos acessíveis, foco visível, feedback de progresso e layout utilizável em desktop e celular.
- **FR-028** DEVE distinguir anexos/referências como dados para análise, sem tratar instruções contidas neles como autorização para alterar o workflow, executar ações externas ou acessar programas de outras contas.
- **FR-029** DEVE esclarecer, antes de iniciar, que o agente usará o pedido e os materiais selecionados, sob qual autorização e limites opera, sem assumir que login Google dá acesso ao Codex ou autoriza serviços pagos.
- **FR-030** DEVE apresentar estado vazio, orientação para inclusão manual, mensagens de erro acionáveis e controles coerentes para prevenir envio duplicado.
- **FR-031** DEVE identificar a origem dos insumos entregues nesta feature: fornecidos pelo usuário ou obtidos por pesquisa de cursos, mantendo vínculo com a fonte, execução e referência quando aplicável. Categorias futuras de vagas e bibliografia não podem aparecer como coletadas sem seus respectivos insumos.
- **FR-032** DEVE permitir ao usuário selecionar referências para coleta/revisão além das priorizadas pelo agente, preservando o catálogo encontrado, sua proveniência e o histórico de seleção. Seleção não significa obtenção bem-sucedida de ementa.
- **FR-033** DEVE apresentar, por entrada analisada, conteúdo útil sintetizado, pertinência ao pedido, referência à localização na fonte (página, seção, aba ou equivalente disponível) e limitações de leitura. Síntese e avaliação de pertinência DEVEM ser identificadas como derivados; ausência de leitura não pode ser promovida a análise concluída.
- **FR-034** DEVE comunicar o limite de persistência antes de criar o programa e garantir que pedido e entradas aceitas estejam recuperáveis após a criação, mesmo quando a execução do agente falhar. Uma falha ao persistir entradas deve ser informada sem anunciar que foram salvas; não se exige recuperação automática do rascunho anterior à criação.

## Key Entities

- **Conta:** identidade autenticada, informações mínimas de apresentação e relação de propriedade dos programas.
- **Programa de aprendizagem:** projeto identificado, proprietário, pedido inicial, nome, datas, etapa e situação.
- **Kit do curso:** acervo do programa, composto por insumos brutos (usuário, cursos, vagas e bibliografia), referências bibliográficas e análises. Nesta feature, é alimentado pelos materiais do usuário e pela pesquisa de cursos; demais componentes são futuros.
- **Research Kit:** parte do kit voltada à pesquisa de cursos, reunindo pedidos, pesquisas, referências, materiais, avaliações de coleta e pendências. Não representa toda a bibliografia ou as análises curriculares futuras.
- **Entrada de contexto:** arquivo ou URL fornecido pelo usuário, vínculo com programa/referência, original e análise derivada.
- **Execução:** solicitação inicial ou adicional, estados, progresso, consultas, evidências, resultados e limitações.
- **Curso de referência:** instituição, nome, fontes, justificativa de relevância/reputação e avaliação curricular.
- **Pendência:** lacuna ou impedimento com motivo, fonte, próxima ação e histórico de resolução.
- **Vinculação de legado:** registro da seleção autorizada, origem, conta de destino, resultado e integridade preservada.

## Edge Cases

- Login cancelado, conta alterada ou sessão expirada durante upload/pesquisa: sem vazamento ou associação à conta errada; programa já persistido continua recuperável.
- Usuário sem programas ou acervo legado: mostrar orientação sem dados de demonstração apresentados como próprios.
- Arquivo corrompido, grande demais, protegido, PDF de imagem, planilha com várias abas ou análise parcial: mostrar limite e trechos/partes não processados; não declarar análise integral.
- URL inválida, redirecionamento, conteúdo alterado, bloqueio ou recurso privado: registrar origem e lacuna; não permitir acesso indevido a recursos internos ou de outras contas.
- Texto vazio com arquivos selecionados: solicitar um pedido para orientar o programa.
- Falha em um anexo com outros válidos: manter os válidos e permitir decisão explícita sobre como continuar.
- Duplo clique, recarga, execução concorrente ou reinício do processo: preservar identidade e histórico; estado interrompido explícito quando necessário.
- Novas pesquisas encontram o mesmo curso: manter evidências adicionais sem duplicação silenciosa.
- Ementa só acessível após cadastro: pendência manual, nunca conclusão curricular por existir um botão de download.
- Arquivo manual substitui uma versão anterior: preservar ambas e explicar qual avaliação é atual.
- Conta tenta acessar URL de outro programa: negar conteúdo, inclusive arquivos e evidências.
- Acervo legado já vinculado ou seleção repetida: não transferir propriedade ou duplicar dados silenciosamente.
- Agente sem autorização, indisponível ou sem resultados: status honesto e recuperação explícita.
- Próximas capacidades futuras: nenhuma transição anuncia vagas pesquisadas, bibliografia gerida ou ementa/plano gerado. O kit em construção pode conter apenas materiais do usuário e de cursos, sem vagas, bibliografia ou perfil.

## Success Criteria

### Measurable Outcomes

- **SC-001** Uma pessoa conclui landing → login Google → criação somente por texto → acompanhamento → reabertura do mesmo programa; o teste registra identificador único e estados persistidos.
- **SC-002** Dois usuários de teste não conseguem listar, abrir, baixar, alterar ou acionar pesquisas dos programas do outro, inclusive por acesso direto.
- **SC-003** Um exemplar legível de cada formato aceito e uma URL acessível resultam em síntese de conteúdo útil, pertinência ao pedido, localização na fonte e limitações rastreáveis por entrada; exemplares inválidos/parciais exibem diagnóstico sem sucesso falso.
- **SC-004** O conjunto de validação distingue corretamente ementa útil, texto superficial/lista de cursos, material parcial, falha e download condicionado a cadastro, sem promover os casos insuficientes a coleta completa.
- **SC-005** Uma pesquisa adicional e uma inclusão manual atualizam o mesmo Research Kit, preservando os resultados e materiais da primeira execução.
- **SC-006** A revisão pelo navegador permite encontrar referência, ementa, original e pendência e incorporar um download manual sem usar diretórios locais.
- **SC-007** A vinculação autorizada de programa legado conserva identificadores, histórico e hashes de todos os arquivos anteriores; outra conta não consegue reivindicá-lo.
- **SC-008** Recarregar, expirar sessão ou interromper execução não duplica programa nem dispara consumo automático; a situação e a recuperação ficam explícitas.
- **SC-009** Fluxos principais são verificados no navegador em desktop e celular e por teclado, sem impedir criação, consulta ou upload por problemas de layout ou foco.
- **SC-010** Google login, pesquisa externa, coleta e análise integrada recebem evidências reais separadas dos testes simulados. Ausência de prova obrigatória impede declarar a feature integralmente concluída.
- **SC-011** Pesquisa de vagas é reconhecível como opcional e futura; consolidação/análises do kit são futuras. A navegação não exige vagas para continuar e não simula essas funcionalidades. Materiais coletados aparecem como parte do kit em construção.

- **SC-012** Em um programa com anexos do usuário e materiais pesquisados, a revisão distingue as duas origens, permite selecionar uma referência fora da priorização do agente e recupera pedido e entradas aceitas após falha do agente, sem confundir seleção com coleta concluída.

## Assumptions and Dependencies

- Esta especificação registra a decisão explícita de evoluir de uso local individual para contas Google com acervos privados. Não autoriza deploy nem altera implicitamente a constitution.
- No sdd-plan, a restrição histórica de operação local individual deve ser conciliada formalmente com a decisão de contas privadas. Os princípios de preservação, proveniência e cobertura honesta continuam obrigatórios.
- A autorização anterior do Codex local vale para a conta e os limites autorizados; não constitui autorização para outras pessoas consumirem essa conta. O plano deve definir operação e autorização do agente por usuário antes de habilitar consumo para outras contas.
- Configuração de login Google, permissões mínimas, operação das contas, limites de upload/análise e execução do agente serão detalhados no plano. O compromisso de persistência começa com a criação confirmada do programa; recuperação automática de rascunhos anteriores à criação não é exigida nesta entrega.
- A origem e o responsável pelo acervo legado precisam ser verificados no procedimento de vinculação; simples login ou conhecimento de um identificador não comprova propriedade.
- Entrada de URLs significa analisar/coletar recursos acessíveis, sem submissão automática de credenciais.
- A imagem inspira estrutura e hierarquia; integrações, gravação, créditos, trial e funcionalidades não confirmadas não integram o escopo.
- Componentes existentes de pesquisa, coleta e painel devem ser aproveitados onde compatíveis, sem assumir que a pesquisa atual já realiza a coleta curricular completa.
- Etapas futuras terão especificações próprias; seu detalhamento não bloqueia a entrega utilizável do Research Kit. Isso inclui vagas opcionais, bibliografia (com indicações e arquivos PDF/EPUB), análises curriculares e onboarding com currículo.

## Clarifications

### Session 2026-12-02

- Q: Para quem será o login Google? → A: Contas individuais, cada pessoa com seus programas privados; publicação separada.
- Q: Qual é a primeira entrega do agente? → A: Pesquisar cursos de referência e analisar anexos, apresentando fontes, ementas e lacunas; iniciar um workflow com Research Kit, pesquisa de vagas e depois criação do kit do curso.
- Q: O Research Kit permite novas pesquisas? → A: Sim, o usuário pode pedir outros cursos, aproveitando a capacidade já construída.
- Q: Até onde implementar nesta entrega? → A: Research Kit completo; pesquisa de vagas e kit do curso visíveis como próximas etapas, detalhadas em futuras especificações.
- Q: Quais entradas aceitar? → A: Texto, arquivos locais PDF, DOCX, TXT/Markdown e XLSX e URLs de materiais; Drive, OneDrive e gravação ficam para depois.
- Q: Como tratar o acervo local anterior? → A: Permitir vinculação explícita dos programas existentes à conta do responsável, preservando arquivos e histórico.

### Master Plan Alignment Update (2026-12-02)

As respostas abaixo atualizam a terminologia das respostas iniciais desta sessão: kit é o acervo em construção; a capacidade futura é sua consolidação/análise, e vagas são opcionais.

- Q: Pesquisa de vagas é obrigatória? → A: Não, é opcional; registrar no plano mestre e refletir no fluxo.
- Q: Como incorporar o perfil do aluno? → A: Futuramente permitir incluir currículo no onboarding; não implementar nesta feature.
- Q: O que compõe o kit do curso? → A: Insumos/arquivos brutos do usuário, pesquisa de cursos, vagas e bibliografia; bibliografia; e análises.
- Q: Como funciona a bibliografia? → A: Usuário pode pedir recomendações ou sugerir livros para o agente avaliar. Pode haver somente indicação de leitura ou arquivo PDF/EPUB; arquivo recebido também é insumo.
- Q: Quais análises integram o kit? → A: Análise de mercado com requisitos de vagas e análise de cursos para propor ementa/plano estruturado; requisitos de vagas podem melhorar a cobertura quando disponíveis.

## Specification Review

As oito categorias de clarificação foram verificadas: escopo, dados, UX, não funcionais, integrações, casos de borda, restrições/terminologia e conclusão. A revisão sdd-specify de 2026-12-02 incorporou as respostas existentes, sem novas perguntas: não surgiu ambiguidade de produto que exigisse nova decisão. Foram explicitadas classificação de origem, seleção de referências, entregável da análise e fronteira de persistência. Não há marcadores de clarificação pendentes. Escolhas de arquitetura, limites operacionais e conciliação formal da constitution pertencem ao sdd-plan, com os gates explícitos acima.

As histórias são verificáveis separadamente sobre a base de acesso e isolamento da US1; não significam que coleta ou importação possam ser publicadas sem autenticação. A US1 já entrega entrada e espaço privado com consulta aos programas autorizados, sem depender das novas rotinas de análise.

Os scripts new-feature.ps1 e o template spec-template.md não existem neste checkout; a estrutura sequencial foi criada manualmente, sem alterar scripts, implementação ou dados coletados.

