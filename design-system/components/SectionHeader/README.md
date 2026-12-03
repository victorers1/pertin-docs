# SectionHeader

Título de seção numa tela de conteúdo, com uma ação textual opcional à direita.

## Anatomia
Título em Fredoka 18/26 600 `text`. Ação em `Button` `link` (14sp 600 `primary-text`), alinhada ao centro do título.

## Regras
- A ação leva à lista completa da seção (“Ver todas”), nunca a outra coisa.
- Gap de 8dp até o conteúdo da seção; 24dp entre seções.
- Use `id` e `aria-labelledby` na `<section>` para nomeá-la.

## Props
`title`, `actionLabel`, `onAction`, `as` (`h2`), `id`.
