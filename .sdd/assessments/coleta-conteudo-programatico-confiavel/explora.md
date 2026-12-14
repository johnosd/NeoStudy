# Exploração — coleta de conteúdo programático confiável

Data: 2026-12-02
Slug: coleta-conteudo-programatico-confiavel
Origem: avaliação solicitada pelo usuário sobre a coleta da Data Science Academy.
Código e coleção original: preservados; esta avaliação não executou uma recoleta completa.

## Ideia e problema observado

O usuário precisa comparar conteúdos programáticos reais para construir um curso. A entrega da DSA contém HTML público e texto extraído, mas não contém as ementas dos quatro componentes da formação. A preservação dos bytes foi comprovada; a utilidade curricular é insuficiente.

## Evidências a favor

1. O texto local dsa-publication.txt mistura descrição comercial, navegação de cursos não relacionados, formulários e listas de países. Não discrimina os quatro componentes obrigatórios e seus módulos. Não é uma ementa útil.
2. A página inicial possui "Saiba mais" para a trilha oficial, que identifica e vincula quatro cursos obrigatórios. A coleta anterior não seguiu esse caminho.
3. As quatro páginas individuais foram consultadas via web. Na página de RAG, a extração estática mostra "Ementa do Curso" sem os respectivos módulos.
4. Em navegador isolado e sem login, a mesma página de RAG apresentou 17 seções. Um clique em Introdução exibiu seus tópicos. Prova parcial em evidence/dsa-rag-rendered-audit.json. Somente a primeira seção foi expandida; as outras 16 não foram auditadas em detalhe.
5. O extrator anterior, .sdd/specs/001-pesquisa-cursos-referencia/evidence/extract-publications.py, apenas exclui script/style e normaliza o texto. Não seleciona a ementa, não conserva relações de links e não renderiza componentes.
6. lib/cursos/materials.cjs valida integralidade pela declaração de assessment, checkedParts e missingParts. Não verifica semanticamente a existência dos módulos/tópicos declarados. A classificação parcial da DSA foi correta, mas genérica.
7. lib/cursos/report.cjs usa o último original por referência para cobertura. Não agrega a árvore formação/cursos/módulos, nem exibe checkedParts/missingParts na seção de cada material do Markdown.
8. A spec 001 já exige conteúdo distribuído em páginas/abas, detalhes acessíveis e lacunas acionáveis (FR-009, FR-012, FR-015). Há uma lacuna da coleta real em relação à intenção original; hashes e testes locais não a eliminam.

## Fontes consultadas

- Formação: https://www.datascienceacademy.com.br/program/formacao-forward-deployed-engineer-4
- Trilha: https://blog.dsacademy.com.br/trilha-de-aprendizagem-da-formacao-forward-deployed-engineer-4-0/
- RAG: https://www.datascienceacademy.com.br/course/inteligencia-aumentada-com-rag-graphrag-e-agentic-rag
- Agentes: https://www.datascienceacademy.com.br/course/construcao-e-deploy-de-agentes-de-ia
- Os outros dois componentes foram abertos pelos links oficiais 8 e 9 da trilha durante a auditoria: arquitetura de agentes e integração/model serving/APIs.
- Artefatos locais: coleção be57a0ac-343b-4044-be66-f7d9b09cc1cb-forward-deployed-engineer, README.md, relatorio.md e data/cursos/295c4326-1040-4805-9d2c-791f528e28bf-dsa-publication.txt.

## Evidências contra e limites

- A existência de 17 títulos não comprova que todos os tópicos estejam preservados: é preciso expandir e conferir cada seção.
- Uma formação pode publicar legitimamente apenas uma visão geral; não há como garantir detalhes que a instituição não oferece. O sistema deve registrar a limitação.
- Regras baseadas apenas em palavras como "ementa", contagem de caracteres ou número de arquivos produzem falsos positivos. Nomes do menu também podem parecer módulos.
- Extrair somente main não resolve tudo: ele pode conter marketing; a ementa pode estar em outra página, PDF ou imagem.
- Seguir todo link do domínio gera excesso de páginas irrelevantes. A descoberta precisa de escopo, limites e registro dos links não percorridos.
- OCR e extração assistida podem errar. Nenhum texto inferido deve ser tratado como original ou preencher lacunas silenciosamente.
- Não foi auditada a utilidade de todos os programas da coleção. Não extrapolar o caso DSA para afirmar que os demais estão bons ou ruins.

## Recomendação inicial

Tratar relevância curricular como um requisito verificável: descobrir fontes complementares, coletar conteúdo renderizado quando necessário, estruturar módulos/tópicos com proveniência e emitir cobertura acionável. DSA deve ser o primeiro cenário de aceitação real.

## Infraestrutura SDD

resolve-assessment.ps1 e templates assessment-* não existem neste checkout. A pasta foi resolvida diretamente e os documentos usam as seções exigidas pela skill. Não foram criados scripts auxiliares nem alteradas specs existentes.
