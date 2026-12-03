# Fab

Floating action button: a ação mais importante da tela, flutuando no canto inferior direito, 16dp das bordas e acima da navigation bar.

## Variantes
- `primary` (padrão), `tonal`, `surface`.
- `extended` + `label` — mostra o texto; use em telas com muito conteúdo para deixar a ação explícita. Recolha para o FAB normal ao rolar.
- `size="sm"` 40dp — telas secundárias.

## Regras
- No máximo um FAB por tela. Nunca para ações destrutivas.
- 56dp, `radius-lg` (11dp; small: `radius-md` 8dp), `shadow-md` (pressed: `shadow-lg`).
- Sem `extended`, o `label` vira o `aria-label`.
