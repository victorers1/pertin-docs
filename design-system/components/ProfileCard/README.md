# ProfileCard

Cartão do topo do perfil: iniciais, nome, e-mail, unidade e situação do cadastro.

## Anatomia
Padding 24/20dp, gap 4dp, fundo `surface`, `radius-lg` (11dp), centralizado. Avatar 72dp `primary-soft` com iniciais `headline-lg` `on-primary-soft` (4dp extra abaixo), nome `headline-md`, e-mail `body-md` `text-muted`, unidade `body-sm` `text-muted`. Situação: cápsula 2/10dp com ícone 14dp, 12/16 600, 8dp acima.

## Situação
| `status` | Cores | Ícone |
| --- | --- | --- |
| `active` | `success-soft` / `success` | `check-circle` |
| `pending` | `warning-soft` / `warning` | `clock` |
