# IconButton

Ação compacta representada só por um ícone, com área de toque de 48dp e forma circular (`radius-full`).

Contrato de referência do handoff de 2026-12-12. Consulte [anatomia, estados e regras](../../components/IconButton/README.md) e a [origem da revisão](../../CHANGELOG.md).

## Props (IconButtonProps)

| Prop | Tipo | Obrigatória | Observação |
| --- | --- | --- | --- |
| `icon` | `IconSlot` | Sim |  |
| `label` | `string` | Sim | Obrigatório: vira aria-label / contentDescription. |
| `variant` | `'standard' \| 'filled' \| 'tonal' \| 'outlined' \| 'inverse'` | Não |  |
| `tone` | `'default' \| 'danger'` | Não | danger: ícone em vermelho (remover, excluir). |
| `size` | `'sm' \| 'md'` | Não |  |
| `selected` | `boolean` | Não |  |
| `iconVariant` | `'outline' \| 'filled'` | Não | selected já usa filled. |
| `state` | `InteractionState` | Não |  |

Também aceita atributos de `React.ButtonHTMLAttributes<HTMLButtonElement>`.

`label` é obrigatório. Use `tone="danger"` para remover ou excluir, inclusive na lixeira do stepper.
