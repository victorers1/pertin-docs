---
name: Pertin
title: "Design do Pertin"
status: draft
created: 2026-11-05
updated: 2026-12-12
sources:
  - "https://github.com/thiagodz/pertin-design/tree/15e53afc194d7e9337d5bf98b4f453955456295c"
  - "tokens.json"
colors:
  primary: "#055023"
  on-primary: "#F4F1E9"
  accent: "#B8D427"
  on-accent: "#055023"
  background: "#FFFFFF"
  beige: "#F4F1E9"
  text: "#20251F"
  danger: "#9A3B2E"
  warning: "#8A5A00"
typography:
  display-lg: {fontFamily: Fredoka, fontSize: 36sp, fontWeight: 700, lineHeight: 44sp}
  display-md: {fontFamily: Fredoka, fontSize: 30sp, fontWeight: 700, lineHeight: 38sp}
  headline-lg: {fontFamily: Fredoka, fontSize: 24sp, fontWeight: 600, lineHeight: 32sp}
  headline-md: {fontFamily: Fredoka, fontSize: 20sp, fontWeight: 600, lineHeight: 28sp}
  headline-sm: {fontFamily: Fredoka, fontSize: 18sp, fontWeight: 600, lineHeight: 26sp}
  body-lg: {fontFamily: Inter, fontSize: 16sp, fontWeight: 400, lineHeight: 24sp}
  body-md: {fontFamily: Inter, fontSize: 14sp, fontWeight: 400, lineHeight: 20sp}
  body-sm: {fontFamily: Inter, fontSize: 12sp, fontWeight: 400, lineHeight: 16sp}
  label-lg: {fontFamily: Inter, fontSize: 14sp, fontWeight: 600, lineHeight: 20sp}
  label-md: {fontFamily: Inter, fontSize: 12sp, fontWeight: 500, lineHeight: 16sp}
  label-sm: {fontFamily: Inter, fontSize: 11sp, fontWeight: 500, lineHeight: 16sp}
  option-title: {fontFamily: Inter, fontSize: 16sp, fontWeight: 600, lineHeight: 24sp}
  selection-title: {fontFamily: Inter, fontSize: 16sp, fontWeight: 500, lineHeight: 24sp}
  selection-title-active: {fontFamily: Inter, fontSize: 16sp, fontWeight: 700, lineHeight: 24sp}
  card-brand: {fontFamily: Inter, fontSize: 10sp, fontWeight: 700, lineHeight: 12sp}
rounded:
  field: 8dp
  card: 11dp
  dialog: 15dp
  sheet: 18dp
  full: 9999dp
spacing:
  grid: 4dp
  compact-gutter: 16dp
  wide-gutter: 24dp
  form-gap: 20dp
  section-gap: 32dp
  touch-target: 48dp
components:
  primary-button: {backgroundColor: "{colors.primary}", textColor: "{colors.on-primary}", rounded: "{rounded.card}"}
  scanner-action: {backgroundColor: "{colors.accent}", textColor: "{colors.on-accent}", rounded: "{rounded.full}"}
  summary-card: {backgroundColor: "{colors.beige}", textColor: "{colors.text}", rounded: "{rounded.card}"}
---

# Design do Pertin

Este contrato integra o design system oficial e registra as decisões visuais do app Android para planejamento e implementação em Compose. O handoff do Claude de 2026-12-12 foi incorporado conforme o [changelog](CHANGELOG.md); links antigos do Figma permanecem como registro histórico. O cabeçalho [YAML](https://pt.wikipedia.org/wiki/YAML) reúne os tokens usados nesta especificação. O [guia do sistema visual Pertin](README.md) detalha a paleta, os estados, o movimento, a iconografia e os componentes.

## Brand & Style

“Conveniência de perto.” A abertura combina fotografia de uma moradora com suas compras, logotipo vetorial e painel branco com ações empilhadas. Use os ativos de marca do sistema. [Boas-vindas no Figma](https://www.figma.com/design/svGQ446cdtfqAZNOAlzWGX/Pertin---Projeto?node-id=74-897)

## Colors

O tema claro das telas usa fundo branco, cards bege, texto grafite e verde institucional para ações primárias e valores destacados. O botão central de escaneamento usa lima com ícone verde. Combine cor com ícone, texto ou estado semântico em seleções e alertas. Todas as telas, componentes e estados do app devem oferecer tema claro e escuro. Use os pares semânticos de cada tema definidos nos tokens oficiais e valide contraste de texto, ícones, bordas, foco e estados em ambos. Os frames claros consultados servem de referência para a composição das telas. [Home no Figma](https://www.figma.com/design/svGQ446cdtfqAZNOAlzWGX/Pertin---Projeto?node-id=99-1670) · [Tokens locais](tokens.json)

## Typography

Fredoka dá forma a títulos e valores de destaque. Inter atende campos, ações, navegação, preços em listas e texto corrido. Use números tabulares em valores e quantidades. Preserve a escala de fonte do Android, com quebra de texto e altura de linha flexível.

## Referência visual e assets

Consulte os componentes e tokens oficiais e a [comparação dos artefatos](CHANGELOG.md) antes de criar ou alterar qualquer interface. Use o handoff do Claude como entrada para atualizar este contrato. Registre adaptações exigidas pela plataforma ou por requisitos vigentes; links históricos do Figma não substituem as decisões incorporadas aqui.

Exporte vetores para ícones e marcas. Dimensione e comprima imagens raster para o espaço de exibição, mantenha recortes adequados às proporções suportadas e reutilize fontes idênticas. Use variantes ou decodificação dimensionada quando a mesma imagem ocupar áreas diferentes. Compare qualidade visual, tamanho do build e custo de decodificação.

## Layout & Spacing

O handoff do Claude usa 390 × 844 como tamanho de referência. Em Compose, o conteúdo deve adaptar-se à largura útil do contêiner. A base do sistema usa margens de 16 dp abaixo de 600 dp, 24 dp a partir de 600 dp e prevê barra lateral e colunas a partir de 840 dp. Mantenha formulários e textos corridos com largura de leitura limitada, cerca de 640 dp. O app deve adaptar todas as telas a smartphones e tablets de qualquer tamanho e a dispositivos dobráveis. A distribuição de cada fluxo em janelas redimensionadas e com dobradiça separadora deve ser validada na implementação. [Guia do sistema](README.md)

### Adaptação à janela

Decida pela janela disponível, nunca pelo tipo de aparelho: em tela dividida, um tablet pode ter a largura de um celular.

| Janela | Navegação | Conteúdo |
| --- | --- | --- |
| Largura abaixo de 600 dp | Barra inferior | Uma coluna |
| Largura a partir de 600 dp e altura abaixo de 480 dp (celular deitado) | Trilho lateral só com ícones | Foto ao lado do formulário na entrada; ilustração ao lado do texto no tutorial |
| Largura a partir de 600 dp e altura a partir de 480 dp | Barra lateral com rótulos | Home em duas colunas quando houver 680 dp livres |

- Formulários, listas e textos ficam em até 640 dp. Home, catálogo e categoria chegam a 1100 dp e ganham colunas.
- Dobradiça separadora na vertical (livro): menu de um lado e conteúdo do outro. Na câmera de compras, câmera de um lado e pedido do outro. Nas telas sem menu, o lado livre mostra a foto ou a marca, sem função.
- Dobradiça separadora na horizontal (mesa): conteúdo e ações embaixo; câmera, foto ou marca em cima.
- Nenhum texto ou controle cruza uma dobradiça separadora.
- Com letra ampliada, pares de rótulo e valor passam para linhas diferentes em vez de quebrar palavras.

### Barras do sistema Android

Adaptação aprovada em 2026-12-13: a status bar permanece transparente. Reserve os insets reais de `safeDrawing` para logos, textos e controles e acrescente 16 dp (`space-4`) de respiro superior ao conteúdo, sem fixar uma altura de status bar. Preserve a proteção inferior para gestos, navegação por três botões e teclado; não duplique insets já consumidos pelo contêiner.

Em Welcome e Login, a foto pode continuar atrás da status bar. O botão de voltar e o painel de conteúdo devem ficar fora dessa área. Na composição de dois painéis, aplique o inset superior também ao painel ao lado da foto, mantendo a logo abaixo do gradiente de contraste. A splash permanece centralizada na área segura.

Em altura compacta, permita a rolagem conjunta de foto, conteúdo e ações para que o espaço reservado às barras não esconda a logo nem torne os botões inacessíveis.

## Elevation & Depth

Cards de resumo usam contraste de superfície. O botão de escaneamento sobressai à barra com contorno claro e sombra. O sistema exportado prevê 1 dp para cards elevados, 3 dp para FAB, 6 dp para snackbar e 12 dp para diálogos e painéis elevados.

## Shapes

Use cantos circulares do sistema em inputs, cards e sobreposições. Reserve cápsulas para indicadores, controles circulares e chips conforme a variante. No pagamento, a opção selecionada usa contorno verde, fundo tonal e título em peso 700; a opção em repouso usa peso 500, sem radio ou check visual. [Pagamento no Figma](https://www.figma.com/design/svGQ446cdtfqAZNOAlzWGX/Pertin---Projeto?node-id=101-1845)

## Components

| Superfície | Composição visual |
| --- | --- |
| Login, cadastro e recuperação | Fotografia e marca na abertura. Formulários com campos rotulados, ações de avanço, indicadores de envio e mensagens junto à entrada quando aplicável. |
| Scan de entrada | Moldura de câmera, instrução, retorno de leitura e ação de rodapé conforme o estado. |
| Home | Marca, ícones de ajuda e sino, saudação e localização, card de saldo, lista de compras e barra inferior com scan central. |
| Catálogo | Busca, categorias em lista com CategoryItem, lista de resultados e CalloutCard para sugerir produto. |
| Compra pelo app | Leitura, lista e total do pedido, cards de escolha de pagamento, [QR](https://pt.wikipedia.org/wiki/Código_QR) Pix e comprovante. |
| Carteira | Card de saldo, cartões mascarados com CardBrand, lista de movimentações e formulários de recarga. |
| Histórico e perguntas frequentes | Cabeçalho com voltar. Histórico com chips e grupos mensais. Perguntas com busca e acordeões. |
| Perfil e notificações | Perfil com card de identificação e menu. Notificações com resumo de não lidas, itens agrupados por data e detalhe com imagem opcional. |
| Erros gerais | Mensagem e ação de recuperação, com tela ou sobreposição de acordo com a variante. |
| Tutorial | Prévia ilustrada, indicação de etapa, título e explicação, ação “Pular”, indicador de páginas e ação de avanço. |

[Inventário de páginas e estados](../ux-designs/ux-Pertin-2026-11-05/EXPERIENCE.md#arquitetura-da-informação) · [Tutorial no Figma](https://www.figma.com/design/svGQ446cdtfqAZNOAlzWGX/Pertin---Projeto?node-id=145-1760)

## Do's and Don'ts

- Use textos e ações com contraste de pelo menos 4,5:1 para texto comum e 3:1 para componentes e indicadores de foco.
- Valide também os requisitos visuais dos níveis A, [AA](https://pt.wikipedia.org/wiki/Web_Content_Accessibility_Guidelines) e AAA aplicáveis da WCAG 2.2 em ambos os temas, incluindo contraste reforçado quando aplicável, foco visível e comunicação independente de cor. [WCAG 2.2](https://www.w3.org/TR/WCAG22/)
- Preserve área de toque de pelo menos 48 dp, inclusive em ícones compactos.
- Use os vetores oficiais de marca e as variantes dos ícones correspondentes aos estados.
