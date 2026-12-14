# Modelo aditivo
No snapshot existente, learningProgram opcional contém prompt original, createdAt e requestId idempotente. researchRuns é uma lista versionada com id, prompt, status, datas, consultas, referência IDs, limitações, progresso, erro e evidence.
Estados: queued → running → completed/no_results/failed. Reinício explícito pode converter queued/running em interrupted, sem reexecução automática.
Respostas originais ficam em data/pesquisas/<uuid>-pesquisa.json, com SHA256, bytes e data no snapshot. São evidências de pesquisa, não materiais de currículo.
Projetos antigos são descritos a partir dos dados existentes, sem gravação ou migração. legacySearches expõe consultas reais já persistidas.
ownerPid identifica o processo que enfileirou a execução. No boot, processos vivos são preservados; pesquisas de processo encerrado ficam interrompidas sem consumo automático.
