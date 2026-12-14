# Programas de aprendizagem e pesquisa inicial
Status: Convergida
Data: 2026-12-02

## Escopo
Página inicial para criar um programa de aprendizagem a partir de palavra-chave ou descrição em linguagem natural, iniciar sua pesquisa e acessar programas existentes/em criação. O projeto por GUID é o programa de aprendizagem; referências encontradas são cursos/programas de referência, entidades distintas na interface.
Fora de escopo: gerar currículo final, matrícula, pagamentos, deploy e submissão de formulários pessoais.

## User Stories
### US1 — Começar (P1)
Informar o que quero aprender e criar um programa, com nome opcional. O texto original fica preservado, uma pesquisa é registrada e o usuário entra no programa sem esperar sua conclusão.
### US2 — Retomar (P1)
Ver meus programas, nomes, datas, situação e número de referências; abrir qualquer um e encontrar a pesquisa relacionada e o acervo existente.
### US3 — Acompanhar e recuperar (P1)
Acompanhar pesquisa em andamento, consultas, resultados, falhas e limitações. Reabrir ou atualizar sem duplicar o programa. Reinício do servidor deixa interrupção explícita, sem novo consumo automático; nova tentativa conserva o histórico.

## Functional Requirements
- FR-001 DEVE criar projeto isolado por GUID a partir de texto não vazio, preservando descrição original e nome opcional.
- FR-002 DEVE iniciar execução assíncrona de pesquisa pelo mecanismo configurado e autorizado, sem simular resultados ou reutilizar pesquisa de outro tema.
- FR-003 DEVE apresentar estados em fila, pesquisando, referências encontradas, sem resultados, falha e interrompida, separando execução de qualidade curricular.
- FR-004 DEVE listar programas antigos e novos sem migrar ou perder dados; programa com pesquisa concluída continua em criação, sem afirmar currículo final pronto.
- FR-005 DEVE mostrar solicitação original, consultas realmente executadas, resultados, proveniência, limites e histórico por programa.
- FR-006 DEVE preservar a saída real do pesquisador com hash; referências sem conferência curricular começam não avaliadas e reputação sem evidências continua insuficiente.
- FR-007 DEVE impedir duplo envio, concorrência no mesmo programa e promoção de execução sem prova de busca externa.
- FR-008 DEVE registrar falhas/reinícios e permitir pesquisa novamente sem apagar dados anteriores.
- FR-009 DEVE conservar os fluxos atuais de acervo, cadastro e importação manual, inclusive links por GUID.

## Key Entities
learningProgram opcional no snapshot; researchRuns imutáveis por versão; respostas de pesquisa registradas com SHA256; referências existentes.
## Measurable Outcomes
Criação e acompanhamento demonstrados no navegador em fixture; pesquisa externa real validada separadamente quando o mecanismo for autorizado; todos os programas legados acessíveis sem alteração dos materiais; estado de pesquisa persiste após recarregar.
## Assumptions
Uso local individual e modo contínuo permanecem autorizados. O usuário escolhe como autorizar um pesquisador próprio, porque a ferramenta de busca da conversa não é um serviço disponível ao processo web.
## Clarifications
Usuário autorizou explicitamente: Sim, usar o Codex local conectado, com sua conta e limites/créditos. O pesquisador concreto foi integrado e validado em pesquisa externa real isolada.
