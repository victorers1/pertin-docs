# AmountDisplay

Valor grande digitado no teclado numérico, na recarga de saldo.

## Anatomia
Valor em Fredoka 40/48 700 com algarismos tabulares; 8dp abaixo, a ajuda em `body-md` `text-muted`.

## Estados
| Estado | Valor | Ajuda |
| --- | --- | --- |
| `empty` | `text-subtle` | `text-muted` |
| `filled` | `text` | `text-muted` |
| `below-min` | `danger` | `danger` |

## Props
`value`, `hint`, `state`.
