# TopAppBar

Barra superior com título, navegação e até 3 ações.

## Variantes
- `small` (padrão) — 64dp, título à esquerda (`headline-sm`). Telas principais.
- `center` — título centralizado. Telas de detalhe e fluxos.
- `large` — título grande (`headline-lg`) abaixo da barra; recolhe para `small` ao rolar.

## Regras
- `elevated` quando o conteúdo rola por baixo (`surface-raised` + `shadow-md`). Em repouso, mesma cor do `bg`.
- Navegação: `arrow-left` (voltar) ou `menu` (drawer). Ações como `IconButton` com `label`; o excedente vai para `more-vertical`.
- Respeite a status bar (edge-to-edge): aplique `WindowInsets.statusBars` acima da barra.
