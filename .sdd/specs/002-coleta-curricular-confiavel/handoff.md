# Handoff
## Contexto
J:/NeoStudy, sem Git. Node CommonJS, modo contínuo. Próximo: sdd-execute 002-coleta-curricular-confiavel.
## Entrega
P1 utilidade e descoberta/cobertura; P2 ementa/qualidade reais da DSA.
## Leitura obrigatória
spec.md, plan.md, tasks.md, logic/coleta.md, data-model.md, contracts/curriculum.md, quickstart.md e constitution.
## Contratos
tests/contracts/002-coleta-curricular-confiavel.test.cjs: 5 casos vermelhos por stubs, já travados. Trava 001 também deve continuar íntegra.
## Stubs
lib/cursos/curriculum.cjs: três funções, substituir sem alterar contratos.
## Armadilhas
Acordeões podem fechar anteriores; preservar cada painel. Playwright 1.65.2 instalado em coletor legado, usar caminho explícito sem mudar suas dependências. Campos opcionais em snapshots preservam legado.
## Pendências do Analyze
Nenhuma bloqueante; scripts new-feature/template spec ausentes, estrutura criada diretamente. Não alterar infraestrutura para esta feature.
## Gate de pronto
Contratos/travas, regressão, navegador fictício, DSA real, hashes e documentação. Falhas externas tornam cobertura parcial, não podem ser omitidas.

## Execução concluída
8/8 tasks; suite 54/54; ambas travas íntegras. DSA e46b7d2e-6856-4770-b45c-995d038bb834 com 4/4 componentes, 77 seções, 1729 itens. Consulte evidence/real-validation.md. Próximo: sdd-converge 002-coleta-curricular-confiavel. Não repetir scripts de integração ou coleta automaticamente: criam novas versões e alguns são de uso único.
