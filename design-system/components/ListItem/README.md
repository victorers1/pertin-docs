# ListItem

Linha de lista: o bloco mais usado em apps Android (feeds, configurações, contatos).

## Anatomia
Leading (ícone em círculo 40dp, avatar ou imagem) → texto (headline `body-lg`, supporting `body-md` `text-muted`, uma linha cada com reticências) → trailing (meta em `body-sm`, ícone, switch, checkbox).

## Alturas
1 linha 56dp · 2 linhas 72dp. Padding horizontal `space-4`, gap `space-4`.

## Estados
Interativo: hover `surface-hover`, pressed `surface-pressed` (ripple), foco `focus-ring`, desabilitado `disabled-text`.

## Regras
- Linha com `Switch`/`Checkbox` no trailing: não use `interactive` (evita controle dentro de botão); o toque vai para o controle.
- Divisores (`divider`) só quando o conteúdo é denso; senão, o espaçamento basta.
