# IconButton

Ação compacta representada só por um ícone, com área de toque de 48dp e forma circular (`radius-full`).

## Variantes
- `standard` — app bar, ações em cards e listas.
- `filled` — ação principal compacta (equivale ao primary).
- `tonal` — ação de destaque médio.
- `outlined` — ação secundária sobre fundos neutros.
- `inverse` — sobre `inverse-surface` (fechar a câmera, lanterna): bege translúcido 16%; selecionado vira `bg` com ícone `text`.
- `selected` — toggle (favoritar, fixar): o ícone vai para `primary`.

## Tom
- `tone="danger"` — ícone em `danger` (vermelho) para remover ou excluir, como a lixeira do `QuantityStepper` e a de excluir cartão. Funciona com a variante `standard`.

## Regras
- `label` é obrigatório: vira `aria-label` / `contentDescription`.
- Use ícones universalmente reconhecidos; se precisar explicar, use `Button` com texto.
- `size="sm"` (40dp) só em layouts densos; mantenha 48dp de área de toque com margem.
