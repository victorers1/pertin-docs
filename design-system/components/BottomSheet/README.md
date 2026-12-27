# BottomSheet

Painel que sobe da borda inferior para confirmar uma ação, avisar um erro ou oferecer uma escolha curta.

## Anatomia
Scrim → painel `bg` com cantos superiores `radius-2xl` (18dp) e `shadow-xl` → alça 32×4dp `border-strong`, 12dp do topo e 24dp antes do conteúdo → ícone opcional em círculo de 64dp (glifo 32dp; `primary-soft`, `warning-soft`, `danger-soft` ou `surface`), 16dp antes do título → título `headline-md` centralizado → texto `body-md` `text-muted` centralizado → ações empilhadas em largura total, 24dp abaixo do texto e 12dp entre si. Margens laterais de 16dp e inferior de 24dp.

## Regras
- Ação principal: `Button` `primary` (ou `danger` quando destrói algo), `lg`, largura total.
- Ação secundária: `Button` `secondary`, `lg`, largura total. Não use `ghost` aqui.
- Arraste para baixo fecha; respeite `WindowInsets.navigationBars` no rodapé.
- Altura máx. 90% da tela; o conteúdo rola dentro do sheet.
- Arredonde somente os cantos superiores com `radius-2xl` (18dp). Os dois cantos inferiores têm raio zero, mantendo a aparência de folha que sai da borda da tela.
- Ao dispensar por botão, anime o painel para baixo até sair da tela e só então remova-o da composição ou execute a ação de fechamento. Evite repetir a ação durante a animação. Arraste, toque fora e botão Voltar preservam o fechamento nativo do Android.
- Preserve pelo menos 16dp de margem externa em cada lateral da janela, além dos recortes ou insets horizontais do sistema. Limite a largura do painel à área disponível menos essas margens, mantendo os limites atuais de largura em janelas grandes. Essa margem externa é independente do padding do conteúdo.
- Abra o painel inteiro de uma vez, sem parar na metade, para que as ações nunca fiquem escondidas abaixo da borda.
- Com dobradiça separadora, o painel fica só do lado do conteúdo: à direita dela no modo livro e abaixo dela no modo mesa. O scrim cobre a janela toda.
