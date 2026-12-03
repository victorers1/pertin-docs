# PinInput

Exibe a senha numérica de 6 dígitos como quadros com pontos. A senha nunca aparece em texto e não há opção de mostrar.

## Anatomia
6 quadros de largura igual que ocupam a largura do conteúdo, 56dp de altura, gap 10dp, `radius-md` 8dp. Ponto: círculo de 14dp em `text`.

## Estados
| Estado | Borda |
| --- | --- |
| vazio | `border` |
| preenchido | `border-strong` |
| próximo a digitar | `primary` |
| erro | todos em `danger` |

## Regras
- Sempre com `NumericKeypad`: o componente só exibe, a digitação vem do teclado.
- Ao completar os 6 números, autentique sozinho — não use botão Entrar.
- O erro vai acima do teclado, num `Alert`, nunca entre o título e os quadros.
- Depois de um erro, o próximo número digitado recomeça a senha.
- `aria-label` diz quantos números foram digitados (“2 de 6 números digitados”).

## Props
`value`, `length` (6), `error`, `disabled`, `label`.
