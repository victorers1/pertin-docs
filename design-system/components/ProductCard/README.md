# ProductCard

Produto do catálogo: foto ou ícone, nome, unidade, preço e estoque.

## Anatomia
Miniatura quadrada em `surface` com `radius-lg` (11dp) e ícone 40dp `text-muted`; 8dp abaixo, os textos com 2dp entre si: nome `label-lg`, unidade `body-sm` `text-muted`, preço 16/24 600, estoque `body-sm` `text-muted`. Selo no canto superior esquerdo (8dp), cápsula 2/8dp, 11/16 600.

## Estoque
| `stock` | Selo | Texto do estoque |
| --- | --- | --- |
| `available` | — | `text-muted` |
| `low` | “Últimas unidades” em `warning-soft` / `warning` | 12/16 600 `warning` |
| `out` | “Esgotado” em `inverse-surface` / `on-inverse` | nome, preço e ícone em `text-muted` |

## Nomes e imagens
- Nome em uma linha com reticências, mantendo o nome completo acessível.
- Fotos de produto vêm do catálogo/CMS; imagens do protótipo são provisórias. Preserve fallback com ícone quando não houver foto.
