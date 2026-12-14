# Quickstart — Verificação da Feature 001

## Estado atual e pré-requisitos

A CLI e a skill de produto estão implementadas. Este roteiro verifica seu comportamento local e a obtenção de materiais reais. Os cinco contratos devem permanecer verdes e travados; os resultados reais e eventuais pendências ficam em evidence/real-validation.md.

Windows/PowerShell, Node.js >=22 (verificado: 22.16.0), diretório J:/NeoStudy. Nenhuma instalação npm na raiz. Para a regressão legada, manter o pacote Playwright já instalado no subdiretório de vagas. Não renomear nem reutilizar a pasta legada como novo projeto.

Para pesquisar e capturar fontes ao vivo, a sessão do agente precisa ter ferramentas de busca/navegação e capacidade de salvar bytes locais. Não adquirir API paga, fornecer dados pessoais ou iniciar deploy. Falta de capacidade real é pendência, não evidência de sucesso.

## Checagens automatizadas

~~~powershell
powershell.exe -NoProfile -ExecutionPolicy Bypass -File .planning/scripts/powershell/check-prerequisites.ps1 -Stage execute -Slug 001-pesquisa-cursos-referencia -Json
powershell.exe -NoProfile -ExecutionPolicy Bypass -File .planning/scripts/powershell/check-contract-tests.ps1 -Slug 001-pesquisa-cursos-referencia
node --test --test-reporter=tap tests/contracts/001-pesquisa-cursos-referencia.test.cjs
node --test tests/cursos/project.test.cjs tests/cursos/references.test.cjs tests/cursos/materials.test.cjs tests/cursos/adapters.test.cjs tests/cursos/cli.test.cjs tests/cursos/e2e.test.cjs
node --test 123456789asd-Foward-Engineer/scripts/linkedin/coletar.test.cjs
node --check scripts/cursos.cjs
~~~

Executar também node --check em cada .cjs novo/alterado de lib/cursos. Não há build, tsc ou lint configurado na raiz. Contratos devem ficar 5/5 verdes; verificador deve informar LOCK OK: 5 contratos. Suíte legada deve manter 3/3 verdes. E2E local usa fontes/arquivos fictícios e não substitui o cenário externo abaixo.

## Fluxo ponta a ponta real

1. Na skill neostudy-cursos, iniciar Forward Deployed Engineer. Registrar o GUID e o caminho retornados. Conferir data/cursos e data/vaga vazia.
2. Iniciar outro projeto de teste de mesmo nome, comprovar GUID distinto, preservar ambos. Retomar o primeiro por seu GUID, sem mudar nome nem apagar arquivos.
3. Pesquisar programas do mundo todo, em qualquer idioma, listar links realmente consultados em português e salvar consultas/limites/evidências em registro persistido. Distinguir programas adjacentes. Priorizar com justificativa, aceitar seleção de outras referências.
4. Em pelo menos uma fonte pública real, preservar a página que contém o conteúdo programático integralmente disponível. Conferir o primeiro e o último tópico e eventuais abas/arquivos vinculados; registrar limitações da fonte e modo de captura.
5. Em uma fonte com arquivo original público acessível, baixar bytes reais, conferir tipo/conteúdo, tamanho e SHA256 e abrir o arquivo para verificar que não é página de erro/login disfarçada. Se não houver tal arquivo nas fontes encontradas, deixar este caso explicitamente pendente; não fabricar um PDF para provar coleta externa.
6. Para fonte que exija e-mail/cadastro/login, registrar link, motivo e próximo passo sem enviar dados. Se nenhuma fonte real apresentar essa condição, preservar a validação local desse estado como local e registrar ausência de caso real; não inventar restrição de acesso.
7. Se o usuário fornecer o arquivo de uma pendência real, incorporar com referência/origem e avaliação; conservar o original baixado e qualquer versão anterior. Material não verificado mantém a pendência aberta. Sem arquivo fornecido, registrar essa parte real como pendente.
8. Reexecutar uma coleta e retomar o projeto em outra sessão, confirmar histórico/bytes anteriores e novas tentativas. Gerar relatório em português, com links, caminhos, hash, cobertura e pendências.
9. Guardar evidência sanitizada em .sdd/specs/001-pesquisa-cursos-referencia/evidence/real-validation.md: datas, GUID usado, URLs, caminhos dos arquivos, hashes, verificações feitas e pendências. Não incluir cookies, credenciais ou dados pessoais submetidos a formulários.

Fontes inexistentes, bloqueadas ou incapacidade de salvar um arquivo real não podem ser declaradas aprovadas por fixtures. O executor pode concluir partes locais e registrar a pendência, mas não declarar conclusão integral contra a constitution enquanto faltarem evidências reais obrigatórias das integrações alteradas.

## Recuperação e critérios finais

- Lock ocupado: confirmar processo ativo e projeto correto; não remover automaticamente. Lock abandonado só é tratado após inspeção do processo e dos snapshots, registrando a recuperação. Não apagar órfãos para liberar espaço durante validação.
- Snapshot publicado corrompido: erro explícito, preservar arquivo e investigar; não escolher silenciosamente uma versão antiga.
- Nome inválido, ID com caminho e captura com nome inseguro: verificar rejeição/normalização sem escrita fora do projeto.
- README e skill devem explicar comandos, estados, retorno 0/1/2, limitações e diferença entre material original e derivado.
- Dados e scripts de vagas anteriores permanecem preservados. Não há hardware físico específico nem gate de deploy/publicação nesta feature.
