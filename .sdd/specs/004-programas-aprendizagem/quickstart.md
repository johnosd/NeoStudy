# Verificação
Abra http://127.0.0.1:4317/ para ver a nova tela inicial e seus programas existentes.
Clique Abrir programa para consultar pesquisa relacionada, histórico e cursos de referência; cadastro e upload anteriores permanecem.
Preencha O que você quer aprender?, nome opcional e clique Criar programa e pesquisar. O Codex local conectado executa a pesquisa autorizada; estado e resultados ficam no programa. Contas/limites continuam os do login local. E2E fictício e prova externa real estão separados nas evidências.
Com pesquisador injetado em fixture, node scripts/test-aprendizagem-browser.cjs comprova criação→execução assíncrona→reabertura→lista→pesquisa relacionada, falha e celular.
node scripts/test-painel-browser.cjs comprova regressão do acervo. node --test tests/cursos/*.test.cjs tests/contracts/*.test.cjs tests/painel/*.test.cjs tests/aprendizagem/*.test.cjs 123456789asd-Foward-Engineer/scripts/linkedin/coletar.test.cjs:82 aprovados.
