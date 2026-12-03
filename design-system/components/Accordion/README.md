# Accordion

Pergunta frequente que abre a resposta ao tocar.

## Anatomia
`radius-lg` (11dp). Pergunta com padding 16dp, altura mínima 64dp, 16/24 600; indicador em círculo de 32dp com ícone 20dp. Resposta com padding 0/16/16dp, 14/22, `text`.

## Estados
| | Fechado | Aberto |
| --- | --- | --- |
| Fundo | `bege` (#F4F1E9) | `primary-soft` |
| Pergunta | `text` | `on-primary-soft` |
| Indicador | `surface-raised` + `plus` `text` | `primary` + `minus` `on-primary` |

## Regras
- Lista com 12dp entre as perguntas; só uma aberta por vez.
