# Chip

Elemento compacto (32dp, `radius-sm` 6dp, texto 14/20 médio) para filtrar, sugerir ações ou representar valores inseridos.

## Variantes
- `filter` — alterna seleção; selecionado = `primary-soft` + check. Nos chips de valor (R$ 20 / 50 / 100) use `check={false}`: o selecionado fica só com o fundo `primary-soft`.
- `assist` — atalho para uma ação contextual, com ícone opcional.
- `input` — valor que o usuário adicionou (tag, filtro aplicado), com botão de remover.

## Regras
- Texto curto (1–2 palavras), sentence case.
- Grupos de chips: gap `space-2`, rolagem horizontal até a borda da tela (margem `space-4` no início e no fim).
- Área de toque: complete 48dp com o espaçamento vertical da linha.
