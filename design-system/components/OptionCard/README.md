# OptionCard

Cartão tocável para escolher uma opção numa lista de escolha única, como o condomínio no cadastro.

## Anatomia
Altura mínima de 64dp, padding 12/16dp, borda 1dp `border`, `radius-lg` 11dp. Título em 16sp 500 e descrição em 14sp `text-muted`. Ícone opcional à esquerda.

## Estados
- **Padrão:** sem fundo.
- **Hover/pressed:** `surface-hover` e `surface-pressed`.
- **Selecionado:** borda `primary`, fundo `primary-soft`, texto e ícone `on-primary-soft` e título em 700. Sem radio, check ou outro ícone: a seleção é só a cor e o peso da fonte em relação às demais opções.

## Regras
- Lista vertical com gap de 8dp; selecionar um desmarca o anterior.
- O botão Continuar só habilita depois de uma escolha.
- Use quando cada opção precisa de duas linhas de texto. Para escolhas curtas, use `RadioGroup` ou `Chip`.

## Props
`title`, `description`, `selected`, `icon`, `onClick` e atributos de `<button>`.

## Acessibilidade
- Exponha o estado selecionado, o nome e o grupo de escolha às tecnologias assistivas (web: `role="radio"`/`aria-checked` em grupo; Compose: `selectable` com `Role.RadioButton`). A semântica não exige desenhar radio ou check. Preserve foco e navegação por teclado.
