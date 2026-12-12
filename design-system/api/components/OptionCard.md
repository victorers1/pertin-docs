# OptionCard

Cartão tocável para escolher uma opção numa lista de escolha única, como o condomínio no cadastro.

Contrato de referência do handoff de 2026-12-12. Consulte [anatomia, estados e regras](../../components/OptionCard/README.md) e a [origem da revisão](../../CHANGELOG.md).

## Props (OptionCardProps)

| Prop | Tipo | Obrigatória | Observação |
| --- | --- | --- | --- |
| `title` | `React.ReactNode` | Sim |  |
| `description` | `React.ReactNode` | Não |  |
| `selected` | `boolean` | Não |  |
| `icon` | `IconSlot` | Não |  |

Também aceita atributos de `React.ButtonHTMLAttributes<HTMLButtonElement>`.

A seleção usa cor, borda/fundo e peso 500 → 700, sem radio ou check visual. Exponha nome, grupo e estado selecionado às tecnologias assistivas.
