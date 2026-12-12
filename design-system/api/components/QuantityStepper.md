# QuantityStepper

Ajusta a quantidade de um item do pedido com diminuir, número e aumentar.

Contrato de referência do handoff de 2026-12-12. Consulte [anatomia, estados e regras](../../components/QuantityStepper/README.md) e a [origem da revisão](../../CHANGELOG.md).

## Props (QuantityStepperProps)

| Prop | Tipo | Obrigatória | Observação |
| --- | --- | --- | --- |
| `value` | `number` | Não |  |
| `max` | `number` | Não |  |
| `onIncrease` | `() => void` | Não |  |
| `onDecrease` | `() => void` | Não |  |
| `onRemove` | `() => void` | Não |  |
| `disabled` | `boolean` | Não |  |
| `increaseLabel` | `string` | Não |  |
| `decreaseLabel` | `string` | Não |  |
| `removeLabel` | `string` | Não |  |
| `className` | `string` | Não |  |
