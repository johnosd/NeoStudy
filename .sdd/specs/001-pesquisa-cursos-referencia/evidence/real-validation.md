# Validação real — Feature 001

Data: 2026-12-02. Modo contínuo autorizado pelo usuário. Esta evidência distingue testes locais de acesso externo real.

## Resultado

- Implementação local: suíte integrada 35/35 verde, incluindo 5/5 contratos e 3/3 testes legados; nenhuma desabilitação.
- Trava SHA256 íntegra, sem regravação. Sintaxe dos módulos/CLI e validador oficial da skill aprovados.
- Pesquisa real: 12 programas encontrados, 11 selecionados, nos idiomas inglês, português e espanhol.
- Obtenção real: material original de 10 programas, incluindo dois PDFs públicos, preservado no projeto abaixo.
- Há 14 registros de originais (incluindo quatro versões de revisão com bytes preservados) e 10 derivados de texto: 24 artefatos.
- Cobertura da seleção: 4 integrais em relação à publicação, 5 parciais, 2 pendências manuais. complete=false representa a cobertura desta coleta, não o estado da implementação.
- Entrega manual do usuário para fonte restrita: não houve arquivo fornecido; cenário condicional não executado com usuário real. Importação foi verificada por contratos/E2E local, sem alegar download autenticado.

## Projetos e retomada

- Projeto principal: be57a0ac-343b-4044-be66-f7d9b09cc1cb — J:\NeoStudy\be57a0ac-343b-4044-be66-f7d9b09cc1cb-forward-deployed-engineer
- Projeto de verificação de nome repetido: 5f956c47-a19f-4708-8dc6-338c50e045a7 — J:\NeoStudy\5f956c47-a19f-4708-8dc6-338c50e045a7-forward-deployed-engineer
- Os GUIDs são distintos; ambos contêm data/cursos e data/vaga. O segundo ficou vazio e foi preservado, sem coleta.
- Retomada do principal confirmada em novo processo CLI, em resume-check.json. report verificou os hashes dos 24 artefatos.
- Os dez materiais existentes antes da revisão foram relidos e mantiveram seus hashes; nenhuma evidência anterior foi apagada.

## PDFs e páginas conferidos

| Referência | Formato/páginas | Bytes | SHA256 | Origem |
| --- | --- | --- | --- | --- |
| iiitb | PDF, 26 páginas | 4171532 | 3d8fa59f86c0eeeadc1dc32e8a48f2d51389632f6fe25157953064927ca22d22 | https://www.iiitb.ac.in/includefiles/userfiles/images/pdf/IIIT_Bangalore_%20FDE_Program_Brochure_Oct_26.pdf |
| gsdc | PDF, 14 páginas | 1465633 | 6332af24e266becbc23cdb82e0fe935e509a919ca55881f39a81d913ef831f6f | https://gsdcdata.gsdcouncil.org/gsdc/pdf/GSDC-Forward-Deployed-Engineer-certificate-Exam-syllabus.pdf |
| data-school | HTML público | 118784 | 686ae9578e2eaba82c0621bec05ae9bb01eb1482503e112e3a64fe6bacac2f5a | https://www.thedataschool.online/forward-deployed-engineer |
| platzi | HTML público | 454282 | 5a8e1af55db64d8d0d1770f4532e617d9c9a20796427cc0bdc1409d5773fc374 | https://platzi.com/cursos/intro-fde/ |
| aiu | HTML público | 241908 | f3928a60a2da059023f67932a20d48b037d4b3ca7a7d554f3efe0c2d92e8c152 | https://aiu.ac/training/cfde-associate/ |
| fdengineer | HTML público | 37610 | 6f595342c13d3308687bbbec828887ed75e9d1c7f80ba0e96e0e64d423864896 | https://fdengineer.org/program/ |
| alura | HTML público | 510069 | 30222bbefdeb1904be5cf2d8de1466c5cb6ad9801b3635bd03417ddeedb06378 | https://www.alura.com.br/curso-online-forward-deployed-engineer-da-descoberta-a-entrega-de-valor |
| iit-patna | HTML público | 512170 | aae0a12f5a382bc23c55d14b124f57f0306ab9db5d3c645aead47b94cd11d35e | https://iitpatnaihub.emeritus.org/professional-certificate-program-in-applied-forward-deployed-engineering-with-ai |
| coderhouse | HTML público | 1498086 | 02fd26f91a56cbc7b5d2995676e38f6e56eea0b8eceb3f80f8b2e7abdc0f03c8 | https://www.coderhouse.com/cursos/forward-deployed-engineer |
| dsa | HTML público | 806910 | 216a3fdd4ba34a62f92d43d986517c97c9f080ec1696a27a8d1530eb7c6d4190 | https://www.datascienceacademy.com.br/program/formacao-forward-deployed-engineer-4 |

Os PDFs foram abertos com PyMuPDF temporário: IIIT Bangalore 26 páginas; GSDC 14. O texto de todas as páginas foi extraído sem limite de tamanho. Páginas de currículo foram renderizadas em pdf-checks/; a tabela de módulos GSDC e a primeira página de curso IIITB foram inspecionadas visualmente.

The Data School: os módulos 1–11, os 66 tópicos e o tópico final de demo/handover constam no HTML preservado. fdengineer.org: as 27 seções, seus objetivos/tópicos e as opções do projeto final estão na publicação extraída.

Avaliações integrais se referem às publicações preservadas. Não comprovam acesso às aulas, acreditação ou qualidade comparativa. AIU, Alura, Platzi, DSA e Coderhouse mantêm avaliação parcial por conterem visões gerais ou detalhes adicionais não conferidos.

## Pendências de acesso reais

- [datacamp](https://www.datacamp.com/es/tracks/forward-deployed-engineer): Fonte exige acesso adicional ou bloqueou a aquisição pública (HTTP 403). Acesse o link e forneça o material baixado, sem enviar dados pelo agente.
- [iit-patna](https://iitpatnaihub.emeritus.org/professional-certificate-program-in-applied-forward-deployed-engineering-with-ai): Página pública preservada; brochure vinculada exige e-mail/cadastro. Acesse o link e forneça o material baixado, sem enviar dados pelo agente.
- The Data School anuncia um PDF em botão, mas não expôs link direto nos atributos href/src preservados; esse PDF não foi obtido. O HTML completo com os tópicos foi preservado. Não foi alegada existência de arquivo baixado.
- Infinity Labs: consulta direta pela ferramenta web falhou; referência encontrada na busca, não selecionada.

Nenhum e-mail, telefone, login ou dado pessoal foi enviado. O HTTP 403 do DataCamp não foi contornado nem repetido com técnicas de evasão.

## Correções descobertas na execução

- T027: detecção inicial ampla de login/formulário gerou falsos positivos. Refinamento preserva a página pública e registra brochure restrita separadamente. As tentativas antigas continuam no histórico, mas o relatório projeta o acesso revisto.
- T028: arquivo manual não verificado não conta como integral mesmo sem pendência anterior.
- T029: máscaras IPv4 especiais restringidas aos blocos corretos, para não recusar faixas públicas vizinhas. Testes sem rede.

## Artefatos de auditoria

- research-input.json / research-result.json: consultas reais, resultados e justificativas.
- collection-initial.json: primeiro resultado, antes da correção de formulários.
- collection-refined.json / collection-public-reviewed.json: reavaliações, sem apagar tentativas.
- extraction-index.json: vínculos entre originais e texto extraído.
- report-final.json: estado final completo.
- final-tests.tap: evidência da suíte integrada.
- run-real-validation.cjs, extract-publications.py e review-and-register.cjs: passos reproduzíveis; executar novamente pode acrescentar novas tentativas e artefatos, portanto não rodar automaticamente.
- PyYAML e PyMuPDF foram usados em ambientes temporários uv, sem instalar dependências de runtime na raiz.

## Comandos de gate

~~~powershell
node --test --test-reporter=tap tests/contracts/001-pesquisa-cursos-referencia.test.cjs tests/cursos/project.test.cjs tests/cursos/references.test.cjs tests/cursos/materials.test.cjs tests/cursos/adapters.test.cjs tests/cursos/cli.test.cjs tests/cursos/e2e.test.cjs 123456789asd-Foward-Engineer/scripts/linkedin/coletar.test.cjs
powershell.exe -NoProfile -ExecutionPolicy Bypass -File .planning/scripts/powershell/check-contract-tests.ps1 -Slug 001-pesquisa-cursos-referencia
node --check scripts/cursos.cjs
uv run --no-project --with pyyaml python -X utf8 C:/Users/johns/.codex/skills/.system/skill-creator/scripts/quick_validate.py .agents/skills/neostudy-cursos
~~~

Não há build, tsc ou lint configurados na raiz. Não houve deploy, commit nem uso de hardware específico. Pasta e scripts de vagas legados permaneceram preservados.