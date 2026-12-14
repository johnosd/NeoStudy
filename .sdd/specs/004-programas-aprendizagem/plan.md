# Plano — Programas de aprendizagem
## Summary
Expandir a superfície atual com início, criação e histórico de pesquisa por projeto. Reutilizar Node nativo, núcleo e visual estabelecidos.
## Technical Context
Node22 CommonJS, HTTP/JSON em localhost, snapshots existentes e node:test. Sem framework/dependência nova. Pesquisador injetável com adaptador Codex CLI local autorizado pelo usuário. Consultas públicas testadas: DuckDuckGo retornou CAPTCHA, Bing RSS resultados fora de tema; não usar como prova de pesquisa adequada.
## Decisões Invariantes
- Projeto existente = programa de aprendizagem; referências são entidades internas, sem renomear schema legado.
- learningProgram e researchRuns opcionais adicionados ao snapshot, sem migração ou mudança nos contratos001–003.
- Criação persiste solicitação e fila antes de executar; tarefas não mantêm lock durante acesso externo.
- Resultado de pesquisa só é publicado após validação de referências e evidência de busca efetiva. Falha/zero/interrupção separados, sem promoção de qualidade.
- Saída original do pesquisador guardada em data/pesquisas com UUID/hash, fora dos materiais curriculares; download só por ID registrado.
- Execuções ativas não são reiniciadas automaticamente no boot; marcar interrompida e permitir repetição explícita.
- Usuário autorizou uso do Codex conectado e seus limites/créditos. Não haverá fallback silencioso para serviço pago.
## Constitution Check
| Princípio | Pré | Pós |
| --- | --- | --- |
| I Originais/proveniência | Conforme | Evidências com hash, resultados com fonte |
| II Cobertura honesta | Conforme | Pesquisa distinta de avaliação curricular |
| III Independência | Conforme | Serviço e adaptador separados da UI |
| IV Preservação | Conforme | Snapshots e projetos por GUID |
| V Validação | Conforme | Contratos, E2E isolado e prova real separada |
## Complexity Tracking
Nenhuma violação identificada. Worker assíncrono local necessário para pesquisa demorada sem bloquear a navegação.
## Project Structure
lib/aprendizagem/{service,worker,search-codex}.cjs; schemas/pesquisa.json; web/painel existente; tests/aprendizagem; tests/contracts/004-programas-aprendizagem.test.cjs.
## Estratégia de Testes
node --test tests/contracts/004-programas-aprendizagem.test.cjs
node --test tests/cursos/*.test.cjs tests/contracts/*.test.cjs tests/painel/*.test.cjs tests/aprendizagem/*.test.cjs
node scripts/test-aprendizagem-browser.cjs
Travas001–004 verificadas. Contratos: criação isolada, execução comprovada, falha sem resultados inventados, interrupção/retomada, validação sem criar pasta.
Build/lint/tsc não configurados; node --check para sintaxe. Pesquisa externa concreta exige teste real, não validada por fixtures.
## Estado Atual
Em execução final: adaptador real autorizado,82 testes e dois E2E aprovados; quatro consultas/sete URLs comprovadas, interface ativa.
## Riscos e Decisões
R-001: disponibilidade/autenticação do pesquisador; falha explícita e retentativa manual. Resolvido: login auto reutilizado e busca real comprovada, sem tokens expostos.
R-002: consultas públicas gratuitas retornam CAPTCHA/irrelevância; não apresentar sucesso técnico como pesquisa útil. Resolvido: adaptador Codex autorizado com eventos/URLs verificáveis, sem fallback para as sondagens falhas.
R-003: execução longa deve conservar estado e limitar concorrência; fila persistida e interrupção honesta no restart. Resolvido: worker sequencial, estado persistido, guard de execução ativa e proteção de processo vivo no boot; testes aprovados.
## Execution Notes
- Tela inicial e acervo separados; links por GUID preservados. Pesquisador injetável no worker, sem execução concreta habilitada.
- Entrada de root do cliente é ignorada; idempotência persiste por requestId. Execução não mantém lock durante busca.
- Evidências em evidence/validation.md. Build/lint/tipos ausentes; checagem de sintaxe e comportamento realizada.
- Autorização explícita recebida para Codex local conectado. Adapter usa binário nativo, stdin, JSON Schema, web_search live, sessão read-only e shell desabilitada; configuração global omitida, auth store auto reaproveitado sem ler tokens.
- Primeira execução externa falhou pelo auth store padrão; corrigido auto conforme configuração local. Segunda pesquisa real retornou7 referências. Consultas e URLs comprovadas pelos eventos, sem confiar apenas em declarações finais.
- Nenhum novo currículo/ementa coletado nesta extensão. Referências iniciais permanecem not_evaluated. Cli timeout8min e worker sequencial; retorno após encerramento conserva interrupção.
## Arquivos Principais
Serviço de aprendizagem, worker, adaptador, UI e testes.
- Polish final: seletor mantém GUID após criação/resultados; formulário fica protegido durante o envio; pesquisa recebe nome acessível e retry preserva painel em falha. E2E comprovou correções. README e docs de produto/design sincronizados.
## Cuidados para Retomada
Não alterar contratos travados ou dados reais legados. Uso da conta foi autorizado; não há autorização para serviços alternativos pagos ou envio de dados pessoais.

## Resultado Final
Convergida em 2026-12-02, sem lacunas abertas: entrada por palavra-chave/texto natural, criação de programa de aprendizagem por GUID e pesquisa assíncrona, lista de programas existentes/em criação, pesquisa relacionada com estado, consultas, histórico, limitações e resultados. Acervo003 preservado, com Incluir referência distinto da criação de um programa novo.
Mecanismo aprovado: Codex CLI local conectado; prova externa real isolada com4 consultas e7URLs presentes nos eventos. Saída original preservada com SHA256; referências começam não avaliadas. A coleta de ementas permanece etapa posterior. Nenhum deploy ou serviço alternativo pago introduzido.
82/82 testes, quatro travas íntegras, E2E de aprendizagem e regressão do acervo verdes; UI real desktop/celular conferida.190 hashes atuais+119 históricos íntegros, revisão162 preservada. Revisão independente: duas correções pontuais resolved/ship, documentação de design comparada ao CSS real. Tasks byte-idênticas na convergência, SHA256d8d48b546f041d6139b8378aeb040024580c66db4125ecf1debc240f2f497fcc.
README, PRODUCT.md, DESIGN.md/sidecar e guia operacional sincronizados. Painel final iniciado em127.0.0.1:4317 com researchAvailable=true. Evidências em evidence/convergence.json,validation.md,browser.json,real-ui.json,real-query-review.json e visual-review.md.
Limitações: sessão headless Chromium, sem aparelho físico/leitor de tela; conta/limites locais do Codex; não há garantia de cobertura total ou conferência curricular nos resultados de pesquisa inicial.
