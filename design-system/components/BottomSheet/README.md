# BottomSheet

Painel que sobe da borda inferior para confirmar uma ação, avisar um erro ou oferecer uma escolha curta.

## Anatomia
Scrim → painel `bg` com cantos superiores `radius-2xl` (18dp) e `shadow-xl` → alça 32×4dp `border-strong`, 12dp do topo e 24dp antes do conteúdo → ícone opcional em círculo de 64dp (glifo 32dp; `primary-soft`, `warning-soft`, `danger-soft` ou `surface`), 16dp antes do título → título `headline-md` centralizado → texto `body-md` `text-muted` centralizado → ações empilhadas em largura total, 24dp abaixo do texto e 12dp entre si. Margens laterais de 16dp e inferior de 24dp.

## Regras
- Ação principal: `Button` `primary` (ou `danger` quando destrói algo), `lg`, largura total.
- Ação secundária: `Button` `secondary`, `lg`, largura total. Não use `ghost` aqui.
- Arraste para baixo fecha; respeite `WindowInsets.navigationBars` no rodapé.
- Altura máx. 90% da tela; o conteúdo rola dentro do sheet.
