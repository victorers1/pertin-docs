# Alert

Mensagem contextual persistente dentro da tela (banner inline).

## Tons
`info` (`primary-soft`), `success`, `warning`, `danger` — fundo `*-soft`, ícone na cor do tom, título em `text`, texto em `text-muted`.

## Regras
- Título curto + uma frase que diz o que fazer.
- `warning`/`danger` anunciam para leitores de tela (`role=alert`); `info`/`success` são `status`.
- Mensagens temporárias de confirmação → `Snackbar`. Decisões bloqueantes → `Dialog`.
