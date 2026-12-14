# API HTTP local
GET /api/projects -> {projects,defaultProjectId,warnings}
GET /api/projects/:guid -> dashboard {project,programs,counts}
GET /api/projects/:guid/programs/:id -> detalhe {reference,status,pending,materials,syllabus,awaitingReview}
GET /api/projects/:guid/materials/:id -> bytes verificados, attachment
POST /api/projects/:guid/programs -> {name,provider,url,language,relevance}
POST /api/projects/:guid/import -> {referenceId,filename,sourceUrl,base64,note?}
POST exige Origin igual ao servidor e X-NeoStudy: local; JSON somente.
Limite de arquivo 25 MiB. Erros JSON {error,code}; 400 entrada, 403 origem, 404 ID desconhecido, 409 lock, 413 corpo HTTP acima de 36 MiB (arquivo acima de 25 MiB é entrada inválida, 400), 422 integridade e 500 falha interna.
