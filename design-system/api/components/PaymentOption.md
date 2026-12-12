# PaymentOption

Forma de pagamento selecionável: saldo, Pix ou cartão.

Contrato de referência do handoff de 2026-12-12. Consulte [anatomia, estados e regras](../../components/PaymentOption/README.md) e a [origem da revisão](../../CHANGELOG.md).

## Props (PaymentOptionProps)

| Prop | Tipo | Obrigatória | Observação |
| --- | --- | --- | --- |
| `title` | `React.ReactNode` | Sim |  |
| `description` | `React.ReactNode` | Não |  |
| `icon` | `IconSlot` | Não |  |
| `selected` | `boolean` | Não |  |

Também aceita atributos de `React.ButtonHTMLAttributes<HTMLButtonElement>`.

A seleção usa cor, borda/fundo e peso 500 → 700, sem radio ou check visual. Exponha nome, grupo e estado selecionado às tecnologias assistivas.
