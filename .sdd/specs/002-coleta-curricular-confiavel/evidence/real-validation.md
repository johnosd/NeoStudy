# Validação real — 2026-12-02

## Resultado
DSA, Formação Forward Deployed Engineer 4.0, execução e46b7d2e-6856-4770-b45c-995d038bb834.
Seis páginas percorridas: formação, trilha oficial e quatro cursos obrigatórios. Todos os painéis dos componentes foram expandidos e preservados. Classificação curricular: verified em relação às publicações públicas identificadas.

| Componente | Seções | Itens publicados |
| --- | --- | --- |
| RAG, GraphRAG e Agentic RAG | 17 | 412 |
| Construção e Deploy de Agentes | 23 | 534 |
| Arquitetura de Sistemas com Agentes | 18 | 348 |
| Integração, Model Serving e APIs | 19 | 435 |
| Total | 77 | 1729 |

Os itens são títulos publicados de aulas, leituras, projetos, arquivos e avaliações. Não houve download de aulas/materiais pagos, autenticação, compra ou fornecimento de dados pessoais.

## Arquivos entregues
Índice: J:/NeoStudy/be57a0ac-343b-4044-be66-f7d9b09cc1cb-forward-deployed-engineer/dsa-ementas.md
Quatro ementas por componente, derivado geral, originais por painel e manifesto: ver real-validation.json e dsa-run.json.
Cada módulo aponta para seu material original; o derivado não inclui menus, formulários e publicidade. Seções administrativas publicadas como parte da própria ementa são conservadas.
Primeira e última seção conferidas na leitura final: Introdução e Avaliação e Certificado de Conclusão. Os itens técnicos intermediários e o encerramento estão presentes.

## Preservação e retomada
24/24 hashes do baseline anterior conservados. getReport verificou todos os 119 materiais após publicação das quatro ementas individuais.
CLI em novo processo: curriculum-report retornou o mesmo runId, verified e 4/4 componentes. Ver resume-check.json.
Outras 11 referências encontradas estão explicitamente not_evaluated na dimensão curricular. Seus materiais e classificações de arquivos anteriores permanecem; não houve nova afirmação de integralidade curricular nem coleta externa desses provedores.

## Tentativa inicial e correção
A primeira execução 8b0d4709-6934-463f-a06a-92db173234eb preservou páginas e registrou currículo insuficiente, porque a política bloqueava os POSTs que carregam o catálogo público. dsa-run-initial.json preserva esse resultado.
O diagnóstico confirmou POST /api/learner/products como leitura anônima de catálogo. publicCatalogRead permite apenas endpoint de host autorizado, type=course, identificador de curso e schema de consulta conhecidos. Dados pessoais, campos extras, matrícula e outros POSTs são rejeitados. Teste de regressão específico incluído.
A segunda execução é uma versão nova; a primeira não foi reescrita.

## Testes e limitações
54/54 testes, zero falhas/skips/todos; ver final-tests.tap.
Inclui contratos 001/002 (10), testes novos de núcleo, DOM, expansão com fechamento do painel anterior, limites e catálogo público; e regressão dos fluxos anteriores e coletor legado.
As duas travas continuaram íntegras; sintaxe de todos os módulos do núcleo e CLI válida.
Navegador local usa páginas fictícias com requisições interceptadas, sem provedor externo. A rede real acima é prova separada.
Sem build/lint/TypeScript na raiz; não inventados. Sem deploy, CI ou Git neste checkout.
Layouts desconhecidos e PDFs/imagens sem extrator específico ficam com lacunas/revisão pendente; OCR não implementado. O resultado DSA não comprova capacidade universal de coleta nem qualidade pedagógica dos cursos.
