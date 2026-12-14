# API e CLI
collectCurriculum(project,{referenceId,acquirePage,allowedHosts?,maxPages=12,maxDepth=3}) retorna relatório curricular persistido.
acquirePage(url) entrega {status,sourceUrl,obtainedAt,title,html,contentText,modules,links,enumerationComplete,expectedCourseCount?,captures?} ou status pending_manual/unavailable/failed com reason/nextAction.
Módulo: {title,topics,locator,scope:'curriculum',captureIndex?}. Capturas adicionais representam painéis renderizados; não resumir html.
evaluateCurriculum(page) -> {status,modules,gaps}; somente conteúdo com evidência verificável conta.
getCurriculumReport(project,{referenceId}) verifica hashes e retorna última execução ou not_evaluated.
CLI: curriculum --root RAIZ --id GUID --reference REF --input config.json; curriculum-report --root RAIZ --id GUID --reference REF [--format markdown].
Config: allowedHosts, maxPages, maxDepth, maxExpansions, timeoutMs, playwrightModule (caminho explícito para módulo Playwright instalado). Núcleo independente do pacote.
Código 0 curricular verified; 2 com lacunas; 1 erro operacional. Report retorna 0 por produzir diagnóstico.
report legado permanece compatível e acrescenta tabela curricular independente.
