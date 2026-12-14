---
name: NeoStudy
description: Bancada local de revisão de programas de referência
colors:
  paper: "#f2f4f1"
  surface: "#ffffff"
  ink: "#232f2b"
  muted: "#5e6a63"
  line: "#d5dbd3"
  green: "#205b43"
  green-soft: "#e2eee5"
  amber: "#805015"
  amber-soft: "#f7ecd4"
  red: "#9b3630"
  red-soft: "#fae7e2"
  blue: "#365c7b"
  blue-soft: "#e6edf4"
  primary-hover: "#174731"
  focus: "#3a8560"
  field-border: "#bac5ba"
  row-selected: "#e9f0e6"
  row-hover: "#f0f3eb"
  button-hover: "#ecefe7"
  list-heading: "#eeefe8"
  badge-neutral: "#ebece7"
  badge-ink: "#535e55"
typography:
  home-display:
    fontFamily: "Georgia, serif"
    fontSize: "40px"
    fontWeight: 400
    lineHeight: 1.2
    letterSpacing: "-.025em"
  display:
    fontFamily: "Georgia, serif"
    fontSize: "36px"
    fontWeight: 400
    lineHeight: 1.2
    letterSpacing: "-.025em"
  headline:
    fontFamily: "Georgia, serif"
    fontSize: "27px"
    fontWeight: 400
    lineHeight: 1.28
    letterSpacing: "-.02em"
  title:
    fontFamily: '"Segoe UI", sans-serif'
    fontSize: "17px"
    fontWeight: 650
  body:
    fontFamily: '"Segoe UI", sans-serif'
    fontSize: "15px"
    lineHeight: 1.55
  reading:
    fontFamily: '"Segoe UI", sans-serif'
    fontSize: "14px"
    lineHeight: 1.75
  label:
    fontFamily: '"Segoe UI", sans-serif'
    fontSize: "12px"
    fontWeight: 650
    lineHeight: 1.5
  mono:
    fontFamily: "Consolas, monospace"
    fontSize: "12px"
    lineHeight: 1.7
rounded:
  container: "12px"
  control: "7px"
  badge: "4px"
  notice: "8px"
spacing:
  compact: "8px"
  control: "9px 14px"
  field: "9px 10px"
  row: "18px 20px"
  detail: "26px 30px"
  workspace: "28px 30px"
components:
  button-primary:
    backgroundColor: "{colors.green}"
    textColor: "{colors.surface}"
    rounded: "{rounded.control}"
    padding: "{spacing.control}"
  button-primary-hover:
    backgroundColor: "{colors.primary-hover}"
  button-secondary:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    padding: "{spacing.control}"
  button-quiet:
    backgroundColor: "transparent"
    textColor: "{colors.green}"
    rounded: "{rounded.control}"
    padding: "{spacing.control}"
  field:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    padding: "{spacing.field}"
  badge-verified:
    backgroundColor: "{colors.green-soft}"
    textColor: "{colors.green}"
    typography: "{typography.label}"
    rounded: "{rounded.badge}"
    padding: "3px 8px"
  workspace:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.container}"
    padding: "{spacing.workspace}"
  program-selected:
    backgroundColor: "{colors.row-selected}"
    textColor: "{colors.ink}"
    padding: "{spacing.row}"
---

# Design System: NeoStudy

## Overview

**Creative North Star: "Bancada de revisão"**

A bancada de revisão organiza um acervo local para comparar referências e ler ementas com calma. O papel cinza-esverdeado envolve superfícies brancas; a lista compacta conserva o contexto enquanto o detalhe oferece espaço para leitura.

Georgia distingue os títulos do conteúdo operacional em Segoe UI. A interface comunica qualidade, pendências e conferência por texto acompanhado de cor, mantendo explícita a diferença entre preservar um arquivo e avaliar seu conteúdo.

**Key Characteristics:**

- Lista compacta e detalhe amplo para leitura.
- Superfícies planas com bordas discretas.
- Ação verde e estados acompanhados de texto.
- Operação local e proveniência visível.

Extraído da implementação em `web/painel/style.css`, `learning.css`, `index.html`, `app.js` e `learning.js`, com contexto de `PRODUCT.md` e conferência visual de `.impeccable/review/desktop.png` e `mobile.png` em 2026-12-02. Construção guiada pelo código, sem composição visual externa. A extensão de entrada e pesquisa também foi comparada às capturas `home-real-desktop.png`, `home-real-mobile.png`, `research-real-desktop.png` e `research-real-mobile.png` em `.sdd/specs/004-programas-aprendizagem/evidence/`. As capturas de pesquisa foram feitas em modo de leitura, com repetição deliberadamente desabilitada. Este documento registra o MVP implementado; não equivale a uma auditoria completa de acessibilidade.

## Colors

A paleta usa neutros com matiz verde, um acento de ação e cores semânticas para material e revisão. Os valores normativos estão no frontmatter e correspondem ao CSS atual; os nomes `paper` a `blue-soft` preservam os nomes das propriedades CSS.

### Primary

- **Verde de ação (`green`)**: botões principais, links, seleção e material verificado; `green-soft` sustenta seus selos.
- **Verde profundo (`primary-hover`)**: resposta do botão principal ao ponteiro.
- **Verde de foco (`focus`)**: contorno explícito ao navegar pelo teclado.

### Secondary

- **Âmbar de revisão (`amber`, `amber-soft`)**: conteúdo parcial ou insuficiente e arquivos aguardando conferência.
- **Vermelho de acesso (`red`, `red-soft`)**: acesso pendente e erros.
- **Azul documental (`blue`, `blue-soft`)**: documento conferido e avisos informativos. Essas cores representam estados, sem estabelecer novos acentos de marca.

### Neutral

- **Papel (`paper`)**: fundo geral.
- **Superfície (`surface`)**: catálogo, formulários e controles.
- **Tinta (`ink`)**: texto principal; **texto secundário (`muted`)**: contexto e metadados.
- **Linha (`line`)**: contornos e divisórias; **contorno de campo (`field-border`)**: campos editáveis.
- **Linha selecionada (`row-selected`)** e **linha sob ponteiro (`row-hover`)**: orientação na lista.
- **Cabeçalho de lista (`list-heading`)**, **controle sob ponteiro (`button-hover`)**, **selo neutro (`badge-neutral`, `badge-ink`)**: distinções tonais discretas.

**The Textual State Rule.** Todo estado de qualidade ou conferência deve ter um rótulo textual; a cor apenas reforça a leitura.

## Typography

**Display Font:** Georgia, com fallback serif.
**Body Font:** Segoe UI, com fallback sans-serif.
**Label/Mono Font:** Consolas, com fallback monospace, para caminhos e hashes.

A dupla separa títulos de leitura do trabalho operacional. Não há fonte remota ou escala modular declarada; os tamanhos são os papéis reais extraídos do CSS.

- **Home display:** título de entrada; no celular passa a 33px.
- **Display:** título do acervo de referências; no celular passa a 31px.
- **Headline:** nome do programa e títulos de área; no celular o detalhe passa a 25px e a área de formulário a 24px.
- **Title:** cabeçalho do acervo; títulos de seção de ementa usam Segoe UI com 21px, peso 650 e entrelinha 1.4.
- **Body:** interface geral; descrições do detalhe usam 14px e limite de 70ch.
- **Reading:** ementa com limite de 75ch; subtítulos menores usam 17px e 15px.
- **Label:** selos de estado. Metadados usam 12px ou 13px; instituição na lista usa 14px e peso 700.
- **Mono:** proveniência técnica, apenas nas áreas que a expõem.

## Layout

O conteúdo tem largura máxima de 1600px e margens automáticas; o preenchimento desktop é 36px 40px no topo e laterais. A barra superior mede 76px. O catálogo reúne lista e detalhe numa única superfície com altura mínima de 640px.

No desktop, a grade usa `minmax(330px,39%) minmax(0,1fr)`. A partir de 1600px, a lista fixa em 450px. Até 1050px, a lista fixa em 330px, as laterais passam a 24px e o detalhe reduz seu preenchimento. A lista tem rolagem limitada a 920px e o detalhe a 964px, preservando áreas independentes de consulta.

Até 760px, o catálogo empilha lista e detalhe; a lista limita-se a 345px e o leitor a 900px com rolagem própria. O conteúdo principal usa 26px 16px de preenchimento superior/lateral. A seleção de programa leva o detalhe ao início da área visível. Busca ocupa uma linha inteira, filtros quebram, abas permitem rolagem horizontal, formulários e guia tornam-se uma coluna. O cabeçalho reduz a 65px e omite o indicador local auxiliar.

O ritmo observado combina intervalos de 8px, 12px, 18px, 20px e 24px, sem pressupor uma escala global adicional. A lista prioriza leitura rápida de instituição, nome, idioma, qualidade e originais; o detalhe reserva largura para o texto curricular.

A entrada de programas de aprendizagem usa uma introdução de até 760px, seguida por formulário branco de até 1000px. O campo de texto natural tem altura mínima de 125px, fonte de 16px e entrelinha 1.6; nome opcional e ação principal compartilham a linha inferior. A busca dos programas limita-se a 460px. As linhas da lista usam quatro colunas (`minmax(220px,1fr) 185px 135px auto`) para identificação, estado, contagem e ação, separadas por bordas.

Até 760px, o formulário usa preenchimento de 22px 18px; nome e ação empilham e o botão ocupa a largura disponível. As linhas passam a `1fr auto`: identificação ocupa a linha inteira, estado e contagem ficam à esquerda e a ação à direita. O painel de pesquisa aparece antes do catálogo e mantém pedido, andamento e histórico no fluxo vertical, sem substituir a composição de lista e detalhe.

## Elevation & Depth

As superfícies são planas: não há sombras externas. A separação depende de fundo, borda e divisórias. Sombras internas funcionam como indicadores: seleção na lista (`inset 3px 0 var(--green)`) e aba ativa (`inset 0 -2px var(--green)`). O foco usa contorno de 3px com afastamento de 3px.

A revelação do detalhe dura .22s, usa `cubic-bezier(.16,1,.3,1)` e altera recorte de 8px até zero somente em `prefers-reduced-motion: no-preference`. Não extrapolar essa animação para todo componente. Durante pesquisa na fila ou em execução, um indicador circular de 12px gira em 1s linear somente sem preferência por movimento reduzido; o rótulo textual permanece visível.

## Shapes

Contêineres usam o raio amplo do sistema; controles e blocos de código usam o raio intermediário; avisos usam 8px e selos usam 4px. A lista mantém linhas retas, sem raio por item; o contêiner externo recorta seus cantos. Divisórias e contornos são de 1px. Pontos de resumo são círculos de 7px, acompanhados de rótulo.

## Components

### Buttons

Primário verde com texto branco, secundário branco com contorno, e discreto transparente com texto verde. O peso padrão é 600. O hover principal escurece; os demais usam fundo tonal. Foco mantém o contorno global. Desabilitado usa opacidade .55 e cursor de espera; não representa uma avaliação de qualidade.

### Inputs / Fields

Campos brancos, contorno próprio e preenchimento compacto. Busca inclui ícone linear de 19px e reserva 40px à esquerda. Formulários usam rótulos visíveis, mensagens de ajuda e agrupamento em duas colunas no desktop. Erros e andamento são apresentados em mensagens textuais; o código não define um sistema de borda de erro por campo.

### Chips

Selos compactos combinam texto e fundo semântico. Neutro identifica situações sem avaliação ou classificação adicional. Os rótulos de qualidade e de importação mantêm significados separados.

### Cards / Containers

Áreas de guia e edição usam o contêiner branco com borda e preenchimento amplo. O catálogo é uma superfície compartilhada, sem cartões individuais elevados.

### Navigation

A barra superior contém identidade textual, indicação local e acesso ao guia. A navegação do programa usa abas de ementa, arquivos, pendências e proveniência, com sublinhado interno verde na aba selecionada. O código implementa seleção por teclado com setas, Home e End; o estado acompanha a URL. Isso é evidência de implementação, sem garantia de conformidade integral.

### Program list and reader

Cada programa é um botão de largura total; a seleção usa fundo tonal e faixa lateral verde com `aria-current`. A ementa é um artigo com hierarquia de títulos, listas e fontes preservadas. Originais, derivados, pendências e proveniência permanecem identificáveis por texto. Avisos distinguem informação, sucesso, erro e espera de conferência.

### Learning program entry

A entrada conserva os tokens e a tipografia da bancada. O formulário recebe o objetivo em texto natural e um nome opcional; a ação “Criar programa e pesquisar” abre o programa criado. A lista mostra nome, pedido quando disponível, atualização, estado, contagem de cursos e “Abrir programa” ou “Acompanhar pesquisa”. Busca, vazio, andamento e erro usam os padrões textuais existentes. A pesquisa real está integrada à conta Codex conectada; a disponibilidade informada pelo serviço determina se a ação de criação e a repetição podem ser usadas.

### Related research

O painel usa título de 18px, selo de estado e ação discreta de pesquisa; o pedido fica em uma superfície branca de raio 8px. Histórico expansível apresenta consultas, limitações e registro original, preservando a distinção entre referências encontradas e ementas avaliadas.

- **Azul:** `queued` e `running`, acompanhados de “Na fila para pesquisar” ou “Pesquisando referências”.
- **Verde:** `completed` e `available`, para conclusão ou pesquisa disponível, sem afirmar qualidade curricular.
- **Vermelho:** `failed` e `interrupted`, com mensagem e histórico para retomar o contexto.
- **Âmbar:** `no_results` e `draft`, para ausência de resultados ou programa em criação.

A repetição fica desabilitada enquanto há execução na fila/em andamento ou quando o serviço informa indisponibilidade. Erro ao solicitar nova pesquisa aparece como aviso e reabilita o botão para recuperação. Esses estados reutilizam a paleta existente; as capturas em modo de leitura não representam indisponibilidade permanente da pesquisa.

## Do's and Don'ts

### Do:

- Do preservar os rótulos textuais dos estados junto às cores.
- Do manter a ementa em coluna legível com limite de 75ch.
- Do conservar seleção de programa e aba como estados explícitos.
- Do preservar o empilhamento móvel e a rolagem do leitor.

### Don't:

- Don't usar apenas cor para distinguir qualidade ou pendências.
- Don't apresentar importação como conferência curricular.
- Don't substituir o contexto de lista e detalhe aprovado por uma grade de cartões.
- Don't acrescentar identidade, reputação ou garantias que a implementação não sustenta.
