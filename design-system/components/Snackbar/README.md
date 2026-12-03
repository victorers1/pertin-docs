# Snackbar

Confirmação breve de uma ação, na parte inferior da tela, acima da navigation bar e do FAB.

## Anatomia
`inverse-surface` + `on-inverse`, `radius-lg` (11dp), `shadow-lg`, até 2 linhas, uma ação de texto em `inverse-primary` (ex.: “Desfazer”).

## Regras
- Some sozinho em 4–10s; com ação, fique no limite maior.
- Uma por vez; a nova substitui a anterior.
- Não use para erros que exigem ação — use `Alert` ou `Dialog`.
