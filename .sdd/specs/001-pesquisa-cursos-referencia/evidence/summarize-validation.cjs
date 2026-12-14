'use strict';
const fs=require('node:fs/promises');
const path=require('node:path');
async function main(){
 const base=__dirname;
 const report=JSON.parse(await fs.readFile(path.join(base,'report-final.json'),'utf8'));
 const entries=JSON.parse(await fs.readFile(path.join(base,'extraction-index.json'),'utf8'));
 const ids=JSON.parse(await fs.readFile(path.join(base,'projects.json'),'utf8'));
 const tap=await fs.readFile(path.join(base,'final-tests.tap'),'utf8');
 const total=Number(tap.match(/^# tests (\d+)$/m)?.[1]);
 const fail=Number(tap.match(/^# fail (\d+)$/m)?.[1]);
 if(total!==35 || fail!==0)throw new Error('Gate final de testes não aprovado');
 const lines=['# Validação real — Feature 001','',
  'Data: 2026-12-02. Modo contínuo autorizado pelo usuário. Esta evidência distingue testes locais de acesso externo real.','',
  '## Resultado','',
  '- Implementação local: suíte integrada 35/35 verde, incluindo 5/5 contratos e 3/3 testes legados; nenhuma desabilitação.',
  '- Trava SHA256 íntegra, sem regravação. Sintaxe dos módulos/CLI e validador oficial da skill aprovados.',
  '- Pesquisa real: 12 programas encontrados, 11 selecionados, nos idiomas inglês, português e espanhol.',
  '- Obtenção real: material original de 10 programas, incluindo dois PDFs públicos, preservado no projeto abaixo.',
  '- Há 14 registros de originais (incluindo quatro versões de revisão com bytes preservados) e 10 derivados de texto: 24 artefatos.',
  '- Cobertura da seleção: 4 integrais em relação à publicação, 5 parciais, 2 pendências manuais. complete=false representa a cobertura desta coleta, não o estado da implementação.',
  '- Entrega manual do usuário para fonte restrita: não houve arquivo fornecido; cenário condicional não executado com usuário real. Importação foi verificada por contratos/E2E local, sem alegar download autenticado.','',
  '## Projetos e retomada','',
  '- Projeto principal: '+ids.main.id+' — '+ids.main.directory,
  '- Projeto de verificação de nome repetido: '+ids.duplicate.id+' — '+ids.duplicate.directory,
  '- Os GUIDs são distintos; ambos contêm data/cursos e data/vaga. O segundo ficou vazio e foi preservado, sem coleta.',
  '- Retomada do principal confirmada em novo processo CLI, em resume-check.json. report verificou os hashes dos 24 artefatos.',
  '- Os dez materiais existentes antes da revisão foram relidos e mantiveram seus hashes; nenhuma evidência anterior foi apagada.','',
  '## PDFs e páginas conferidos','',
  '| Referência | Formato/páginas | Bytes | SHA256 | Origem |',
  '| --- | --- | --- | --- | --- |'];
 for(const entry of entries){
  const m=report.materials.find(m=>m.id===entry.originalId);
  lines.push('| '+entry.referenceId+' | '+(entry.pageCount?'PDF, '+entry.pageCount+' páginas':'HTML público')+' | '+m.byteLength+' | '+m.sha256+' | '+m.sourceUrl+' |');
 }
 lines.push('','Os PDFs foram abertos com PyMuPDF temporário: IIIT Bangalore 26 páginas; GSDC 14. O texto de todas as páginas foi extraído sem limite de tamanho. Páginas de currículo foram renderizadas em pdf-checks/; a tabela de módulos GSDC e a primeira página de curso IIITB foram inspecionadas visualmente.',
  '','The Data School: os módulos 1–11, os 66 tópicos e o tópico final de demo/handover constam no HTML preservado. fdengineer.org: as 27 seções, seus objetivos/tópicos e as opções do projeto final estão na publicação extraída.',
  '','Avaliações integrais se referem às publicações preservadas. Não comprovam acesso às aulas, acreditação ou qualidade comparativa. AIU, Alura, Platzi, DSA e Coderhouse mantêm avaliação parcial por conterem visões gerais ou detalhes adicionais não conferidos.','',
  '## Pendências de acesso reais','',
  ...report.pending.map(p=>'- ['+p.referenceId+']('+p.actionUrl+'): '+p.reason+' '+p.nextAction),
  '- The Data School anuncia um PDF em botão, mas não expôs link direto nos atributos href/src preservados; esse PDF não foi obtido. O HTML completo com os tópicos foi preservado. Não foi alegada existência de arquivo baixado.',
  '- Infinity Labs: consulta direta pela ferramenta web falhou; referência encontrada na busca, não selecionada.','',
  'Nenhum e-mail, telefone, login ou dado pessoal foi enviado. O HTTP 403 do DataCamp não foi contornado nem repetido com técnicas de evasão.','',
  '## Correções descobertas na execução','',
  '- T027: detecção inicial ampla de login/formulário gerou falsos positivos. Refinamento preserva a página pública e registra brochure restrita separadamente. As tentativas antigas continuam no histórico, mas o relatório projeta o acesso revisto.',
  '- T028: arquivo manual não verificado não conta como integral mesmo sem pendência anterior.',
  '- T029: máscaras IPv4 especiais restringidas aos blocos corretos, para não recusar faixas públicas vizinhas. Testes sem rede.',
  '','## Artefatos de auditoria','',
  '- research-input.json / research-result.json: consultas reais, resultados e justificativas.',
  '- collection-initial.json: primeiro resultado, antes da correção de formulários.',
  '- collection-refined.json / collection-public-reviewed.json: reavaliações, sem apagar tentativas.',
  '- extraction-index.json: vínculos entre originais e texto extraído.',
  '- report-final.json: estado final completo.',
  '- final-tests.tap: evidência da suíte integrada.',
  '- run-real-validation.cjs, extract-publications.py e review-and-register.cjs: passos reproduzíveis; executar novamente pode acrescentar novas tentativas e artefatos, portanto não rodar automaticamente.',
  '- PyYAML e PyMuPDF foram usados em ambientes temporários uv, sem instalar dependências de runtime na raiz.',
  '','## Comandos de gate','',
  '~~~powershell',
  'node --test --test-reporter=tap tests/contracts/001-pesquisa-cursos-referencia.test.cjs tests/cursos/project.test.cjs tests/cursos/references.test.cjs tests/cursos/materials.test.cjs tests/cursos/adapters.test.cjs tests/cursos/cli.test.cjs tests/cursos/e2e.test.cjs 123456789asd-Foward-Engineer/scripts/linkedin/coletar.test.cjs',
  'powershell.exe -NoProfile -ExecutionPolicy Bypass -File .planning/scripts/powershell/check-contract-tests.ps1 -Slug 001-pesquisa-cursos-referencia',
  'node --check scripts/cursos.cjs',
  'uv run --no-project --with pyyaml python -X utf8 C:/Users/johns/.codex/skills/.system/skill-creator/scripts/quick_validate.py .agents/skills/neostudy-cursos',
  '~~~',
  '',
  'Não há build, tsc ou lint configurados na raiz. Não houve deploy, commit nem uso de hardware específico. Pasta e scripts de vagas legados permaneceram preservados.'
 );
 await fs.writeFile(path.join(base,'real-validation.md'),lines.join('\n'));
 console.log('Real validation recorded: '+total+' tests; '+entries.length+' source publications');
}
main().catch(e=>{console.error(e.message);process.exitCode=1;});
