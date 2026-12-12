# ProductCard

Produto do catálogo: foto ou ícone, nome, unidade, preço e estoque.

Contrato de referência do handoff de 2026-12-12. Consulte [anatomia, estados e regras](../../components/ProductCard/README.md) e a [origem da revisão](../../CHANGELOG.md).

## Props (ProductCardProps)

| Prop | Tipo | Obrigatória | Observação |
| --- | --- | --- | --- |
| `name` | `React.ReactNode` | Sim |  |
| `unit` | `React.ReactNode` | Não |  |
| `price` | `React.ReactNode` | Sim |  |
| `stock` | `'available' \| 'low' \| 'out'` | Não |  |
| `stockText` | `React.ReactNode` | Não |  |
| `badge` | `string` | Não |  |
| `icon` | `IconSlot` | Não |  |
| `image` | `string` | Não |  |
| `imageAlt` | `string` | Não |  |
| `onClick` | `React.MouseEventHandler` | Não |  |
| `className` | `string` | Não |  |
