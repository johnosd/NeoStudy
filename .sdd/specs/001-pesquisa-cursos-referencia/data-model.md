# Data Model — Feature 001

## Persistência e identidade

project.json imutável: schemaVersion:1, id (UUID v4), name (entrada original), slug (nome seguro), createdAt ISO UTC. directory é localização absoluta retornada pela API, calculada na leitura, não identidade persistida nem caminho portátil obrigatório.

Cada projeto contém state/00000001.json e revisões posteriores imutáveis. Cada snapshot contém schemaVersion:1, revision, projectId, writtenAt, searches[], references[], materials[], attempts[], collections[]. Estado vazio é válido. Leitura escolhe a maior revisão publicada; corrupção nessa revisão produz erro explícito, nunca retorno silencioso a uma revisão antiga.

Caminhos persistidos de materiais são relativos ao projeto. A API retorna material.path absoluto validado; mudar a localização da raiz mantém vínculos relativos. Datas de eventos em UTC; relatórios ao usuário em português, com fuso explicitado quando convertido.

## Search

id, createdAt, topic, queries[] (consultas realmente usadas), limitations[], references[] (IDs). O agente entrega resultados reais estruturados; o núcleo não afirma que realizou busca. Uma busca vazia é registrada com suas limitações. Consultas e evidências podem ter qualquer idioma; explicações de domínio são em português.

## Reference

id (ID lógico estável dentro do projeto), name, provider (texto ou null), url (página consultada), language (texto ou null), consultedAt, relationship (direct | adjacent | unknown), relevance (justificativa em português), reputation, prioritized (boolean), links[] opcionais para outros endereços do mesmo programa.

reputation: state (documented | insufficient), evidence[] de {url, description}, explanation. state=documented exige ao menos uma fonte e afirmação verificável; state=insufficient exige explicação de ausência de prova. Isso não transforma uma referência em recomendação de compra nem em ranking absoluto.

Não deduplicar só por nome ou domínio. Mesma instituição pode oferecer programas distintos. Redirecionamentos/URLs equivalentes podem sugerir duplicata; fusão exige evidência e preserva aliases e o histórico. O executor pode manter IDs distintos enquanto a equivalência não for confirmada.

## Collection e seleção

Collection: id, createdAt, referenceIds[], selection (explicit | prioritized). Guardar cada seleção no histórico. IDs explícitos inválidos geram erro antes da aquisição; array vazio produz operação sem fontes e mensagem clara. Ausência de referenceIds usa os prioritized persistidos.

## Attempt

id, collectionId quando houver, referenceId, startedAt, finishedAt, method (automatic | manual), status (obtained | pending_manual | unavailable | failed), reason, actionUrl e nextAction quando pertinentes, materialId quando obtido. reason nunca expõe credenciais/cookies; só metadados públicos necessários.

Tentativas históricas nunca são apagadas. Uma falha em uma referência não deve virar falha de todas. Problema de persistência/integridade interrompe a execução com erro explícito; não pode ser ignorado como falha externa.

## Material

id, referenceId, sourceUrl (URL efetiva do material), referenceUrl, obtainedAt, method (automatic | manual), kind (page | file), mediaType, originalFilename, relativePath, sha256, byteLength, assessment, derivedFrom opcional.

A evidência de página preserva bytes HTML ou captura DOM em HTML obtida pelo navegador; captureMode distingue http_response de rendered_dom. Captura DOM representa o documento entregue/renderizado, não os bytes da resposta HTTP original. Uma captura extraída por ferramenta precisa ser exportada integralmente: se só houver texto parcial em resposta truncada, não registrar como HTML/arquivo original integral. Texto/Markdown de ementa extraída é derivado e referencia seu original.

assessment: completeness (integral | partial), reason, isSummary, missingParts[], checkedParts[], verified opcional. Toda integralidade é relativa à fonte e às partes verificadas. isSummary=true ou missingParts não vazia impede integral; ausência de avaliação suficiente resulta em parcial. verified=true é obrigatório para encerrar uma pendência após importação manual. O hash prova integridade dos bytes guardados, não completude ou autenticidade.

Nova versão recebe novo id/caminho; material anterior permanece. Mesmo hash para a mesma referência pode reutilizar o artefato, conservando uma nova tentativa e sua proveniência. Nunca deduplicar removendo a origem de uma obtenção.

## Pendências e relatórios (projeções)

getReport retorna project, references, materials (histórico), attempts (histórico), selectedReferenceIds (união das referências já selecionadas), notSelected, pending (pendências manuais ativas), coverage e complete, além de markdown em português.

pending contém referenceId, actionUrl, reason, nextAction e origem da pendência. Arquivo parcial ou não verificado não encerra a pendência manual. Importação integral verificada encerra a pendência ativa sem apagar o histórico.

coverage conta cada referência selecionada uma vez, segundo sua evidência válida mais recente e o estado atual: integral, partial, pending_manual, unavailable, failed, not_attempted. Versões anteriores continuam em materials, sem inflar contagem. Nova falha não apaga evidência anterior; exibir falha de atualização e manter a cobertura já comprovada. pending e partial podem coexistir para uma referência: coverage prioriza pending_manual, e os materiais parciais continuam listados.

complete é verdadeiro somente com seleção não vazia, todas as referências selecionadas integrais, nenhuma pendência ativa e nenhum material atual com lacuna conhecida. Significa cobertura da seleção, nunca da internet. Referências não selecionadas e limitações das buscas são sempre mostradas.

## Revisão de acesso público (T027)

Material pode registrar accessReviewed=true quando o adaptador efetivamente obteve a resposta pública, e accessRestriction com link/motivo/próximo passo quando o conteúdo da página é público mas uma brochure vinculada exige cadastro. Nesse caso, preservar o original e registrar uma tentativa adicional pending_manual para a brochure.

Uma nova obtenção automática com acesso público revisto e sem restrição vigente encerra um bloqueio de acesso anteriormente registrado, inclusive se a cobertura do programa continuar parcial. Isso corrige classificações anteriores sem apagar tentativas. A regra de arquivo manual é distinta e permanece: integralidade verificada para encerrar sua pendência.

Importação manual sem verified=true permanece parcial mesmo quando não havia pendência anterior (T028). A declaração de integralidade sem revisão não torna complete verdadeiro.
