# CalloutCard

Card de chamada para uma ação opcional, como "Sugerir um produto" no fim do catálogo.

Contrato de referência do handoff de 2026-12-12. Consulte [anatomia, estados e regras](../../components/CalloutCard/README.md) e a [origem da revisão](../../CHANGELOG.md).

## Props (CalloutCardProps)

| Prop | Tipo | Obrigatória | Observação |
| --- | --- | --- | --- |
| `title` | `React.ReactNode` | Sim |  |
| `description` | `React.ReactNode` | Não |  |
| `icon` | `IconSlot` | Não |  |
| `action` | `React.ReactNode` | Não | normalmente um Button secondary sm |
| `className` | `string` | Não |  |
