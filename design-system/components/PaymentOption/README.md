# PaymentOption

Forma de pagamento selecionável: saldo, Pix ou cartão.

## Anatomia
Padding 16dp, gap 12dp, borda 1dp `border-strong`, `radius-lg` (11dp). Ícone 24dp `text-muted`, título 16/24 500, apoio `body-sm` `text-muted`.

## Estados
- **Selecionado:** fundo `primary-soft`, borda 2dp `primary`, título e ícone `on-primary-soft`, título em 700. Sem radio ou check: a seleção é só a cor e o peso da fonte.
- **Desabilitado:** borda 1dp `border`, texto e ícone `disabled-text` (ex.: saldo que não cobre a compra).

## Regras
- Use em grupo com `role="radiogroup"`, 12dp entre as opções.

## Acessibilidade
- Exponha o estado selecionado, o nome e o grupo de escolha às tecnologias assistivas (web: `role="radio"`/`aria-checked` em grupo; Compose: `selectable` com `Role.RadioButton`). A semântica não exige desenhar radio ou check. Preserve foco e navegação por teclado.
