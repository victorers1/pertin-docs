# MenuItem

Linha de menu do perfil e das configurações: ícone, título, apoio e chevron.

## Anatomia
Altura mínima 64dp, padding vertical 12dp, gap 12dp, `radius-lg` (11dp) no estado pressionado. Ícone 24dp `text-muted`, título 16/24 500, apoio `body-sm` `text-muted`, chevron 20dp `text-muted`.

## Variantes
- `default` — navega para outra tela.
- `danger` — ação destrutiva: título e ícone em `danger`.
- `chevron={false}` — ação que não abre tela (ex.: Sair da conta).

## Estados
Pressionado: fundo `surface-pressed`.
