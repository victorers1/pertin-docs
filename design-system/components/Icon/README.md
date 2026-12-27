# Icon

Ícones arredondados em duas versões — **contorno** (`outline`) e **preenchido** (`filled`) — numa grade de 24×24dp com traço de 2dp, pontas e junções arredondadas e cantos com raio mínimo de 1dp (nada pontudo).

## Versões
| Versão | Quando usar |
| --- | --- |
| `outline` (padrão) | Estado normal: app bar, listas, inputs, botões, navegação inativa. |
| `filled` | Estado **ativo/selecionado** (aba ou item da navigation bar ativo, favorito marcado), ícones de status em alerts, e destaques sobre fundos coloridos. |

Regra de ouro: **contorno = disponível, preenchido = ativo**. Não misture as duas versões no mesmo grupo sem esse significado. Ícones só de linha (`plus`, `check`, setas, `swap`, `menu`, `barcode`, `scan`) são iguais nas duas versões.

## Categorias
- **Geral** (40): navegação, ações, status e utilidades — inclui `help` (interrogação), para ajuda e perguntas frequentes.
- **Compras** (24): carrinho, cesta, sacola, loja, etiqueta, desconto, cupom, nota, código de barras, scan, [QR](https://pt.wikipedia.org/wiki/Código_QR), cartão, dinheiro, carteira, pacote, entrega, presente, fruta, laticínios, balança — e `plus-circle`/`minus-circle` (em Geral) para quantidade.

## Uso
- Tamanhos: `icon-sm` 16dp (chips, badges), `icon-md` 20dp (inputs, botões), `icon-lg` 24dp (app bar, navigation bar, listas). Escale o vetor; não redesenhe.
- Cor: sempre pela cor do contexto (`text`, `text-muted`, `primary`, `on-primary`) — o [SVG](https://pt.wikipedia.org/wiki/SVG) é de tinta única em `currentColor`.
- Ícones de ação pequenos lado a lado (topo da tela: ajuda, notificações, perfil): todos como `IconButton` `standard`, na mesma cor e no mesmo tamanho (24dp). Nunca um em `primary` e outro em `text` no mesmo grupo.
- Ícone sozinho como ação → `IconButton` com `label` (vira `contentDescription`).
- Os componentes já aplicam a regra: `NavigationBar` e `Tabs` trocam para `filled` no item ativo; `IconButton selected` usa `filled`; `Alert` usa `filled`.

## Props
`name` (um de `Icon.names`), `variant` (`outline` | `filled`), `size` (padrão 24), `label` (torna o ícone significativo).

## Android
Cada ícone é **um único path preenchido** (sem stroke, máscara ou grupos), então importa limpo como Vector Drawable: Android Studio › New › Vector Asset › Local file. Use os [SVGs](https://pt.wikipedia.org/wiki/SVG) de **Assets › Icons-Outline** e **Icons-Filled**, nomeie como `ic_<nome>_outline` / `ic_<nome>_filled` e aplique `tint` com o token.
