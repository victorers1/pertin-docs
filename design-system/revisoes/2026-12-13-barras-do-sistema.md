# 2026-12-13 — Espaçamento sob as barras do Android

Por solicitação do usuário, o [contrato visual](../DESIGN.md#barras-do-sistema-android) passa a exigir insets reais e mais 16 dp de respiro superior para conteúdo e controles. A status bar continua transparente e a fotografia das telas de autenticação pode ocupar o fundo dessa área. O painel de texto em janelas largas também deve respeitar o inset. Esta é uma adaptação Android do handoff; os arquivos do designer são preservados.
