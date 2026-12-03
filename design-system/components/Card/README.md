# Card

Contêiner para um conteúdo único e independente (um resumo, um item, uma chamada para ação).

## Variantes
- `outlined` (padrão) — `surface-raised` + borda `border`. O mais limpo; use na maioria dos casos.
- `elevated` — `shadow-sm`: destaca do fundo em listas longas.
- `filled` — `surface`: agrupamentos discretos.

## Anatomia
Mídia opcional → corpo com padding `space-4`: overline (`label-sm` caixa alta), título (`headline-sm`), subtítulo (`body-md` `text-muted`), conteúdo → ações alinhadas à direita.

## Regras
- `radius-lg` (11dp). Gap entre cards `space-3`–`space-4`.
- Card interativo (`interactive`/`onClick`) é o próprio botão: não coloque outros botões dentro dele.
