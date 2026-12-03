# Progress

Indica carregamento ou progresso de uma tarefa.

## Tipos
- Linear (4dp, `track` + `primary`) — topo de telas/cards, uploads, metas.
- Circular (40dp / 24dp) — carregamento de conteúdo ou dentro de botões.
- Determinado (`value` 0–100) quando o progresso é conhecido; indeterminado (sem `value`) quando não.

## Regras
- Para conteúdo de tela, prefira skeletons (blocos `surface-hover` com `radius-md`) a spinners.
- Sempre um `label` acessível (“Enviando comprovante”).
