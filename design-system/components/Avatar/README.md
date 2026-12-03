# Avatar

Representa uma pessoa ou parceiro: foto, iniciais (até 2) ou ícone de usuário como fallback.

## Tamanhos
`sm` 32dp (listas densas, chips) · `md` 40dp (listas, app bar) · `lg` 56dp (perfil, cabeçalhos).

## Regras
- Iniciais em `on-primary-soft` sobre `primary-soft`.
- Status (`online`, `away`, `busy`, `offline`) é um ponto com borda na cor do fundo — acompanhe com texto quando o status for importante.
- Fotos: corte central, `object-fit: cover` / `ContentScale.Crop`.
