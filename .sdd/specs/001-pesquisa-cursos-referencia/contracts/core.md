# Public Contract — Núcleo e CLI

## Módulo público

CommonJS: require('./lib/cursos/index.cjs'). Assinaturas já criadas como stubs. Todas retornam Promises; validação de entrada rejeita a Promise com erro que tenha code estável e mensagem em português. Não exigir dependência do agente ou rede para importar o módulo.

- createProject({root, name}) -> {id, name, directory}. root existente e explícita; UUID v4; pasta nova; erro INVALID_NAME se vazio; normalização documentada para caracteres de nome. Não aceitar caminho no nome para definir destino.
- openProject({root, id}) -> mesma forma. id deve ser GUID v4, senão INVALID_PROJECT_ID. Buscar somente diretórios filhos da raiz cujo nome comece pelo GUID; confirmar project.json e localização real; ausente PROJECT_NOT_FOUND; múltiplos candidatos PROJECT_AMBIGUOUS.
- recordSearch(project, {topic, queries, limitations, references}) -> registro persistido. references seguem data-model.md; validação rejeita entrada sem URL, relevância, data ou explicação de reputação. Array vazio válido com resultado explícito.
- collectReferences(project, {referenceIds?, acquire}) -> resultado do lote. Resolver seleção conforme data-model.md; acquire é função assíncrona invocada com cada referência validada; nenhuma aquisição paralela nesta fase. Persistir cada tentativa antes de seguir para a próxima fonte.
- importManual(project, {referenceId, file, sourceUrl, assessment}) -> material/tentativa persistidos. Lê arquivo fornecido explicitamente, copia bytes sem alterar o original, valida origem e avaliação, registra method=manual; não encerra automaticamente uma pendência.
- getReport(project) -> projeção descrita em data-model.md; leitura sem rede e sem mutação. Campos exigidos pelos testes: attempts, materials, pending, coverage, complete, markdown.

Erros públicos adicionais: PROJECT_BUSY, INVALID_REFERENCE, INVALID_SELECTION, INVALID_CAPTURE, PATH_OUTSIDE_PROJECT, CORRUPT_STATE, UNSUPPORTED_SCHEMA. Incluir contexto público suficiente, sem conteúdo de cookies, cabeçalhos de autorização ou variáveis de ambiente.

## Porta de aquisição

acquire(reference) -> um dos seguintes resultados:

- {status:'obtained', bytes:Buffer, filename, kind:'page'|'file', mediaType, sourceUrl, obtainedAt, assessment, captureMode?}. Para página HTTP usar captureMode=http_response; captura de navegador rendered_dom. Ausência em fixtures existentes aceita por compatibilidade, com indicação conservadora na persistência.
- {status:'pending_manual', reason, actionUrl, nextAction}.
- {status:'unavailable', reason, actionUrl?}.
- Rejeição da Promise -> tentativa failed. Sanitizar erro e continuar; erros internos de storage/integridade não são falhas da fonte e devem interromper o lote.

Sem bytes não há material. Extensão/HTTP 200 não comprovam que o arquivo é o tipo esperado. O adaptador confronta Content-Type e assinatura básica quando aplicável e não entrega página de login como PDF.

## CLI planejada

Comandos executados a partir da raiz; a CLI não existe ainda. Saída JSON por padrão para o agente; report aceita --format markdown. Erros em stderr; códigos 0 sucesso operacional, 2 execução concluída com pendências/falhas de fontes, 1 erro de entrada/persistência. O comando report retorna 0 quando gera relatório, mesmo que complete=false: o estado de cobertura fica no JSON/Markdown.

~~~powershell
node scripts/cursos.cjs create --root . --name 'Forward Deployed Engineer'
node scripts/cursos.cjs resume --root . --id GUID
node scripts/cursos.cjs search --root . --id GUID --input pesquisa.json
node scripts/cursos.cjs collect --root . --id GUID --input aquisicoes.json
node scripts/cursos.cjs import-manual --root . --id GUID --reference REF --file arquivo.pdf --source-url https://example.org/programa --assessment avaliacao.json
node scripts/cursos.cjs report --root . --id GUID --format markdown
~~~

GUID e REF são valores retornados pelos comandos anteriores, não caminhos literais. Nenhum projeto é selecionado implicitamente.

pesquisa.json contém o objeto de recordSearch. aquisicoes.json: {referenceIds?:[], sources:[{referenceId, mode:'http'|'capture', url?, file?, metadata?}]}. mode=http aceita URL pública e avaliação opcional, nunca headers/cookies pessoais. mode=capture lê arquivo local exportado integralmente pela ferramenta do agente; metadata contém kind, mediaType, sourceUrl, obtainedAt, captureMode, assessment. Ausência de avaliação resulta em parcial. O usuário seleciona todos passando todos os IDs explicitamente. A CLI associa cada origem ao ID e injeta o adaptador apropriado; não interpreta HTML universalmente.

Não há endpoint HTTP neste plano. Este documento fixa uma API de módulo e uma superfície CLI que poderão receber outro ponto de entrada depois.

## Aquisição de página e brochure (T027)

O retorno obtained aceita accessReviewed:boolean e accessRestriction opcional com {status:'pending_manual',actionUrl,reason,nextAction}. Um formulário auxiliar não deve descartar um currículo público presente na página. Havendo conteúdo público e brochure restrita, preservar os bytes públicos e registrar a restrição separadamente; report deve manter o histórico e distinguir restrição de acesso de cobertura parcial.
