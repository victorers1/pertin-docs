# Dialog

Interrompe o fluxo para uma decisão importante ou confirmação de ação destrutiva.

## Anatomia
Scrim (`scrim`) → painel `surface-raised`, `radius-xl` (15dp), `shadow-xl`, padding `space-6`, largura máx. 312dp (compact) → ícone opcional 48dp → título `headline-md` → texto `body-md` `text-muted` → ações à direita (confirmar por último).

## Regras
- Título como pergunta; botões com verbos específicos (“Excluir”, não “Sim”/“OK”).
- Destrutivo: ícone com `tone="danger"` e botão `danger`.
- Fecha com voltar (back gesture) e toque no scrim, exceto em decisões obrigatórias.
- Prefira `BottomSheet` para escolhas com várias opções.
- Com dobradiça separadora, apresente o mesmo conteúdo como `BottomSheet`: centralizado, ele cruzaria a dobra.
