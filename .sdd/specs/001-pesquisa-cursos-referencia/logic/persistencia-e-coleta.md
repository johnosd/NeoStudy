# Logic — Persistência, seleção e cobertura

## Writer local e snapshots

1. Resolver root com realpath. Nome de curso é normalizado para slug sem separadores, pontos especiais, nomes reservados Windows ou componente vazio; conservar name no project.json. mkdir não recursivo para reservar a pasta UUID; colisão gera novo UUID, nunca reutilização silenciosa.
2. Criar data/cursos, data/vaga e state; criar project.json por escrita exclusiva. Retornar sucesso somente após primeira revisão válida. Se a inicialização falhar, não apagar evidência preexistente; informar localização incompleta.
3. openProject valida UUID, prefixo do diretório, project.json e realpath dentro da raiz. Não seguir junction/symlink de projeto/material para fora do destino. Usar relação de caminho real, sem teste frágil de prefixo textual.
4. Para mutação, adquirir .write.lock por flag wx; lock existente retorna PROJECT_BUSY. Não aguardar indefinidamente nem remover lock automaticamente. Registrar PID/data como diagnóstico, não como prova suficiente de que o lock está abandonado.
5. Ler a maior revisão numérica committed. O schema e todos os vínculos são validados. Não ignorar revisão corrompida; retornar CORRUPT_STATE. Revisão inicial vazia é estado válido.
6. Artefatos novos são escritos com nomes gerados pelo núcleo, exclusivos, dentro de data/cursos; o nome vindo da fonte só compõe uma versão sanitizada. Stream/bytes completos antes de registrar material. Hash SHA256 sobre bytes persistidos; sem resumo, tradução ou truncamento.
7. Construir próxima revisão cumulativa; escrever temporário e concluir por rename no mesmo diretório. Lock serializa os writers; revisão final nova nunca deve substituir existente. Leitores ignoram temporários, nunca snapshots publicados.
8. Finalmente liberar somente o lock adquirido pela própria operação. Interrupção abrupta pode deixar lock e artefatos órfãos. Recuperação é explícita e conservadora, sem limpeza automática. Esta fase protege contra interrupção do processo; não promete tolerância certificada a perda de energia.
9. Uma coleta pode manter o lock durante o lote, mas DEVE publicar revisão após cada tentativa. Importações repetidas preservam versões e tentativas. Testes complementares cobrem colisão, lock ocupado, snapshot corrompido, falha de gravação e nomes/links perigosos.

## Seleção e priorização verificável

O agente pesquisa usando ferramentas disponíveis, registra consultas, URLs realmente consultadas e limites da busca. Lista em português: nome, provedor, link, idioma, relação com tema, evidência de reputação e prioridade. Fontes adjacentes são rotuladas. Alegação de reputação deve apontar para evidência concreta; ausência vira insufficient.

A skill ordena por relação temática e força das evidências disponíveis; empate não implica diferença comprovada de reputação. Marca prioritized somente com justificativa explícita derivável de relevance e reputation.explanation. Nenhum score numérico universal ou número mínimo artificial é necessário.

O núcleo valida o registro sem inventar avaliação. Prioridade recebida não significa reputação comprovada. Não restringir idiomas/fontes ao inglês e português. Pesquisar com variações do tema, consultar as páginas das instituições e registrar referências encontradas sem prometer exaustividade.

~~~text
ids = options.referenceIds fornecido ? validar(options.referenceIds)
                                    : references onde prioritized == true
se ids vazio: registrar resultado sem fontes; não adquirir tudo
para id em ids:
  obter referência validada
  tentar acquire(reference)
  se aquisição lançar erro externo: resultado = failed com motivo público
  se acquired: validar bytes e proveniência; avaliar cobertura; gravar material
  se restrito: registrar pending_manual + URL + próximo passo
  se removido/sem material público identificado: registrar unavailable com motivo
  publicar revisão com tentativa
  se persistência falhar: interromper com erro interno; não fingir continuidade
~~~

## Aquisição concreta

- acquire-http.cjs usa fetch do Node, sem sessão/cookies/autorização, somente GET público. Validar URLs HTTPS sem credenciais, rejeitar destinos locais/privados por política do adaptador; revalidar redirecionamentos, limitar a 5. HTTP 401/403 ou página de cadastro/login/desafio vira pendência manual explícita, sem tentativas de contornar o acesso. 404/410 -> unavailable; 429/timeouts/5xx -> failed com motivo, sem retry automático ilimitado.
- Limitar timeout e bytes sem truncamento silencioso. Uma resposta incompleta não é um arquivo original integral. Content-Type inesperado precisa ficar explícito.
- Página dinâmica: agente navega com ferramenta disponível, abre abas/seções do programa, expande conteúdo e exporta captura HTML/DOM integral e, quando disponível, arquivo original por seu link. Se a ferramenta não conseguir exportar o conteúdo integral, registrar limitação e pendência; resposta textual truncada de ferramenta não serve como arquivo original.
- acquire-capture.cjs lê bytes exportados localmente e metadados públicos. Não busca rede. A captura é automática quando produzida pela ferramenta do fluxo; download entregue pelo usuário usa importManual.
- Preservar arquivo real acessível no formato original. O HTML completo pode ser preservado como evidência com extração da ementa em arquivo derivado; não usar extração resumida como substituto.
- Não acoplar o núcleo a um MCP específico; a skill identifica ferramentas disponíveis por capacidade e segue suas instruções aplicáveis. Se pesquisa/navegação não estiver disponível, registrar limitação, trabalhar com URLs/arquivos já fornecidos e não alegar pesquisa externa.

## Avaliação conservadora

~~~text
completeness = partial
se assessment existe e reason não vazio e checkedParts não vazio
   e assessment.completeness == integral
   e isSummary == false e missingParts vazio:
     completeness = integral
se isSummary == true: completeness = partial
se missingParts não vazio: completeness = partial
se importManual e verified != true: pendência manual continua aberta
se importManual e avaliação integral verificada: encerrar pendência ativa
~~~

Mesmo uma avaliação integral deve informar que se refere à publicação consultada. Conferir todas as partes identificadas, não inferir módulos não publicados. verified é a declaração de revisão explícita de quem opera o fluxo, registrada como evidência; não é perícia automática dos bytes.

Relatório em português lista materiais originais e derivados, histórico de tentativas, referências não selecionadas, falhas e ação para cada pendência. Coverage considera referências distintas na união das seleções já feitas; uma nova falha de atualização não elimina material integral anterior. No caso de múltiplas versões, selecionar a evidência válida mais recente para cobertura e conservar as anteriores no histórico. Não escolher automaticamente a versão com mais tópicos.

complete=false se seleção vazia, referência selecionada nunca tentada, parcial, indisponível, com falha sem evidência anterior ou pendência ativa. Sem promessa de cobertura da internet. Distinguir resultado operacional da execução de cobertura do conteúdo.
