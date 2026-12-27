# Pertin

Esta é a documentação oficial do design system compartilhado pelo Android e pelo backoffice. Diretrizes, componentes, contratos e tokens de referência são mantidos somente nesta pasta. Os arquivos de `pertin-design` são artefatos do Claude usados para revisão e atualização, com origem e diferenças registradas no [changelog](CHANGELOG.md).

- [Contrato visual](DESIGN.md): composição das telas, adaptação e acessibilidade.
- [Tokens oficiais](tokens.json) e [catálogo de tokens](api/tokens.md).
- [Guia Android](android.md) e [índice de componentes](components/README.md).
- [Padrão de compra pelo app](patterns/compra.md): composição e estados do fluxo de compra.

[SVGs](https://pt.wikipedia.org/wiki/SVG), fontes, [CSS](https://pt.wikipedia.org/wiki/Cascading_Style_Sheets), bundles e previews usados em execução permanecem nas aplicações. O pacote Android de origem está registrado nesta [revisão histórica](https://github.com/victorers1/pertin-android/tree/d72194a90219550e5643733a90dbea4fdca5f1a8/Pertin%20-%20Design%20System). Seus recursos locais precisam ser atualizados explicitamente a partir das decisões oficiais; esta revisão documental não altera a [UI](https://pt.wikipedia.org/wiki/Interface_do_utilizador) em execução. As medidas Android exigem adaptação explícita para a web.

Pertin é o design system do app Pertin — autoatendimento para quitandas e pontos de conveniência dentro do condomínio. Construído a partir do **brandbook Pertin** (cores, tipografia, voz e personalidade) sobre a base do Lumen: dimensões Android (dp, sp, 48dp de toque), cantos circulares e ícones arredondados.

**Essência:** conveniência de perto. Use como filtro: se uma decisão deixa a experiência mais distante, complicada ou impessoal, ela não reforça a Pertin.

## Princípios

1. **Próxima.** Fala de um jeito humano, simples e familiar.
2. **Prática.** Vai direto ao ponto e facilita decisões — a interface reduz dúvidas, não cria etapas.
3. **Confiável.** Clara sobre produtos, preços, etapas e disponibilidade.
4. **Atual.** Linguagem visual contemporânea e experiência digital intuitiva.
5. **Acessível por padrão.** Texto ≥ 4.5:1 nos dois temas, controles e foco ≥ 3:1, área de toque ≥ 48dp, nada comunicado só por cor.

A Pertin **não deve ser** distante, burocrática, excessivamente técnica, infantilizada ou exageradamente promocional.

## Cores

*Verde para reconhecer. Lima para destacar.* O verde vem da natureza do Rio Grande do Norte e é uma das cores da sua bandeira.

### Cores oficiais (brandbook)
| Cor | Hex | Uso |
| --- | --- | --- |
| Verde Pertin | `#055023` | Presença institucional, títulos, botões primários e fundos de destaque → `primary` |
| Verde-lima | `#B8D427` | Acento pontual → `accent`, só no botão de destaque e no ícone do app. **Nunca como texto sobre bege.** |
| Bege de apoio | `#F4F1E9` | Fundo de tela, áreas de respiro → `bg` |
| Grafite de apoio | `#20251F` | Texto → `text`, snackbar → `inverse-surface` |
| Cinza da porta | `#8C918A` | Exclusivo da porta na logo grafite. **Não usar na [UI](https://pt.wikipedia.org/wiki/Interface_do_utilizador).** |

Neutros do brandbook completam o sistema: `#FBFAF6` (superfícies elevadas), `#EAE5D6` (tonal), `#E3DFD2` e `#DAD5C6` (linhas), `#4A574D` e `#5A675D` (textos de apoio), `#D9E4D2` e `#8FB08F` (texto sobre verde).

### Camadas de tokens
Primitivos com os nomes da marca (`verde-pertin`, `verde-lima`, `bege`, `grafite`…) → tokens semânticos (`primary`, `on-primary`, `text-muted`, `danger-soft`…), que trocam de valor entre Claro e Escuro. A UI só usa os semânticos.

### Pares obrigatórios
| Fundo | Conteúdo | Contraste (claro) |
| --- | --- | --- |
| `bg` (bege) | `text` (grafite) | 13.8:1 |
| `bg` | `primary-text` (verde) | 8.5:1 |
| `primary` (verde) | `on-primary` (bege) | 8.5:1 |
| `accent` (lima) | `on-accent` (verde) | 5.7:1 |
| `primary-soft` | `on-primary-soft` | 7.7:1 |
| `*-soft` de status | `success` / `warning` / `danger` | ≥ 4.8:1 |
| `inverse-surface` (grafite) | `on-inverse` (bege) | 13.8:1 |

### Derivados (fora do brandbook)
Não estão no brandbook e foram derivados da marca: tons de hover/pressed, `border-strong` (`#808C82`, para a borda de inputs atingir 3:1 — a borda `#CFCABA` do mockup fica 1.5:1), cores de status e todo o tema escuro.

- **Status:** sucesso = Verde Pertin; erro = terracota `#9A3B2E` (o vermelho do “Em vez de” no brandbook); aviso = âmbar quente `#8A5A00`.
- **Tema escuro:** superfícies grafite-esverdeadas (`#141813` → `#20251F` → `#2A3029`), texto bege, e um verde mais claro (`#4C9A63`) no lugar do Verde Pertin para manter contraste sobre fundo escuro. Lima não muda.
- **Claro · fundo branco** (`data-theme="branco"`): igual ao Claro, com `bg` branco (`#FFFFFF`). É o tema das telas do app. Campos, botões secondary, chips, checkbox, bottom sheet e app bar usam `bg` e ficam brancos. Cards que precisam continuar bege usam `bege` direto (`#F4F1E9`). No artefato de origem, esse tema é aplicado ao contêiner da tela. O tema escuro continua obrigatório na implementação.

## Tipografia

*Expressão na marca. Clareza na experiência.*

- **Fredoka** — títulos e números de destaque (display, headline). Arredondada e expressiva. Pesos 600 e 700.
- **Inter** — texto e interface (body, label): descrições, preços, botões e navegação. Neutra e funcional. Pesos 400, 500 e 600; peso 700 para seleções e bandeiras de cartão.

Tamanhos em **sp** — respeitam a escala de fonte do usuário; teste a 200%.

| Estilo | Fonte | Tamanho / linha | Peso | Uso |
| --- | --- | --- | --- | --- |
| `display-lg` | Fredoka | 36 / 44 | 700 | Valores de destaque (total, saldo) |
| `display-md` | Fredoka | 30 / 38 | 700 | Onboarding |
| `headline-lg` | Fredoka | 24 / 32 | 600 | Título de tela |
| `headline-md` | Fredoka | 20 / 28 | 600 | Título de dialog |
| `headline-sm` | Fredoka | 18 / 26 | 600 | App bar, título de card, categoria |
| `body-lg` | Inter | 16 / 24 | 400 | Leitura, valor de input |
| `body-md` | Inter | 14 / 20 | 400 | Texto padrão de [UI](https://pt.wikipedia.org/wiki/Interface_do_utilizador) |
| `body-sm` | Inter | 12 / 16 | 400 | Helper text, legendas |
| `label-lg` | Inter | 14 / 20 | 600 | Botões, tabs |
| `label-md` | Inter | 12 / 16 | 500 | Labels, chips, navigation bar |
| `label-sm` | Inter | 11 / 16 | 500 | Badges, overlines |
| `option-title` | Inter | 16 / 24 | 600 | CategoryItem, CalloutCard, Accordion e preço do ProductCard |
| `selection-title` | Inter | 16 / 24 | 500 | OptionCard e PaymentOption não selecionados |
| `selection-title-active` | Inter | 16 / 24 | 700 | OptionCard e PaymentOption selecionados |
| `card-brand` | Inter | 10 / 12 | 700 | Nome curto de bandeira no CardBrand |

Preços e quantidades em Inter com números tabulares (`font-variant-numeric: tabular-nums` / `fontFeatureSettings = "tnum"`). O logotipo é vetorizado — nunca recrie em Fredoka.

## Espaçamento e layout

Grid de **4dp** (`space-1` = 4 … `space-16` = 64).

- Margem lateral da tela: `space-4` (16dp) em compact; `space-6` (24dp) a partir de `bp-medium` (600dp).
- Padding de card e de list item: `space-4`. Padding de dialog/sheet: `space-6`.
- Entre campos de formulário: `space-5`. Entre seções: `space-8`.
- Altura de controles: `control-sm` 40 · `control-md` 48 · `control-lg` 56. Área de toque mínima: `touch-target` 48dp.
- ≥ `bp-expanded` (840dp): navigation rail, conteúdo em colunas, largura máxima de leitura ~640dp.

## Raios e cantos

Cantos circulares, com os mesmos valores na especificação oficial, na web e no Android. Use arco circular em todas as plataformas, sem squircle.

| Token | Valor | Uso |
| --- | --- | --- |
| `radius-xs` | 4 | Checkbox |
| `radius-sm` | 6 | Chips, ação do snackbar, miniaturas |
| `radius-md` | 8 | Inputs, botão sm, FAB small, teclas e quadros de senha |
| `radius-lg` | 11 | Botões, cards, alerts, snackbar, FAB |
| `radius-xl` | 15 | Dialogs, botão lg |
| `radius-2xl` | 18 | Bottom sheet, molduras de tela |
| `radius-full` | 9999 | Cápsulas: switch, avatar, icon button, badge, nav indicator |

- **Sem suavização:** em arquivos de design, use *Corner smoothing* 0% em todo retângulo com raio. Na web, `border-radius` simples (sem `corner-shape`). No Android, `RoundedCornerShape` — veja a seção Android.
- **Concêntricos:** elemento dentro de outro usa raio interno = raio externo − padding (ex.: card 11 com padding 8 → miniatura interna 3–4, use `radius-xs`).

## Elevação
| Token | dp | Onde |
| --- | --- | --- |
| `shadow-none` | 0 | Superfícies em repouso |
| `shadow-sm` | 1 | Card elevated, thumb do switch |
| `shadow-md` | 3 | FAB, app bar rolada |
| `shadow-lg` | 6 | Snackbar, FAB pressionado |
| `shadow-xl` | 12 | Dialog, bottom sheet |

No escuro a elevação se percebe principalmente pela cor da superfície; a sombra é reforço.

## Estados de interação

Todo componente interativo implementa os mesmos estados:

| Estado | Regra |
| --- | --- |
| Default | Tokens base. |
| Hover | Mouse/trackpad (tablets, ChromeOS): `surface-hover` ou `*-hover`. |
| Pressed | Toque: `surface-pressed` / `*-pressed`. No Android, ripple na cor do conteúdo com `opacity-pressed` (0.12). |
| Focus | Teclado, D-pad, switch access: anel `focus-ring` 2dp com offset 2dp (inputs: borda `primary` + halo `focus-ring-soft`). |
| Selected / ativo | `primary-soft` + `on-primary-soft`, ou `primary` para controles marcados. |
| Error | Borda e mensagem em `danger`. |
| Disabled | `disabled-bg` + `disabled-text`; sem hover/ripple. Prefira explicar por que está desabilitado. |
| Loading | Spinner no lugar do conteúdo, largura preservada, toques bloqueados. |

## Movimento
- Durações: 150ms (cores, hover), 200–250ms (switch, tabs, entrada de snackbar), 300–350ms (sheet, dialog, transições de tela).
- Easing: padrão `cubic-bezier(0.2, 0, 0, 1)`; saída `cubic-bezier(0.3, 0, 1, 1)`.
- Respeite “Remover animações” do sistema (`prefers-reduced-motion` / `ANIMATOR_DURATION_SCALE` = 0).
- Transição de tela no Android: a tela atual some em 90ms e só então a nova aparece, até completar 300ms. Ao avançar, ela vem 24dp da direita; ao voltar, da esquerda. Entre abas não há deslocamento, e a duração é 220ms.
- Anime opacidade, posição e escala. Mudança de altura só em um item por vez, como a resposta do Accordion ou a linha do pedido.
- Uma animação de destaque por tela, só em resultado positivo (ícone de sucesso). Movimento contínuo só no skeleton, no progresso e na linha do ScanFrame.

## Iconografia
64 ícones próprios, **arredondados** (traço 2dp, pontas, junções e cantos arredondados — nada pontudo), cada um em duas versões:

- **Contorno** (`outline`) — padrão, para estados normais.
- **Preenchido** (`filled`) — estado ativo/selecionado (navigation bar, tabs, favorito), status em alerts e destaques.

Duas categorias: **Geral** (40, com `help` para ajuda e [FAQ](https://pt.wikipedia.org/wiki/FAQ)) e **Compras** (24 — carrinho, cesta, sacola, loja, etiqueta, desconto, cupom, nota, código de barras, scan, [QR](https://pt.wikipedia.org/wiki/Código_QR), cartão, dinheiro, carteira, pacote, entrega, presente, fruta, laticínios, balança). Tamanhos `icon-sm` 16 · `icon-md` 20 · `icon-lg` 24. Ícones de ação pequenos lado a lado (ajuda, notificações no topo) usam todos `IconButton` `standard`, na mesma cor e tamanho. Cada [SVG](https://pt.wikipedia.org/wiki/SVG) é um único path em `currentColor`: no Android importe como Vector Drawable e aplique `tint`. Arquivos em **Assets › Icons-Outline / Icons-Filled**; o componente `Icon` traz o mesmo conjunto.

## Logo
Os arquivos do brandbook estão em **Assets › Logos**: logo positiva (verde, porta lima, sobre bege), símbolo positivo e símbolo negativo (branco, porta lima, sobre Verde Pertin). O ícone do app é o símbolo negativo sobre Verde Pertin, com cantos circulares.

## Voz e textos (pt-BR)

*Falar perto. Explicar com clareza.*

| Em vez de | Prefira |
| --- | --- |
| “Operação concluída com sucesso.” | “Tudo certo! Sua compra foi confirmada.” |
| “Falha ao processar transação.” | “Não foi possível concluir o pagamento. Tente novamente.” |

Princípios de escrita:
1. Comece pela informação mais importante.
2. Use frases curtas e verbos de ação.
3. Explique o próximo passo quando necessário.
4. Seja transparente sobre preço, estoque e pagamento.
5. Evite gírias que envelheçam rápido.

Exemplos: “Encontre o que precisa por aqui.” · “Adicione ao carrinho.” · “Compra confirmada.” · “Este produto está indisponível no momento.”

Sentence case em botões, títulos e tabs. Valores `R$ 12,90`, datas `5 de dez.`, horas `14h30`.

## Componentes

O [índice de componentes](components/README.md) reúne anatomia, estados, props e regras. Ações: Button, IconButton e Fab; entradas: TextField, Checkbox, Radio/RadioGroup, Switch e Chip; navegação: TopAppBar, NavigationBar e Tabs; feedback: Alert, Snackbar, Dialog e BottomSheet; padrões do app incluem CartItem, QuantityStepper, ProductCard, OptionCard, PaymentOption, CardBrand, CategoryItem, CalloutCard e PageIndicator.

Seleção em OptionCard e PaymentOption usa borda, fundo, cor de conteúdo e peso do título: 500 em repouso e 700 quando selecionado, sem radio ou check desenhado. Preserve semântica de seleção e anúncio do estado em leitores de tela; teclado e toque devem permitir a mesma escolha.

Nomes de produto em listas e carrinho ocupam uma linha com reticências; preserve o nome completo para tecnologias assistivas. A lixeira de remoção usa IconButton com `tone="danger"` e rótulo que identifica o item. Bandeiras de cartão usam CardBrand, sem inventar crédito/débito. Categorias usam CategoryItem, sugestões usam CalloutCard e o tutorial usa PageIndicator.

O bundle React do Claude é uma implementação de referência para revisar o contrato. Adapte o comportamento aos componentes nativos de cada plataforma; o [guia Android](android.md) descreve a tradução para Compose. Não faça o build consumir arquivos de `pertin-docs` ou `pertin-design` diretamente.
