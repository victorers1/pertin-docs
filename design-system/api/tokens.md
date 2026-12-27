<!-- Referência oficial revisada em 2026-12-12; sincronizar com ../tokens.json. -->
# Tokens

Every token of the system, a section per group: Surfaces — 4 tokens; Text — 3 tokens; Fills and status backgrounds — 6 tokens; Borders and rings — 2 tokens; Palette ramps and brand — 42 tokens; Type styles, families, font files; Spacing — 11 tokens; Radius — 8 tokens; Shadow — 6 tokens; Size — 9 tokens; Opacity — 3 tokens; Breakpoint — 2 tokens.

## Color · Surfaces

### Use

```css
/* in a page’s CSS, in the light theme: the token’s name, with its value from the same row of the table below as the fallback, so the page draws whether or not it links tokens.css */
color: var(--surface, #eae5d6);
/* a page in another theme: link or inline tokens.css, put data-theme="dark" or "branco" on the element that wraps the page, and take each fallback from that theme’s column; where tokens.css cannot be linked, the value alone, from that theme’s column */
color: var(--surface, #20251f);   /* the dark theme’s value */
/* on a slide, in a chart’s options, or anywhere else var() cannot go, and in an SVG attribute such as fill, which not every browser reads var() in: the value alone, from the column of the theme it is in */
color: #eae5d6;
```

### Tokens (4)

| token | light | dark | branco | usage |
| --- | --- | --- | --- | --- |
| `--surface` | #eae5d6 | #20251f | #eae5d6 | Superfície agrupada: seções, listas de configurações. |
| `--surface-raised` | #fbfaf6 | #2a3029 | #fbfaf6 | Cards, sheets, dialogs, menus. |

**Interaction states** (same roles, suffixed):

| token | light | dark | branco |
| --- | --- | --- | --- |
| `--surface-hover` | #eae5d6 | #2a3029 | #eae5d6 |
| `--surface-pressed` | #e3dfd2 | #353c34 | #e3dfd2 |

## Color · Text

### Use

```css
/* in a page’s CSS, in the light theme: the token’s name, with its value from the same row of the table below as the fallback, so the page draws whether or not it links tokens.css */
color: var(--text, #20251f);
/* a page in another theme: link or inline tokens.css, put data-theme="dark" or "branco" on the element that wraps the page, and take each fallback from that theme’s column; where tokens.css cannot be linked, the value alone, from that theme’s column */
color: var(--text, #f4f1e9);   /* the dark theme’s value */
/* on a slide, in a chart’s options, or anywhere else var() cannot go, and in an SVG attribute such as fill, which not every browser reads var() in: the value alone, from the column of the theme it is in */
color: #20251f;
```

### Tokens (3)

| token | light | dark | branco | usage |
| --- | --- | --- | --- | --- |
| `--text` | #20251f | #f4f1e9 | #20251f | Texto principal. Grafite sobre bege 13.8:1 (brandbook). |
| `--text-muted` | #4a574d | #d9e4d2 | #4a574d | Texto de apoio. 6.7:1 (claro) e 12:1+ (escuro) sobre bg. |
| `--text-subtle` | #5a675d | #8fb08f | #5a675d | Placeholder, hints, metadados. 5.2:1 (claro) e 7.5:1 (escuro) sobre bg. |

## Color · Fills and status backgrounds

### Use

```css
/* in a page’s CSS, in the light theme: the token’s name, with its value from the same row of the table below as the fallback, so the page draws whether or not it links tokens.css */
color: var(--on-primary, #f4f1e9);
/* a page in another theme: link or inline tokens.css, put data-theme="dark" or "branco" on the element that wraps the page, and take each fallback from that theme’s column; where tokens.css cannot be linked, the value alone, from that theme’s column */
color: var(--on-primary, #0b1a0f);   /* the dark theme’s value */
/* on a slide, in a chart’s options, or anywhere else var() cannot go, and in an SVG attribute such as fill, which not every browser reads var() in: the value alone, from the column of the theme it is in */
color: #f4f1e9;
```

### Tokens (6)

| token | light | dark | branco | usage |
| --- | --- | --- | --- | --- |
| `--on-primary` | #f4f1e9 | #0b1a0f | #f4f1e9 | Texto sobre primary. Bege sobre verde 8.5:1 (brandbook). |
| `--on-primary-soft` | #055023 | #d9e4d2 | #055023 | Texto sobre primary-soft (verde sobre tile, como no mockup). |
| `--on-accent` | #055023 | #055023 | #055023 | Texto sobre lima: verde sobre lima 5.7:1 (brandbook). |
| `--on-danger` | #f4f1e9 | #141813 | #f4f1e9 | Texto sobre danger. |
| `--on-inverse` | #f4f1e9 | #20251f | #f4f1e9 | Texto sobre inverse-surface. |

**Interaction states** (same roles, suffixed):

| token | light | dark | branco |
| --- | --- | --- | --- |
| `--accent-hover` | #a9c41f | #c6de45 | #a9c41f |

## Color · Borders and rings

### Use

```css
/* in a page’s CSS, in the light theme: the token’s name, with its value from the same row of the table below as the fallback, so the page draws whether or not it links tokens.css */
color: var(--border, #e3dfd2);
/* a page in another theme: link or inline tokens.css, put data-theme="dark" or "branco" on the element that wraps the page, and take each fallback from that theme’s column; where tokens.css cannot be linked, the value alone, from that theme’s column */
color: var(--border, #2f362e);   /* the dark theme’s value */
/* on a slide, in a chart’s options, or anywhere else var() cannot go, and in an SVG attribute such as fill, which not every browser reads var() in: the value alone, from the column of the theme it is in */
color: #e3dfd2;
```

### Tokens (2)

| token | light | dark | branco | usage |
| --- | --- | --- | --- | --- |
| `--border` | #e3dfd2 | #2f362e | #e3dfd2 | Divisores e borda de cards. Decorativo. |
| `--border-strong` | #808c82 | #6b776d | #808c82 | Borda de controles (inputs, checkbox, botão secondary). Derivado dos neutros do brandbook para atingir 3:1 sobre bg. |

## Color · Palette ramps and brand

### Use

```css
/* in a page’s CSS, in the light theme: the token’s name, with its value from the same row of the table below as the fallback, so the page draws whether or not it links tokens.css */
color: var(--verde-pertin, #055023);
/* a page in another theme: link or inline tokens.css, put data-theme="dark" or "branco" on the element that wraps the page, and take each fallback from that theme’s column; where tokens.css cannot be linked, the value alone, from that theme’s column */
color: var(--verde-pertin, #055023);   /* the dark theme’s value */
/* on a slide, in a chart’s options, or anywhere else var() cannot go, and in an SVG attribute such as fill, which not every browser reads var() in: the value alone, from the column of the theme it is in */
color: #055023;
```

### Tokens (42)

| token | light | dark | branco | usage |
| --- | --- | --- | --- | --- |
| `--verde-pertin` | #055023 | #055023 | #055023 | Cor oficial (brandbook). Presença institucional, títulos, botões primários e fundos de destaque. [RGB](https://pt.wikipedia.org/wiki/RGB) 5, 80, 35. |
| `--verde-lima` | #b8d427 | #b8d427 | #b8d427 | Cor oficial (brandbook). Acentos e chamadas pontuais; aqui só no botão de destaque e no ícone do app. Nunca como texto sobre bege. RGB 184, 212, 39. |
| `--bege` | #f4f1e9 | #f4f1e9 | #f4f1e9 | Neutro de apoio (brandbook). Fundo de tela, áreas de respiro. |
| `--bege-claro` | #fbfaf6 | #fbfaf6 | #fbfaf6 | Neutro do brandbook (placas e tela do app). Superfícies elevadas. |
| `--bege-escuro` | #eae5d6 | #eae5d6 | #eae5d6 | Neutro do brandbook (tiles do app). Superfícies tonais. |
| `--bege-linha` | #e3dfd2 | #e3dfd2 | #e3dfd2 | Neutro do brandbook. Linhas e divisores. |
| `--bege-borda` | #dad5c6 | #dad5c6 | #dad5c6 | Neutro do brandbook. Linhas de tabela e separadores fortes. |
| `--bege-input` | #cfcaba | #cfcaba | #cfcaba | Neutro do brandbook (borda de input no mockup). Decorativo: 1.5:1, não usar como única borda de controle. |
| `--grafite` | #20251f | #20251f | #20251f | Neutro de apoio (brandbook). Texto principal. RGB 32, 37, 31. |
| `--verde-texto` | #4a574d | #4a574d | #4a574d | Texto corrido do brandbook. |
| `--verde-texto-suave` | #5a675d | #5a675d | #5a675d | Texto de apoio do brandbook (lead). |
| `--cinza-verde` | #8a968c | #8a968c | #8a968c | Cinza do brandbook (rodapés). Só decorativo/desabilitado: 2.7:1 sobre bege. |
| `--verde-claro` | #d9e4d2 | #d9e4d2 | #d9e4d2 | Texto de apoio sobre fundo verde (brandbook). |
| `--verde-salvia` | #8fb08f | #8fb08f | #8fb08f | Texto discreto sobre fundo verde (brandbook). |
| `--terracota` | #9a3b2e | #9a3b2e | #9a3b2e | Vermelho terroso do brandbook (“Em vez de”). Base do erro. |
| `--cinza-porta` | #8c918a | #8c918a | #8c918a | Exclusivo da porta na logo grafite (brandbook). Não usar na [UI](https://pt.wikipedia.org/wiki/Interface_do_utilizador). |
| `--bg` | #f4f1e9 | #141813 | #ffffff | Fundo da tela. Claro: Bege Pertin. Escuro (derivado): grafite profundo. Claro · fundo branco: branco, para as telas do app (data-theme="branco"). |
| `--primary` | #055023 | #4c9a63 | #055023 | Ação principal: botão primary, FAB, switch ligado, checkbox marcado, aba ativa. Escuro: verde derivado mais claro para ter contraste sobre fundo escuro. |
| `--primary-hover` | #04431d | #5aa970 | #04431d | Hover/foco do primary (derivado). |
| `--primary-pressed` | #03361a | #6ab77f | #03361a | Pressed do primary (derivado). |
| `--primary-soft` | #eae5d6 | #173622 | #eae5d6 | Fundo tonal: botão soft, chip selecionado, indicador da navigation bar, alert info. Claro: tile do mockup do app. |
| `--primary-soft-hover` | #e3dfd2 | #1e4429 | #e3dfd2 | Hover/pressed do primary-soft. |
| `--primary-text` | #055023 | #7dbe8e | #055023 | Links e texto de ação sobre bg. |
| `--accent` | #b8d427 | #b8d427 | #b8d427 | Lima: só no botão de destaque (mockup do app). Nunca texto sobre bege. |
| `--success` | #055023 | #7dbe8e | #055023 | Sucesso = Verde Pertin. Ícone e texto sobre bg ou success-soft. |
| `--success-soft` | #e1ecdd | #12301c | #e1ecdd | Fundo de alert/badge de sucesso (derivado). |
| `--warning` | #8a5a00 | #e6b450 | #8a5a00 | Aviso: âmbar ajustado ao tom quente da marca (derivado). 5.3:1 sobre bege. |
| `--warning-soft` | #f6e7c4 | #3a2c0e | #f6e7c4 | Fundo de alert/badge de aviso (derivado). |
| `--danger` | #9a3b2e | #e08a7c | #9a3b2e | Erro: vermelho terroso do brandbook. 6.1:1 sobre bege. |
| `--danger-hover` | #823126 | #e9a094 | #823126 | Hover/pressed do botão danger (derivado). |
| `--danger-soft` | #f5e1db | #3b1712 | #f5e1db | Fundo de alert/badge de erro (derivado). |
| `--focus-ring` | #055023 | #7dbe8e | #055023 | Anel de foco 2dp, offset 2dp. |
| `--focus-ring-soft` | #c9dcc6 | #1e4a2c | #c9dcc6 | Halo de 3dp no input focado (derivado). |
| `--inverse-surface` | #20251f | #f4f1e9 | #20251f | Snackbar e tooltips. |
| `--inverse-primary` | #d9e4d2 | #055023 | #d9e4d2 | Ação de texto no snackbar. |
| `--inverse-overlay` | rgba(244, 241, 233, 0.16) | rgba(244, 241, 233, 0.16) | rgba(244, 241, 233, 0.16) | Fundo de botões e icon buttons sobre superfícies escuras (câmera). |
| `--inverse-overlay-pressed` | rgba(244, 241, 233, 0.26) | rgba(244, 241, 233, 0.26) | rgba(244, 241, 233, 0.26) | inverse-overlay pressionado. |
| `--disabled-bg` | #eae5d6 | #2a3029 | #eae5d6 | Fundo de controles desabilitados. |
| `--disabled-text` | #8a968c | #6b776d | #8a968c | Texto/ícone desabilitado (isento de contraste). |
| `--switch-track` | #8a968c | #4a574d | #8a968c | Trilho do switch desligado. |
| `--track` | #e3dfd2 | #2f362e | #e3dfd2 | Trilho de progress e slider. |
| `--scrim` | rgba(32, 37, 31, 0.5) | rgba(0, 0, 0, 0.6) | rgba(32, 37, 31, 0.5) | Overlay atrás de dialogs e bottom sheets. |

## Type

Set text in one of the styles below: write its values from the Styles and Families tables, or, on a page that links or inlines tokens.css, prefer its variable, where the Styles table’s [CSS](https://pt.wikipedia.org/wiki/Cascading_Style_Sheets) column gives one.

### Use

```css
/* any surface: a style’s values from the Styles and Families tables */
font: 700 36px/44px Fredoka, Roboto, system-ui, sans-serif; letter-spacing: -0.01em;
/* a page that links or inlines tokens.css: prefer the variables, so that a change to tokens.css reaches the page */
font: var(--text-display-lg); letter-spacing: -0.01em;
font-family: var(--font-display);   /* the family alone */
```

### Styles

| style | CSS | size / line, italic, letter spacing | weight | family | usage |
| --- | --- | --- | --- | --- | --- |
| `display-lg` | `.display-lg`, `--text-display-lg` | 36px / 44px, letter-spacing -0.01em | 700 | `display` | 36sp. Números de destaque, onboarding. Máx. 1 por tela. |
| `display-md` | `.display-md`, `--text-display-md` | 30px / 38px, letter-spacing -0.01em | 700 | `display` | 30sp. Títulos de onboarding e telas vazias grandes. |
| `headline-lg` | `.headline-lg`, `--text-headline-lg` | 24px / 32px | 600 | `display` | 24sp. Título de tela (large top app bar). |
| `headline-md` | `.headline-md`, `--text-headline-md` | 20px / 28px | 600 | `display` | 20sp. Título de dialog e de seção principal. |
| `headline-sm` | `.headline-sm`, `--text-headline-sm` | 18px / 26px | 600 | `display` | 18sp. Título da top app bar small, título de card. |
| `body-lg` | `.body-lg`, `--text-body-lg` | 16px / 24px | 400 | `sans` | 16sp. Texto de leitura e valor de inputs. |
| `body-md` | `.body-md`, `--text-body-md` | 14px / 20px | 400 | `sans` | 14sp. Texto padrão de [UI](https://pt.wikipedia.org/wiki/Interface_do_utilizador), supporting text de listas. |
| `body-sm` | `.body-sm`, `--text-body-sm` | 12px / 16px | 400 | `sans` | 12sp. Helper text, legendas. Nunca menor que isso para leitura. |
| `label-lg` | `.label-lg`, `--text-label-lg` | 14px / 20px | 600 | `sans` | 14sp. Botões, tabs, headline de list item. |
| `label-md` | `.label-md`, `--text-label-md` | 12px / 16px | 500 | `sans` | 12sp. Label de input, chips, navigation bar. |
| `label-sm` | `.label-sm`, `--text-label-sm` | 11px / 16px, letter-spacing 0.02em | 500 | `sans` | 11sp. Badges e overlines (caixa alta). |
| `mono-md` | `.mono-md`, `--text-mono-md` | 13px / 20px | 400 | `mono` | 13sp. Códigos, IDs, cupons. |
| `button-md` | `.button-md`, `--text-button-md` | 14px / 20px | 600 | `sans` | Rótulo de botão sm e md. |
| `button-lg` | `.button-lg`, `--text-button-lg` | 16px / 24px | 600 | `sans` | Rótulo de botão lg. |
| `option-title` | `.option-title`, `--text-option-title` | 16px / 24px | 600 | `sans` | Título de CategoryItem, CalloutCard e Accordion, preço do ProductCard. |
| `selection-title` | `.selection-title`, `--text-selection-title` | 16px / 24px | 500 | `sans` | Título de OptionCard e PaymentOption não selecionados. |
| `selection-title-active` | `.selection-title-active`, `--text-selection-title-active` | 16px / 24px | 700 | `sans` | Título de OptionCard e PaymentOption selecionados; sem radio ou check visual. |
| `card-brand` | `.card-brand`, `--text-card-brand` | 10px / 12px | 700 | `sans` | Nome da bandeira no CardBrand. |
| `keypad` | `.keypad`, `--text-keypad` | 24px / 32px | 500 | `sans` | Número das teclas do NumericKeypad. |
| `pin-digit` | `.pin-digit`, `--text-pin-digit` | 24px / 32px | 600 | `display` | Ponto do PinInput. |

### Families

| family | CSS variable | stack |
| --- | --- | --- |
| `display` | `--font-display` | `Fredoka, Roboto, system-ui, sans-serif` |
| `sans` | `--font-sans` | `Inter, Roboto, system-ui, sans-serif` |
| `mono` | `--font-mono` | `"Roboto Mono", ui-monospace, monospace` |

## Spacing

Grid de 4dp (escala Tailwind). Valores em px = dp no Android.

### Use

```css
/* any surface: a token’s value from the table below */
padding: 0px;
/* a page that links or inlines tokens.css: prefer the token’s name, so that a change to tokens.css reaches the page */
padding: var(--space-0);
```

### Tokens (11)

| token | value | usage |
| --- | --- | --- |
| `--space-0` | 0px | Reset. |
| `--space-1` | 4px | Gap ícone↔texto pequeno, ajuste fino. |
| `--space-2` | 8px | Gap entre ícone e label; entre chips. |
| `--space-3` | 12px | Gap entre itens de formulário compactos; padding de chip. |
| `--space-4` | 16px | Margem lateral padrão da tela (compact) e padding de card. |
| `--space-5` | 20px | Padding horizontal de botões md. |
| `--space-6` | 24px | Padding de dialog e bottom sheet; margem lateral em telas medium. |
| `--space-8` | 32px | Separação entre seções. |
| `--space-10` | 40px | Respiro de telas vazias. |
| `--space-12` | 48px | Separação de blocos grandes. |
| `--space-16` | 64px | Topo de onboarding / ilustrações. |

## Radius

Cantos circulares, com os mesmos valores no código e no Figma. Raios concêntricos: o raio interno = raio externo − padding.

### Use

```css
/* any surface: a token’s value from the table below (--radius-none: 0px) */
/* a page that links or inlines tokens.css: prefer var(--radius-none), so that a change to tokens.css reaches the page */
```

### Tokens (8)

| token | value | usage |
| --- | --- | --- |
| `--radius-none` | 0px | Elementos full-bleed (app bar, navigation bar). |
| `--radius-xs` | 4px | Checkbox, marcas pequenas. |
| `--radius-sm` | 6px | Chips, FAB pequeno interno, miniaturas, botões de texto dentro de snackbar. |
| `--radius-md` | 8px | Inputs, botão sm, FAB small. |
| `--radius-lg` | 11px | Botões (md), cards, alerts, snackbar, FAB. |
| `--radius-xl` | 15px | Dialogs, botão lg. |
| `--radius-2xl` | 18px | Topo do bottom sheet, molduras de tela. |
| `--radius-full` | 9999px | Cápsulas: switch, avatar, icon button, badge, indicador da nav bar. |

## Shadow

Elevação suave e neutra. No escuro, a elevação vem mais da cor da superfície (surface-raised) que da sombra.

### Use

```css
/* any surface: a token’s value from the table below (--shadow-none: none) */
/* a page that links or inlines tokens.css: prefer var(--shadow-none), so that a change to tokens.css reaches the page */
```

### Tokens (6)

| token | value | usage |
| --- | --- | --- |
| `--shadow-none` | none | Elevação 0. |
| `--shadow-sm` | 0 1px 2px 0 rgba(9, 9, 11, 0.06) · dark: 0 1px 2px 0 rgba(0, 0, 0, 0.5) | Elevação 1dp: cards elevated, thumb do switch. |
| `--shadow-md` | 0 4px 6px -1px rgba(9, 9, 11, 0.08), 0 2px 4px -2px rgba(9, 9, 11, 0.06) · dark: 0 4px 6px -1px rgba(0, 0, 0, 0.5), 0 2px 4px -2px rgba(0, 0, 0, 0.4) | Elevação 3dp: FAB, top app bar rolada, menus. |
| `--shadow-lg` | 0 10px 15px -3px rgba(9, 9, 11, 0.10), 0 4px 6px -4px rgba(9, 9, 11, 0.08) · dark: 0 10px 15px -3px rgba(0, 0, 0, 0.6), 0 4px 6px -4px rgba(0, 0, 0, 0.5) | Elevação 6dp: snackbar, FAB pressionado. |
| `--shadow-xl` | 0 20px 25px -5px rgba(9, 9, 11, 0.12), 0 8px 10px -6px rgba(9, 9, 11, 0.08) · dark: 0 20px 25px -5px rgba(0, 0, 0, 0.7), 0 8px 10px -6px rgba(0, 0, 0, 0.6) | Elevação 12dp: dialogs e bottom sheets. |
| `--shadow-fab-scan` | 0 3px 8px 0 rgba(32, 37, 31, 0.24) | Botão Escanear da navigation bar. |

## Size

Dimensões de componentes em dp.

### Use

```css
/* any surface: a token’s value from the table below (--touch-target: 48px) */
/* a page that links or inlines tokens.css: prefer var(--touch-target), so that a change to tokens.css reaches the page */
```

### Tokens (9)

| token | value | usage |
| --- | --- | --- |
| `--touch-target` | 48px | Área de toque mínima de qualquer elemento interativo (Android/WCAG). |
| `--control-sm` | 40px | Botão/input compacto (a área de toque continua 48dp via margem). |
| `--control-md` | 48px | Altura padrão de botão e input. |
| `--control-lg` | 56px | Botão grande ([CTA](https://en.wikipedia.org/wiki/Call_to_action_%28marketing%29) de rodapé), FAB. |
| `--icon-sm` | 16px | Ícones em chips e badges. |
| `--icon-md` | 20px | Ícones em inputs e botões. |
| `--icon-lg` | 24px | Ícones de app bar, navigation bar e listas. |
| `--app-bar-height` | 64px | Top app bar small/center. |
| `--nav-bar-height` | 80px | Navigation bar inferior. |

## Opacity

### Use

```css
/* any surface: a token’s value from the table below (--opacity-hover: 0.08) */
/* a page that links or inlines tokens.css: prefer var(--opacity-hover), so that a change to tokens.css reaches the page */
```

### Tokens (3)

| token | value | usage |
| --- | --- | --- |
| `--opacity-hover` | 0.08 | Camada de estado hover sobre a cor do conteúdo. |
| `--opacity-pressed` | 0.12 | Camada de estado pressed / ripple. |
| `--opacity-disabled` | 0.38 | Conteúdo desabilitado quando não houver token disabled-*. |

## Breakpoint

Window size classes do Android.

### Use

```css
/* any surface: a token’s value from the table below (--bp-medium: 600px) */
/* a page that links or inlines tokens.css: prefer var(--bp-medium), so that a change to tokens.css reaches the page */
```

### Tokens (2)

| token | value | usage |
| --- | --- | --- |
| `--bp-medium` | 600px | ≥600dp: tablets em retrato, foldables abertos. Margem lateral 24dp. |
| `--bp-expanded` | 840px | ≥840dp: tablets em paisagem. Use navigation rail em vez de bottom bar. |
