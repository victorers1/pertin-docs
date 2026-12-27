# Button

Botão de texto para ações. **Primary** no máximo uma vez por tela — é a ação para a qual a tela existe.

## Variantes
| Variante | Quando usar |
| --- | --- |
| `primary` | A ação principal (Salvar, Continuar, Pagar). |
| `accent` | Destaque pontual em Lima com texto verde (como no mockup do app do brandbook): uma chamada por tela, nunca no lugar do primary. |
| `secondary` | Ação alternativa ao lado do primary (Cancelar, Voltar). |
| `soft` | Ação de destaque médio que não compete com o primary (Filtrar, Adicionar). |
| `ghost` | Ação terciária / link (Ver todos, Esqueci a senha). |
| `danger` | Ação destrutiva e irreversível — sempre confirme com `Dialog`. |
| `link` | Ação textual sem contorno nem padding, alinhada ao texto (Esqueci minha senha, Ver todas, Agora não). Área de toque de 48dp de altura. |
| `inverse` | Sobre `inverse-surface` (câmera, telas escuras): fundo bege translúcido 16% e texto `on-inverse`. |

## Estados
`default`, `hover` (mouse/trackpad em tablets e ChromeOS), `pressed` (toque — no Android vira ripple com `opacity-pressed`), `focus` (anel `focus-ring` 2dp, offset 2dp, para teclado/D-pad), `loading` (spinner, mantém a largura, bloqueia toques) e `disabled` (`disabled-bg` + `disabled-text`).

## Tamanhos
`sm` 40dp · `md` 48dp (padrão) · `lg` 56dp ([CTA](https://en.wikipedia.org/wiki/Call_to_action_%28marketing%29) fixo no rodapé, com `block`). Toda variante mantém área de toque ≥ 48dp.

## Forma
Arredondado, com canto circular proporcional à altura:

| Tamanho | Altura | Raio |
| --- | --- | --- |
| `sm` | 40dp | `radius-md` 8dp |
| `md` | 48dp | `radius-lg` 11dp |
| `lg` | 56dp | `radius-xl` 15dp |

## Texto
Verbo no infinitivo, sentence case, até 3 palavras: “Adicionar ao carrinho”, não “ADICIONAR” nem “Clique aqui”.

## Props
`variant`, `size`, `leadingIcon`, `trailingIcon`, `loading`, `block`, `disabled`, `state` (força um estado — só para documentação).
