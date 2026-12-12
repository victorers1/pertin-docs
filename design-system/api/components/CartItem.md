# CartItem

Linha do pedido na tela de leitura dos produtos: miniatura, nome, preço unitário e quantidade.

Contrato de referência do handoff de 2026-12-12. Consulte [anatomia, estados e regras](../../components/CartItem/README.md) e a [origem da revisão](../../CHANGELOG.md).

## Props (CartItemProps)

| Prop | Tipo | Obrigatória | Observação |
| --- | --- | --- | --- |
| `name` | `React.ReactNode` | Sim |  |
| `meta` | `React.ReactNode` | Não |  |
| `icon` | `IconSlot` | Não |  |
| `image` | `string` | Não |  |
| `imageAlt` | `string` | Não |  |
| `quantity` | `number` | Não |  |
| `max` | `number` | Não |  |
| `onIncrease` | `() => void` | Não |  |
| `onDecrease` | `() => void` | Não |  |
| `onRemove` | `() => void` | Não |  |
| `disabled` | `boolean` | Não |  |
| `className` | `string` | Não |  |
