# NeoStudy

Pesquisa e organização de programas de referência para criar cursos. O projeto tem painel web local, skill `neostudy-cursos`, CLI e núcleo reutilizável em Node.js. O MVP web usa HTTP, HTML, CSS e JavaScript sem dependências de runtime; a evolução futura continua em aberto.

## Painel local (MVP)

Inicie na raiz:

~~~powershell
node scripts/painel.cjs
~~~

Abra [http://127.0.0.1:4317](http://127.0.0.1:4317). O serviço atende apenas a própria máquina. Para outra porta ou raiz: `node scripts/painel.cjs --port 4318 --root J:/NeoStudy`. Ctrl+C encerra o processo.

No Git Bash, WSL, Linux ou macOS, use `sh .tools/start.sh`. O script verifica Node.js 22+, inicia interface e API local e aceita as mesmas opções: `sh .tools/start.sh --port 4318 --no-research`. Também pode ser chamado pelo caminho absoluto a partir de outro diretório. No WSL, o Node.js precisa estar instalado dentro do WSL.

- A **coleção atual** é escolhida pelo marcador COLETA-ATUAL.md; o seletor mostra também GUID, histórico e quantidade de programas, evitando confusão entre nomes repetidos.
- Pesquise por programa/instituição e filtre qualidade, lacunas ou arquivos aguardando conferência.
- Abra um programa: **Ementa** lê o derivado preservado; **Arquivos** baixa originais/derivados; **Pendências** mostra falhas, restrições e próximos passos; **Proveniência** apresenta fonte, data e avaliação.
- **Incluir referência** inclui uma referência na coleção selecionada. Ela começa não avaliada, sem reputação comprovada.
- **Importar arquivo** no detalhe incorpora o download manual com nome e URL de origem, até **25 MiB**. O painel copia os bytes para a pasta da coleção em `data/cursos/`; não é preciso copiar arquivos ou editar JSON. Nomes únicos e SHA256 preservam versões anteriores.
- **Como incluir materiais**, no topo da tela, contém o guia de operação e o caminho da coleção.

**Limitações do MVP:** importar não extrai nem confere automaticamente uma ementa e não encerra lacunas. O arquivo fica aguardando conferência curricular posterior. PDFs e HTML originais são baixados como anexos; o HTML não é executado dentro do painel. Conferência documental é distinta da análise automática; diagnósticos antigos continuam visíveis e identificados. As ementas mantêm o idioma original. A pesquisa inicial lista referências; não executa coleta automática de ementas, envio de formulário, deploy ou compras.

A aplicação não exige instalação npm nem build. Os testes de navegador utilizam o Playwright já instalado no módulo legado, sem alterar suas dependências:

~~~powershell
node --test tests/cursos/*.test.cjs tests/contracts/*.test.cjs tests/painel/*.test.cjs 123456789asd-Foward-Engineer/scripts/linkedin/coletar.test.cjs
node scripts/test-painel-browser.cjs
node scripts/validate-painel-data.cjs
node scripts/check-contract-tests.cjs --slug 003-painel-cursos
~~~

O E2E grava somente em uma coleção fictícia temporária; a coleção real é consultada sem alterações. Evidências: [.sdd/specs/003-painel-cursos/evidence/](.sdd/specs/003-painel-cursos/evidence/).

### Criar e retomar programas de aprendizagem

Na página inicial, preencha **O que você quer aprender?** com uma palavra-chave ou descrição e, se quiser, dê um nome. **Criar programa e pesquisar** salva um novo projeto por GUID e inicia a pesquisa em segundo plano com o Codex local conectado, conforme autorização do usuário.

**Meus programas de aprendizagem** lista os projetos, situação da pesquisa, data e número de cursos de referência. **Abrir programa** mostra a solicitação original, consultas realizadas, histórico, limitações e resultados relacionados. Links com `?project=GUID` abrem diretamente o programa. A antiga coleção atual continua disponível com suas 20 referências.

O acervo dentro de cada programa mantém ementas, arquivos, pendências e proveniência. **Incluir referência** cadastra manualmente um curso de referência; essa ação é distinta de criar um programa de aprendizagem.

A pesquisa usa limites/créditos da conta Codex já conectada. Requer CLI local autenticada (`codex login status` para conferir). Não exige chave de API na aplicação nem instalação npm na raiz. No Windows, o armazenamento de login `auto` reutiliza o keyring existente; tokens não são lidos nem copiados pelo painel. Caso necessário, `NEOSTUDY_CODEX_BIN` aponta ao binário nativo absoluto. `node scripts/painel.cjs --no-research` abre apenas a consulta, sem iniciar pesquisas.

Uma pesquisa por vez, timeout de oito minutos, falhas explícitas e nova tentativa por **Pesquisar novamente**. Reabrir a tela não duplica o programa; reiniciar o servidor não repete automaticamente pesquisas interrompidas. Ctrl+C encerra o serviço e seu pesquisador. A busca inicial lista referências: coleta e conferência de ementas continuam uma etapa posterior. Resultados entram como **não avaliados**, sem reputação presumida.

Validação:82 testes automatizados; E2E isolado de criação/acompanhamento/retomada e regressão do acervo; pesquisa externa real separada com quatro consultas e sete URLs comprovadas. Evidências em [.sdd/specs/004-programas-aprendizagem/evidence/](.sdd/specs/004-programas-aprendizagem/evidence/). A pesquisa real de validação usa projeto isolado; seus programas existentes e materiais foram preservados.

## Uso

Requer Node.js 22 ou superior. Execute na raiz do projeto; não é necessário instalar pacotes npm na raiz.

~~~powershell
node scripts/cursos.cjs create --root . --name 'Forward Deployed Engineer'
node scripts/cursos.cjs resume --root . --id GUID_RETORNADO
~~~

Cada curso novo usa `{guid}-{nome-normalizado}`, preserva o nome informado em project.json e contém data/cursos, data/vaga e state. `root` e GUID são explícitos; nomes repetidos geram projetos distintos. O diretório legado de vagas é preservado.

Para a pesquisa, invoque a skill:

~~~text
$neostudy-cursos Pesquise programas existentes de Forward Deployed Engineer,
liste os links e obtenha o conteúdo programático público dos programas priorizados.
~~~

A skill usa as ferramentas de pesquisa/navegação disponíveis na sessão. A CLI registra as fontes e executa aquisições; o comando search não é um mecanismo de busca da internet. Fontes podem estar em qualquer idioma; lista e relatório são apresentados em português. Evidência insuficiente de reputação é declarada, sem ranking inventado.

## Comandos

| Comando | Entrada adicional | Resultado |
| --- | --- | --- |
| create | --name | Novo GUID e caminho |
| resume | --id | Projeto existente validado |
| search | --id --input pesquisa.json | Registra pesquisa, lista e justificativas |
| collect | --id --input aquisicoes.json | Adquire URLs públicas ou capturas exportadas |
| import-manual | --id --reference REF --file ARQUIVO --source-url URL --assessment avaliacao.json | Preserva arquivo fornecido e reavalia pendência |
| report | --id --format json ou markdown | Materiais, cobertura, histórico e pendências |

Todos exigem --root. Saída JSON por padrão; mensagens de erro em stderr. Códigos: 0 sucesso operacional; 2 coleta/importação com cobertura incompleta; 1 erro de entrada ou persistência. report retorna 0 se consegue gerar o relatório, mesmo com complete=false.

Os schemas e exemplos detalhados estão em [contracts/core.md](.sdd/specs/001-pesquisa-cursos-referencia/contracts/core.md) e [data-model.md](.sdd/specs/001-pesquisa-cursos-referencia/data-model.md).

Um exemplo **fictício**, para entender os formatos de entrada:

~~~json
{
  "topic": "Tema do curso",
  "queries": ["consulta realmente executada"],
  "limitations": ["Limites conhecidos da pesquisa"],
  "references": [{
    "id": "programa-a",
    "name": "Nome do programa",
    "provider": "Instituição",
    "url": "https://example.org/programa",
    "language": "en",
    "consultedAt": "2026-12-02T12:00:00Z",
    "relationship": "direct",
    "relevance": "Justificativa em português",
    "reputation": {
      "state": "insufficient",
      "evidence": [],
      "explanation": "Não foi encontrada evidência independente suficiente"
    },
    "prioritized": true
  }]
}
~~~

Para coletar, aquisicoes.json associa cada referenceId a uma origem:

~~~json
{
  "referenceIds": ["programa-a"],
  "sources": [{
    "referenceId": "programa-a",
    "mode": "http",
    "url": "https://example.org/ementa.pdf"
  }]
}
~~~

Sem referenceIds, utiliza as referências priorizadas persistidas; [] significa nenhuma. Para selecionar todas, informe todos os IDs. Sem avaliação de conteúdo, o material obtido é parcial.

## Originais, cobertura e retomada

- Arquivos adquiridos são preservados sem resumo ou truncamento, com URL, data, método e SHA256. Traduções e extrações são derivados vinculados ao original.
- Páginas HTTP e DOM exportado pelo navegador têm modos de captura distintos. Uma saída textual truncada de ferramenta não equivale à página original.
- assessment contém completeness, reason, isSummary, checkedParts, missingParts e verified. Resumo ou partes não verificadas impedem integralidade. A declaração refere-se à publicação consultada, sem garantir que o provedor tenha publicado todos os detalhes possíveis.
- E-mail, cadastro e login geram pendências acionáveis. O agente não fornece dados pessoais nem compra acesso. A importação manual só encerra uma pendência após avaliação integral e verified=true.
- Snapshots e versões anteriores permanecem. Uma falha externa não apaga material anterior; falha de storage interrompe a operação e informa o problema.
- HTTP público tem limites padrão de 60 segundos, cinco redirecionamentos e 100 MiB. Respostas parciais ou que excedam limites não são apresentadas como arquivo integral.
- A política de destino do adaptador recusa URLs locais/privadas e revalida redirecionamentos. O núcleo é local; exposição em servidor exige revisão própria de rede, isolamento e autenticação.

Se encontrar PROJECT_BUSY, confira o processo e o projeto antes de recuperar um lock. Não remova locks ou evidências automaticamente. Estado publicado corrompido causa erro; nunca se retorna silenciosamente a uma revisão anterior.

## Verificação

~~~powershell
node --test tests/contracts/001-pesquisa-cursos-referencia.test.cjs tests/cursos/project.test.cjs tests/cursos/references.test.cjs tests/cursos/materials.test.cjs tests/cursos/adapters.test.cjs tests/cursos/cli.test.cjs tests/cursos/e2e.test.cjs 123456789asd-Foward-Engineer/scripts/linkedin/coletar.test.cjs
powershell.exe -NoProfile -ExecutionPolicy Bypass -File .planning/scripts/powershell/check-contract-tests.ps1 -Slug 001-pesquisa-cursos-referencia
node --check scripts/cursos.cjs
~~~

Rode node --check também nos arquivos alterados de lib/cursos. Não há build, TypeScript ou lint configurados na raiz.

Testes locais usam fixtures fictícias e não comprovam coleta externa. O [quickstart](.sdd/specs/001-pesquisa-cursos-referencia/quickstart.md) define a validação real e o [registro da feature](.sdd/specs/001-pesquisa-cursos-referencia/evidence/real-validation.md) distingue os resultados obtidos e pendentes. Não é necessário usar hardware específico nem realizar deploy.

Pesquisa de vagas, produção das aulas e criação do currículo novo não fazem parte desta primeira feature.

## Coleta e qualidade curricular

O comando collect preserva arquivos. Para obter e avaliar o conteúdo programático, use curriculum: ele percorre links curriculares, renderiza e expande seções públicas e mantém uma ementa derivada com evidências por módulo.

~~~powershell
node scripts/cursos.cjs curriculum --root . --id GUID --reference REF --input configuracao.json
node scripts/cursos.cjs curriculum-report --root . --id GUID --reference REF --format markdown
~~~

Exemplo de configuração:

~~~json
{"allowedHosts":["www.instituicao.example","blog.instituicao.example"],"maxPages":12,"maxDepth":3,"maxExpansions":100,"timeoutMs":45000,"playwrightModule":"CAMINHO/para/node_modules/playwright"}
~~~

O navegador é opcional ao núcleo. Forneça um módulo Playwright instalado e seu Chromium; neste checkout existe 1.65.2 em 123456789asd-Foward-Engineer/scripts/linkedin/node_modules/playwright. Não é preciso alterar o coletor de vagas. Não usa sessões pessoais nem login.

A captura suporta componentes LearnWorlds, details/summary e ementas semânticas com títulos/listas. Layouts desconhecidos, PDFs ainda sem extração específica, falhas e limites geram lacunas; OCR não é executado automaticamente.

Resultados curriculares: verified (partes publicadas verificadas), partial, insufficient e not_evaluated. A cobertura dos arquivos no relatório anterior não comprova utilidade curricular. Formações de total desconhecido não ficam verificadas. A ementa derivada remove navegação/formulários; os originais são preservados.

Consultas públicas de catálogo LearnWorlds via POST têm endereço e schema estritamente validados; formulários, dados pessoais e outros POSTs são bloqueados.

Cada link curricular fica visitado ou com razão e próxima ação. Nenhuma captura é sobrescrita; relatórios anteriores e novas versões permanecem. Uma execução interrompida pode ser consultada com curriculum-report; nova coleta cria nova execução.

Validação adicional:

~~~powershell
node --test tests/contracts/002-coleta-curricular-confiavel.test.cjs tests/cursos/curriculum.test.cjs tests/cursos/curriculum-browser.test.cjs tests/cursos/curriculum-public-query.test.cjs
node scripts/check-contract-tests.cjs --slug 002-coleta-curricular-confiavel
~~~

A prova externa e os materiais da DSA estão registrados em [.sdd/specs/002-coleta-curricular-confiavel/evidence/](.sdd/specs/002-coleta-curricular-confiavel/evidence/).
