# PaymentOption

Forma de pagamento selecionável: saldo, Pix ou cartão.

## Anatomia
Padding 16dp, gap 12dp, borda 1dp `border-strong`, `radius-lg` (11dp). Ícone 24dp `text-muted`, título 16/24 600, apoio `body-sm` `text-muted`.

## Estados
- **Selecionado:** fundo `primary-soft`, borda 2dp `primary`, título e ícone `on-primary-soft`.
- **Desabilitado:** borda 1dp `border`, texto e ícone `disabled-text` (ex.: saldo que não cobre a compra).

## Regras
- Use em grupo com `role="radiogroup"`, 12dp entre as opções.
