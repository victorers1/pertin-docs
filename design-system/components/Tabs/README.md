# Tabs

Alterna entre visões do mesmo conteúdo (filtros de status, períodos) sem sair da tela.

## Anatomia
48dp, label `label-lg` em `text-muted`; ativa em `primary-text` com indicador de 3dp `primary` e cantos superiores arredondados. Linha inferior `border` na barra inteira.

## Regras
- Fixas (largura igual) para 2–4 abas; `scrollable` para mais ou labels longos.
- Contador opcional (`count`) para quantidades.
- Abas filtram conteúdo; para navegar entre seções do app use `NavigationBar`.
- Suporte swipe horizontal entre abas (`HorizontalPager`).
