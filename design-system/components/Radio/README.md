# Radio / RadioGroup

Escolha única entre 2 a 5 opções que precisam estar todas visíveis. Mais que isso: use uma lista em `BottomSheet`.

## Regras
- Sempre em grupo (`RadioGroup`) com um label que descreve a pergunta.
- Pré-selecione a opção recomendada quando houver uma.
- Ponto de 20dp; checked = borda 6dp em `primary`. Linha toda tocável, ≥ 48dp.

## Props
`RadioGroup`: `label`, `options` (`{value, label, description?, disabled?}`), `defaultValue`/`value`, `onChange`.
`Radio`: `name`, `value`, `label`, `description`, `checked`/`defaultChecked`, `disabled`, `state`.
