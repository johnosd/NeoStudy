# Handoff — implementação da Feature 001

## Contexto

J:/NeoStudy, sem Git/branch. Node.js 22.16.0, CommonJS, storage local. Usuário autorizou modo contínuo em 2026-12-02. Feature implementada: 29/29 tasks, cinco fases e checklist de release concluídos. Backlog: Implementada. Próximo comando: `/sdd-converge 001-pesquisa-cursos-referencia`. Não houve deploy ou commit.

## Entrega e leitura

US1/P1 cria e retoma projetos por GUID; US2/P2 registra pesquisa mundial e seleção; US3/P3 preserva originais, cobre pendências e importa arquivos manuais com verificação. Skill: .agents/skills/neostudy-cursos/SKILL.md; CLI: scripts/cursos.cjs; núcleo: lib/cursos/.

Ler, nesta ordem: spec.md (aceite), plan.md (Estado Atual e decisões), tasks.md (fonte da verdade), data-model.md, contracts/core.md, logic/persistencia-e-coleta.md, quickstart.md e .planning/memory/constitution.md. Os arquivos de design foram ampliados pela correção T027; o modelo também registra T028. Não usar o handoff antigo do planejamento para presumir stubs ou modo pausado.

## Contratos e validação

tests/contracts/001-pesquisa-cursos-referencia.test.cjs contém cinco contratos travados; contract-tests.lock permanece íntegro e não foi regravado. Não há stubs restantes nem outras travas. Suíte final integrada: 35/35 verdes, incluindo cinco contratos, 27 complementares e três legados; zero skip/todo. Evidência: evidence/final-tests.tap.

~~~powershell
node --test --test-reporter=tap tests/contracts/001-pesquisa-cursos-referencia.test.cjs tests/cursos/project.test.cjs tests/cursos/references.test.cjs tests/cursos/materials.test.cjs tests/cursos/adapters.test.cjs tests/cursos/cli.test.cjs tests/cursos/e2e.test.cjs 123456789asd-Foward-Engineer/scripts/linkedin/coletar.test.cjs
powershell.exe -NoProfile -ExecutionPolicy Bypass -File .planning/scripts/powershell/check-contract-tests.ps1 -Slug 001-pesquisa-cursos-referencia
node --check scripts/cursos.cjs
~~~

Sintaxe dos módulos lib/cursos também conferida. Skill validada pelo quick_validate.py oficial com PyYAML em uv temporário. Não há npm/build/tsc/lint na raiz. Testes locais não usam fontes externas.

## Evidência real e arquivos úteis

Projeto principal: be57a0ac-343b-4044-be66-f7d9b09cc1cb-forward-deployed-engineer. Abrir seu README.md, referencias.md e relatorio.md. GUID: be57a0ac-343b-4044-be66-f7d9b09cc1cb.

Foram encontrados 12 programas e selecionados 11. Há originais de 10 programas, incluindo PDFs IIITB de 26 páginas e GSDC de 14. Com revisões e derivados: 24 artefatos, todos com hash/proveniência. A seleção tem quatro publicações integrais em relação à fonte, cinco parciais e duas pendências manuais; complete=false é o estado da coleta, não falha de implementação.

Ler evidence/real-validation.md, evidence/report-final.json e evidence/extraction-index.json. O segundo projeto 5f956c47-a19f-4708-8dc6-338c50e045a7-forward-deployed-engineer é vazio e preservado para provar nomes repetidos sem colisão.

Pendências de conteúdo: HTTP 403 do DataCamp; brochure iHUB IIT Patna/Emeritus exige dados pessoais; PDF anunciado pela The Data School sem link direto obtido (HTML completo preservado); Infinity Labs não selecionado após falha de consulta. Não houve arquivo do usuário para download restrito: importação manual comprovada localmente, sem alegar entrega real de formulário.

## Armadilhas e correções

- Data/vaga é singular nos cursos novos; legado data/vagas não foi migrado.
- Núcleo sem rede; adaptadores e ferramentas do agente separados. Não criar servidor ou escolher stack web por consequência desta feature.
- Não editar teste travado, lock ou verificador; não executar --write.
- T027/R-008: currículo público não deve ser descartado por login/newsletter auxiliar. Brochure restrita fica separada. Nova obtenção pública revista pode encerrar falso bloqueio anterior, sem transformar cobertura parcial em integral.
- T028/R-009: material manual sem verified=true permanece parcial mesmo sem pendência prévia.
- T029/R-010: filtros IPv4 especiais não recusam faixas públicas vizinhas por máscara excessivamente ampla.
- Snapshots publicados e originais são preservados; falha de storage interrompe o lote; lock abandonado exige inspeção, sem limpeza automática.
- Scripts em evidence/ podem acrescentar tentativas/artefatos se reexecutados. Não rodá-los automaticamente durante convergência.
- PyYAML/PyMuPDF foram temporários de validação/extração; nenhuma dependência externa de runtime adicionada à raiz.

## Pendências do Analyze e próximo gate

Analyze do planejamento não tinha achados. Correções de execução foram registradas em T027–T029 e R-008–R-010; nenhuma lacuna de implementação conhecida permanece. sdd-converge deve auditar o estado real contra spec/plano/tasks e preservar as pendências de conteúdo descritas acima.

Não há gate de hardware físico, deploy ou CI configurado. Commit não criado: diretório sem Git. Se o usuário iniciar versionamento depois, agrupamento sugerido: `feat(cursos): pesquisa e coleta auditável de programas de referência`.
