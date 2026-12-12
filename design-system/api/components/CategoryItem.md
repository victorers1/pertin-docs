# CategoryItem

Linha de categoria do catálogo: miniatura, nome, quantidade de produtos e chevron. Abre a lista de produtos da categoria.

Contrato de referência do handoff de 2026-12-12. Consulte [anatomia, estados e regras](../../components/CategoryItem/README.md) e a [origem da revisão](../../CHANGELOG.md).

## Props (CategoryItemProps)

| Prop | Tipo | Obrigatória | Observação |
| --- | --- | --- | --- |
| `name` | `React.ReactNode` | Sim |  |
| `count` | `React.ReactNode` | Não | ex.: "4 produtos" |
| `image` | `string` | Não |  |
| `icon` | `IconSlot` | Não |  |

Também aceita atributos de `React.ButtonHTMLAttributes<HTMLButtonElement>`.
