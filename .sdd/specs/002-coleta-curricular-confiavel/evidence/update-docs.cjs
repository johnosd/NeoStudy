'use strict';
const fs=require('node:fs');
function append(p,t){fs.appendFileSync(p,'\n'+t+'\n');}
append('README.md',[
'## Coleta e qualidade curricular',
'',
'O comando collect preserva arquivos. Para obter e avaliar o conteúdo programático, use curriculum: ele percorre links curriculares, renderiza e expande seções públicas e mantém uma ementa derivada com evidências por módulo.',
'',
'~~~powershell',
'node scripts/cursos.cjs curriculum --root . --id GUID --reference REF --input configuracao.json',
'node scripts/cursos.cjs curriculum-report --root . --id GUID --reference REF --format markdown',
'~~~',
'',
'Exemplo de configuração:',
'',
'~~~json',
'{"allowedHosts":["www.instituicao.example","blog.instituicao.example"],"maxPages":12,"maxDepth":3,"maxExpansions":100,"timeoutMs":45000,"playwrightModule":"CAMINHO/para/node_modules/playwright"}',
'~~~',
'',
'O navegador é opcional ao núcleo. Forneça um módulo Playwright instalado e seu Chromium; neste checkout existe 1.65.2 em 123456789asd-Foward-Engineer/scripts/linkedin/node_modules/playwright. Não é preciso alterar o coletor de vagas. Não usa sessões pessoais nem login.',
'',
'A captura suporta componentes LearnWorlds, details/summary e ementas semânticas com títulos/listas. Layouts desconhecidos, PDFs ainda sem extração específica, falhas e limites geram lacunas; OCR não é executado automaticamente.',
'',
'Resultados curriculares: verified (partes publicadas verificadas), partial, insufficient e not_evaluated. A cobertura dos arquivos no relatório anterior não comprova utilidade curricular. Formações de total desconhecido não ficam verificadas. A ementa derivada remove navegação/formulários; os originais são preservados.',
'',
'Consultas públicas de catálogo LearnWorlds via POST têm endereço e schema estritamente validados; formulários, dados pessoais e outros POSTs são bloqueados.',
'',
'Cada link curricular fica visitado ou com razão e próxima ação. Nenhuma captura é sobrescrita; relatórios anteriores e novas versões permanecem. Uma execução interrompida pode ser consultada com curriculum-report; nova coleta cria nova execução.',
'',
'Validação adicional:',
'',
'~~~powershell',
'node --test tests/contracts/002-coleta-curricular-confiavel.test.cjs tests/cursos/curriculum.test.cjs tests/cursos/curriculum-browser.test.cjs tests/cursos/curriculum-public-query.test.cjs',
'node scripts/check-contract-tests.cjs --slug 002-coleta-curricular-confiavel',
'~~~',
'',
'A prova externa e os materiais da DSA estão registrados em [.sdd/specs/002-coleta-curricular-confiavel/evidence/](.sdd/specs/002-coleta-curricular-confiavel/evidence/).',
].join('\n'));
append('.agents/skills/neostudy-cursos/SKILL.md',[
'## Critério obrigatório de conteúdo programático',
'',
'Use [o contrato curricular](../../../.sdd/specs/002-coleta-curricular-confiavel/contracts/curriculum.md) ao coletar ementas. collect salva arquivos; sua conclusão não prova conteúdo útil.',
'',
'1. Execute curriculum --root . --id GUID --reference REF --input configuracao.json para fontes públicas, ou forneça ao núcleo um acquirePage equivalente com capturas completas e proveniência. O adaptador de navegador usa Playwright configurado explicitamente.',
'2. Examine links no corpo principal: trilha, Saiba mais, ementa, syllabus, componentes e PDFs. Permita somente hosts oficiais verificados; não confunda menu, recomendação ou bônus com componente obrigatório.',
'3. Confira módulos e tópicos, incluindo primeira/última seção e todas as partes esperadas. O adaptador preserva painéis separados quando um acordeão fecha os anteriores. Layout não suportado e limites atingidos exigem diagnóstico e próxima ação.',
'4. Gere curriculum-report e apresente o Markdown curricular, as fontes e lacunas. verified exige evidência por item, enumeração das seções e total conhecido de componentes. Não complete o que não encontrou.',
'5. Material legado sem avaliação deve ser apresentado como not_evaluated. Não reutilize classificação de arquivo integral para atestar ementa. Não confunda número de arquivos, palavras ou nomes de cursos no menu com utilidade.',
'',
'Quando o adaptador não consegue extrair um PDF ou imagem, conserve o original e registre revisão/extração/OCR pendente. É possível usar ferramentas públicas de leitura e um adaptador de captura com evidências; nunca invente tópicos ou use só o título Ementa como prova.',
'',
'Cadastros, bloqueios e downloads restritos seguem a pendência manual já definida. Consultas públicas de leitura usadas pelo site podem ser necessárias; o perfil LearnWorlds restringe POST ao catálogo com schema validado, sem campos pessoais. Qualquer outro formulário continua bloqueado.',
].join('\n'));
const p='.sdd/specs/002-coleta-curricular-confiavel/tasks.md';
let t=fs.readFileSync(p,'utf8');
const sections=t.split('## Phase ');
sections[2]=sections[2].replace(/### Registro da Fase[\s\S]*$/,'### Registro da Fase\nStatus: Núcleo e navegador local validados\nFeito: Avaliação, BFS, painel por original, API/CLI e status separado.\nContrato: 001 e 002 10/10 verdes, travas íntegras.\nTestes executados: curriculum.test 8/8; curriculum-browser 5/5; consulta pública 1/1.\nPendências: Validar rede real e gate final. Iterações: separação de blocos no DOM e charset da fixture corrigidos.\n\n');
sections[3]=sections[3].replace(/### Registro da Fase[\s\S]*?(?=## Checklist de Release)/,'### Registro da Fase\nStatus: Validação real em andamento\nFeito: Primeira tentativa DSA registrou insuficiência; consulta pública necessária identificada e corrigida com schema estrito.\nContrato: Travas íntegras.\nTestes executados: navegador local e consulta pública 6/6.\nPendências: Resultado da nova coleta e regressão final.\n\n');
fs.writeFileSync(p,sections.join('## Phase '));
append('.sdd/specs/002-coleta-curricular-confiavel/plan.md',[
'',
'## Checkpoint de execução — 2026-12-02',
'Setup: 24 hashes anteriores salvos em evidence/baseline.json. Núcleo e CLI implementados; contratos 001/002 10/10 verdes. Testes complementares: 8 núcleo e 5 navegador; consulta pública 1 adicional.',
'Primeira rede DSA preservou seis páginas e diagnosticou ementas ausentes. A consulta POST pública de catálogo, necessária à renderização, foi identificada e recebeu exceção estrita. Nova coleta em andamento. Nenhum dado pessoal fornecido.',
'PRÓXIMO: validar DSA, publicar leitura útil e rodar suite completa.',
].join('\n'));
console.log('Docs operacionais e checkpoints atualizados.');
