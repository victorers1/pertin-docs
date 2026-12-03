# NavigationBar

Navegação inferior entre 3 a 5 destinos de mesmo nível.

## Anatomia
80dp de altura, `surface-raised` com linha superior `border`. Cada item: indicador pill 64×32dp (`primary-soft` no ativo), ícone 24dp, label `label-md` sempre visível.

## Regras
- 3–5 destinos; labels de uma palavra.
- O destino ativo usa `on-primary-soft` no ícone e label em 600.
- Badges: número em `danger` (até 99+) ou ponto para “há novidade”.
- Some em telas de detalhe/fluxos; em telas ≥ `bp-expanded` (840dp) troque por navigation rail.
- Aplique `WindowInsets.navigationBars` abaixo dela.

## Destino em destaque e só ícones
- `prominent: true` num item vira um botão circular 64dp em `accent` (Lima, ícone `on-accent`) que sobe 36dp acima da barra, com borda 4dp `surface-raised`. Ele dispara `onClick` e nunca fica ativo: é uma ação (Escanear a entrada), não um destino. No máximo um, no centro.
- `hideLabels` deixa só os ícones (barra de 72dp); o `label` de cada item vira `aria-label`. Use só com ícones inequívocos.
