# Problema — coleta de conteúdo programático confiável

Data: 2026-12-02
Fase: Define
Base: explora.md, observações do usuário e constitution 1.0.0.

## Problem Statement

O NeoStudy preserva páginas com rastreabilidade, mas a entrega não garante que os arquivos contenham os detalhes curriculares necessários à comparação. O usuário precisa descobrir sozinho links ignorados, conteúdo dinâmico ausente e ruído de navegação.

## Usuários e partes afetadas

Criador de cursos que pesquisa referências localmente. A futura aplicação web deverá reutilizar as regras de qualidade sem depender da conversa ou de uma ferramenta específica.

## Goals

- Identificar fonte comercial, trilha, curso componente, ementa e material complementar, mantendo relação entre eles.
- Seguir links curriculares relevantes, incluindo "Saiba mais", subdomínios oficiais, páginas componentes e PDFs. Registrar justificativa, visitados e pendentes, com limites explícitos.
- Detectar candidatos a conteúdo dinâmico, abrir a página renderizada e expandir seções públicas. Verificar tópicos e finalização, sem assumir sucesso por haver um título.
- Preservar originais e gerar leitura útil separada com hierarquia formação/curso/módulo/tópico e links de origem. Campos ausentes permanecem ausentes.
- Distinguir acesso, cobertura curricular e integridade dos arquivos. Página obtida pode ter conteúdo curricular insuficiente.
- Exibir lacunas específicas, evidências verificadas e próximo passo, mesmo quando nenhum detalhe curricular for obtido.
- Agregar cobertura das partes esperadas sem usar somente o último arquivo. Novos registros não apagam versões antigas.

## Non-Goals

Comprar cursos, baixar aulas pagas, autenticar-se, enviar dados pessoais, contornar bloqueios, inventar ementas, comparar qualidade pedagógica sem evidências, implementar frontend, varrer a internet inteira ou reescrever o armazenamento existente.

## Métricas e critérios propostos

1. Toda classificação de conteúdo útil contém itens curriculares localizáveis no original, com URL, artefato e página/seção quando aplicável.
2. Toda fonte selecionada termina com estado de conteúdo e de acesso, razão, partes verificadas, lacunas e próxima ação. "Não verificado" não é convertido em "indisponível".
3. Marketing e menus sem módulos/tópicos verificáveis nunca satisfazem o aceite de ementa.
4. Conteúdo distribuído entre componentes requer mapa explícito de partes esperadas/encontradas. Se o total esperado não for conhecido, denominador desconhecido é declarado.
5. Aceite DSA: trilha vinculada aos quatro componentes; cada componente tem ementa preservada e revisada ou lacuna específica. As 17 seções observadas em RAG servem como baseline datada, não número fixo para sempre.
6. Leitura curricular derivada exclui navegação, formulários, propaganda e cursos não pertencentes à formação; tópicos curriculares são preservados sem resumo ou corte.
7. Testes de regressão incluem marketing extenso, menu com nomes de cursos, título vazio de ementa, acordeão dinâmico, currículo multipágina, PDF com texto e PDF/imagem sem texto extraível. Quando OCR não for possível, lacuna explícita.
8. Validação com páginas reais é separada dos testes simulados. O êxito de uma coleta não equivale a cobrir todos os provedores.
9. Reprocessamento conserva os arquivos anteriores e identifica a versão avaliada.

## Cost of Inaction

A coleção cresce em arquivos pouco úteis, a comparação curricular fica enviesada e o usuário tem de repetir manualmente a pesquisa. A evidência DSA confirma o retrabalho; não há estimativa financeira ou de horas validada.

## Restrições e incógnitas

Operação local e fontes públicas, sem gasto e sem envio de dados pessoais. Limites exatos de navegação e estratégia de ferramentas devem ser definidos no planejamento. Não foi prometida classificação semântica infalível nem OCR obrigatório. Casos inconclusivos precisam de revisão, não de confiança numérica inventada.
