# Handoff
## Contexto
J:/NeoStudy, sem git. Node CommonJS. Modo contínuo autorizado; executar 003-painel-cursos. Stack local mínima sem build.
## O que a feature entrega
US1 consulta; US2 pendências e arquivos manuais sem promoção automática; US3 cadastro.
## Leitura obrigatória, em ordem
spec.md, plan.md, tasks.md, data-model.md, contracts/http.md, quickstart.md e constitution.
## Testes de contrato
tests/contracts/003-painel-cursos.test.cjs, cinco contratos; node --test nesse arquivo; node scripts/check-contract-tests.cjs --slug 003-painel-cursos. Travas 001 e 002 preservadas.
## Stubs criados
lib/painel/service.cjs: seis funções públicas não implementadas.
## Armadilhas já mapeadas
Revisão editorial documental difere da automática; upload não resolve verificação; core report pending não inclui todas as lacunas curriculares; originais HTML nunca executam no painel.
## Pendências do Analyze
Nenhuma bloqueante.
## Gate de pronto
Suíte, travas e E2E aprovados; dados reais somente leitura e hashes preservados; docs operacionais. Sem build/lint/tsc configurados.
