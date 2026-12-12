# CalloutCard

Card de chamada para uma ação opcional, como "Sugerir um produto" no fim do catálogo.

## Anatomia
Padding 16dp, gap 12dp, `radius-lg` (11dp), fundo `bege`. Ícone 20dp em círculo de 40dp `primary-soft` / `on-primary-soft`. Título 16/24 600, texto 14/20 `text-muted`, ação 12dp abaixo do texto, alinhada à esquerda.

## Regras
- A ação é um `Button` `secondary` `sm`.
- Use para convites, não para erros ou avisos: para isso use `Alert`.

## Props
`icon`, `title`, `description`, `action`.
