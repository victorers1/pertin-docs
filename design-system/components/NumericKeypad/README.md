# NumericKeypad

Teclado numérico do próprio app, usado para digitar a senha. Garante que só números entrem, sem depender do teclado do sistema.

## Anatomia
Grade 3×4 em `surface`, presa ao rodapé, padding 12/16/16dp, gap 8dp. Teclas de 52dp em `surface-raised`, `radius-md` 8dp, número em 24sp 500 com algarismos tabulares. A última linha tem um espaço vazio, o 0 e Apagar (ícone, sem fundo).

## Regras
- Ocupa a largura da tela; o conteúdo acima mantém a margem lateral.
- Bloqueie com `disabled` enquanto autentica.
- Apagar tem `aria-label` “Apagar”; o espaço vazio não recebe foco.
- No Android, ofereça vibração curta ao toque (`HapticFeedbackType.TextHandleMove`).

## Props
`onKey(digit)`, `onDelete()`, `disabled`, `label`.
