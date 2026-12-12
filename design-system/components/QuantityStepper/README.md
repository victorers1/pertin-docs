# QuantityStepper

Ajusta a quantidade de um item do pedido com diminuir, número e aumentar.

## Anatomia
Dois `IconButton` `standard` `sm` (40dp, ícone 20dp `text-muted`) com o número no meio (24dp de largura, 16/24 600, algarismos tabulares), 4dp entre eles.

## Estados
| Quantidade | Botão da esquerda |
| --- | --- |
| 1 unidade | lixeira em `danger` (`IconButton` `tone="danger"`): remove o item |
| várias | menos: diminui 1 |

## Props
`value`, `max`, `onIncrease`, `onDecrease`, `onRemove`, `disabled`.
