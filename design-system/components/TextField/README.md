# TextField

Campo de texto com label sempre visível acima (padrão Tailwind/shadcn, mais claro que o label flutuante).

## Anatomia
Label (`label-md`, 13sp 500) → controle 48dp (`border-strong` 1dp, `radius-md` 8dp, padding 14dp, valor em `body-lg` 16sp) → helper/erro (`body-sm`) + contador opcional.

## Estados
| Estado | Visual |
| --- | --- |
| default | borda `border-strong` |
| hover | borda `text-subtle` |
| focus | borda `primary` + halo 3dp `focus-ring-soft` |
| error | borda e helper em `danger`; halo `danger-soft` no foco |
| disabled | fundo `disabled-bg`, borda `border`, texto `disabled-text` |

## Regras
- Label sempre presente — placeholder não substitui label.
- Campo não obrigatório num formulário de obrigatórios: `optional` mostra “Opcional” à direita do label (`text-muted`, 12sp) e anuncia “(opcional)” para leitores de tela.
- Mensagem de erro diz como resolver: “Use pelo menos 8 caracteres”, não “Senha inválida”.
- Valide ao sair do campo (blur), não a cada tecla.
- No Android, defina `inputType`/`KeyboardOptions` corretos (email, number, phone) e `imeAction` para avançar.

## Props
`label`, `placeholder`, `helper`, `error` (bool ou mensagem), `leadingIcon`, `trailingIcon`, `required`, `optional`, `multiline`, `counter`, `disabled`, `state`, e qualquer atributo de `<input>`.
