# PageIndicator

Indica o passo atual numa sequência curta, como o tutorial do primeiro acesso.

## Anatomia
Pontos de 8dp em `border-strong` com 8dp entre eles. O passo atual vira uma pílula de 24×8dp em `primary`.

## Regras
- Use em sequências de 2 a 6 passos; mais que isso, mostre "Passo 3 de 8" em texto.
- Não é tocável: a navegação fica nos botões.
- `label` vira o texto lido pelo leitor de tela ("Passo 2 de 4").

## Props
`count`, `index` (começa em 0), `label`.
