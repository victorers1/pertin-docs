# EmptyState

Bloco centralizado com ícone em círculo, título, texto e ações. Usado em tela de conclusão, pedido de permissão, permissão negada e busca sem resultado.

## Tamanhos
| | Ícone | Título | Texto |
| --- | --- | --- | --- |
| `lg` (tela inteira) | círculo 88dp, ícone 40dp, 32dp abaixo | Fredoka 24/32 600 | 16/24 `text-muted` |
| `sm` (dentro de uma lista) | círculo 56dp, ícone 32dp | Inter 16/24 600 | 14/20 `text-muted` |

## Tons do círculo
`primary` (`primary-soft` + `on-primary-soft`, padrão), `neutral` (`surface` + `text-muted`, para algo desligado ou vazio), `warning`, `danger`.

## Regras
- Em tela inteira, centralize verticalmente com espaçadores flexíveis e fixe as ações no rodapé, com a margem lateral da tela.
- Ação principal com `Button` primary lg block; a alternativa com `Button` `link` centralizado (“Agora não”).
- O texto diz o que acontece agora e o que fazer, em uma ou duas frases.

## Props
`icon` (nome ou nó), `tone`, `size`, `title`, `children` (texto), `actions`.
