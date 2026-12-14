# Plano — Painel local de cursos
## Summary
MVP de consulta e incorporação manual sobre o núcleo existente, sem nova coleta.
## Technical Context
Node.js >=22, CommonJS, HTTP e filesystem nativos; HTML/CSS/JavaScript servidos localmente, sem dependências de runtime ou build. node:test; Playwright já instalado no módulo legado apenas como ferramenta de E2E. Nenhuma alteração naquele módulo. Persistência existente, snapshots e hashes SHA256. Serviço em 127.0.0.1.
## Decisões Invariantes
- UI e HTTP separados de lib/painel/service.cjs e do núcleo lib/cursos.
- Coleções encontradas por project.json validado; marcador COLETA-ATUAL.md escolhe padrão. Sem GUID fixo na lógica.
- Revisão editorial em programas/<id>/qualidade.json só é usada quando runId corresponde à última execução. Ementa preferencial: derivado registrado da revisão documental, depois derivado curricular; leitura sempre verifica hash.
- Lacunas curriculares e tentativas não resolvidas são agregadas; uploads aguardam conferência, não removem lacunas nem promovem qualidade. Históricos e fontes fora da evidência atual são identificados.
- Novas referências manuais têm reputação insuficiente, sem alegação de pesquisa externa.
- Upload até 25 MiB, base64 JSON, filename simples; persistMaterial com lock e snapshot, sem caminhos do cliente nem arquivos temporários.
- Somente materiais registrados por ID; anexo para todos os originais, sem executar HTML. JSON e fonte são tratados como texto na UI.
- Mutações exigem origem local exata e cabeçalho específico. Host conferido; sem CORS, sem acesso à rede externa pelo servidor.
## Constitution Check
| Princípio | Pré-Design | Pós-Design |
| --- | --- | --- |
| I Originais e proveniência | Conforme | Bytes, hash, fonte e método preservados |
| II Cobertura honesta | Conforme | Qualidade e revisão manual separadas |
| III Regras independentes | Conforme | Serviço reutilizável sem HTTP |
| IV Preservação e retomada | Conforme | Locks, snapshots e seleção explícita |
| V Qualidade verificável | Conforme | Contratos, integração HTTP, navegador isolado e leitura real |
## Project Structure
lib/painel/{service,server}.cjs; scripts/painel.cjs; web/painel/{index.html,app.js,style.css}; tests/painel/; tests/contracts/003-painel-cursos.test.cjs; .sdd/specs/003-painel-cursos/.
## Complexity Tracking
Nenhuma violação. Base64 aumenta limite HTTP para 36 MiB, ainda com limite de arquivo decodificado de 25 MiB.
## Estratégia de Testes
- node --test tests/contracts/003-painel-cursos.test.cjs
- node scripts/check-contract-tests.cjs --slug 003-painel-cursos
- node --test tests/cursos/*.test.cjs tests/contracts/*.test.cjs tests/painel/*.test.cjs
- node scripts/test-painel-browser.cjs
- Travas 001 e 002 verificadas antes e após. Cinco contratos vermelhos pelos stubs confirmados e travados: consulta/pendência (US1/US2), cadastro (US3), upload+retomada (US2), validação de fronteiras (FR007), integridade (FR004/008).
- E2E escreve somente fixture isolada, verifica cadastro, upload, reabertura e erros; tela real só leitura, 20 programas/categorias/originais. Não há tsc, lint ou build configurados; verificar sintaxe com node --check.
## Estado Atual
Implementada: T001–T007 concluídas; 65 testes verdes, E2E aprovado e dados reais preservados.
## Riscos e Decisões
- R-001: revisão editorial estática pode ficar obsoleta; vincular a runId e evidências, nunca sobrepor atualização. Resolvido: vínculo com execução e IDs/hashes do estado; teste de revisão obsoleta aprovado.
- R-002: material importado não é currículo automaticamente; mostrar aguardando conferência e conservar lacunas. Resolvido: contratos e E2E demonstram upload sem promoção ou remoção de pendência.
- R-003: originais HTML não confiáveis; download attachment e CSP restritiva. Resolvido: teste HTTP comprova anexo, sem execução na origem do painel.
## Execution Notes
- 2026-12-02: serviços de consulta e inclusão implementados em conjunto sobre locks/snapshots existentes; API e formulários concluídos em seguida. Nenhuma dependência de runtime adicionada.
- Templates/new-feature não disponíveis no repositório; estrutura criada manualmente seguindo as convenções e gates existentes.
- Contratos 5/5 e suíte integrada65/65; E2E Chromium headless em fixture, consulta real e190+119 hashes íntegros. Erro de seletor ambíguo no E2E corrigido no script, sem alterar contratos.
- API recusa origem/host externos e caminhos não registrados; material alterado produz422. A tela mantém diagnósticos automáticos anteriores quando existe conferência documental posterior, com nota explícita.
- Limitação assumida: upload não faz extração, OCR ou conferência semântica. Sem lint/build/tsc na raiz; validação de sintaxe e comportamento realizadas.
- Polish: revisão independente encontrou falha de recuperação inicial; initialize() e redescoberta de coleções corrigidos, três novos cenários E2E aprovados. Veredito da correção: resolved/ship, capturas atualizadas.
## Arquivos Principais
Service, servidor, UI e testes citados acima.
## Cuidados para Retomada
Coleções reais não recebem fixtures. Contratos travados nunca editados. Não mudar histórico de coletas.

## Resultado Final
Convergida em 2026-12-02: MVP local em http://127.0.0.1:4317, lista/detalhe, busca/filtros, ementa derivada, originais/derivados, pendências/proveniência, cadastro e importação manual. Sem divergências do escopo ou dependências de runtime novas.
65/65 testes integrados; três travas íntegras; E2E cadastro/upload/retomada em fixture e leitura real desktop/celular aprovados, incluindo recuperação inicial, descoberta de nova coleção e recuperação de estado vazio. 190 hashes atuais e119 históricos preservados, revisão162 intacta. Tasks byte-idênticas durante a convergência (SHA25619ab22804dc0ddc4f87010be932cbfe5df127802010c6af5408bd8243df31ea5).
README atualizado com inicialização, uso, armazenamento, limites e testes. PRODUCT.md e DESIGN.md/sidecar registram produto e sistema visual real. Revisão independente: correção material resolvida/ship; documentação de design extraída do CSS, sem tokens sintéticos.
Limitações explícitas: upload aguarda conferência curricular posterior, sem extração/OCR; originais baixados como anexos; Chromium headless, sem aparelho físico ou leitor de tela; sem deploy e sem nova coleta externa. Evidências em evidence/validation.md, browser.json, real-data.json, visual-review.md e convergence.json.
