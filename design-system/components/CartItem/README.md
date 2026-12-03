# CartItem

Linha do pedido na tela de leitura dos produtos: miniatura, nome, preço unitário e quantidade.

## Anatomia
Padding vertical 12dp, gap 12dp. Miniatura 48dp em `surface` com `radius-sm` (6dp) e ícone 24dp `text-muted` (ou foto). Nome `label-lg` (14/20 600), meta `body-sm` `text-muted`. `QuantityStepper` à direita.

## Props
`name`, `meta`, `icon` ou `image`, `quantity`, `max`, `onIncrease`, `onDecrease`, `onRemove`.
