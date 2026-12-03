# Checkbox

Seleção múltipla e independente, ou um único sim/não que só vale após confirmar (ex.: aceitar termos).

## Estados
Desmarcado · marcado (`primary` + check em `on-primary`) · indeterminado (seleção parcial de uma lista) · hover (halo `surface-hover`) · foco (`focus-ring`) · erro (borda `danger`) · desabilitado.

## Regras
- Caixa de 20dp com `radius-xs` (4dp), mas a linha inteira (caixa + texto) é tocável com no mínimo 48dp de altura.
- Para ligar/desligar algo com efeito imediato, use `Switch`.
- Labels afirmativos: “Receber notificações”, não “Não receber notificações”.
