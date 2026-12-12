# CategoryItem

Linha de categoria do catálogo: miniatura, nome, quantidade de produtos e chevron. Abre a lista de produtos da categoria.

## Anatomia
Altura mínima de 72dp, padding 8/12/8/8dp, gap 12dp, borda 1dp `border`, `radius-lg` (11dp). Miniatura 56dp em `bege` com `radius-md` (8dp), foto inteira (contain) ou ícone 24dp. Nome 16/24 600 em 1 linha, quantidade 14/20 `text-muted`, chevron 20dp `text-muted`.

## Estados
- **Hover/pressed:** `surface-hover` e `surface-pressed`.

## Regras
- Lista vertical com gap de 8dp.
- A quantidade vem no formato "4 produtos" ("1 produto" no singular).

## Props
`name`, `count`, `image` ou `icon`, `onClick` e atributos de `<button>`.
