# Componentes oficiais

As especificações abaixo integram o design system oficial. A [comparação do handoff](../CHANGELOG.md) identifica as mudanças de 2026-12-12. Valores de referência vêm dos [tokens](../tokens.json).

| Componente | Uso | [API](https://pt.wikipedia.org/wiki/Interface_de_programação_de_aplicações) |
| --- | --- | --- |
| [Accordion](Accordion/README.md) | Pergunta frequente que abre a resposta ao tocar. | [Props](../api/components/Accordion.md) |
| [Alert](Alert/README.md) | Mensagem contextual persistente dentro da tela (banner inline). | [Props](../api/components/Alert.md) |
| [AmountDisplay](AmountDisplay/README.md) | Valor grande digitado no teclado numérico, na recarga de saldo. | [Props](../api/components/AmountDisplay.md) |
| [Avatar](Avatar/README.md) | Representa uma pessoa ou parceiro: foto, iniciais (até 2) ou ícone de usuário como fallback. | [Props](../api/components/Avatar.md) |
| [Badge](Badge/README.md) | Rótulo de status de uma ou duas palavras ao lado de um item. O tom sempre tem significado — nunca é decorativo. | [Props](../api/components/Badge.md) |
| [BalanceCard](BalanceCard/README.md) | Saldo da carteira com a ação de recarga. | [Props](../api/components/BalanceCard.md) |
| [BottomSheet](BottomSheet/README.md) | Painel que sobe da borda inferior para confirmar uma ação, avisar um erro ou oferecer uma escolha curta. | [Props](../api/components/BottomSheet.md) |
| [Button](Button/README.md) | Botão de texto para ações. **Primary** no máximo uma vez por tela — é a ação para a qual a tela existe. | [Props](../api/components/Button.md) |
| [CalloutCard](CalloutCard/README.md) | Card de chamada para uma ação opcional, como "Sugerir um produto" no fim do catálogo. | [Props](../api/components/CalloutCard.md) |
| [Card](Card/README.md) | Contêiner para um conteúdo único e independente (um resumo, um item, uma chamada para ação). | [Props](../api/components/Card.md) |
| [CardBrand](CardBrand/README.md) | Bandeira do cartão em texto (Visa, Mastercard, Elo), usada nos cartões salvos e nas formas de pagamento. | [Props](../api/components/CardBrand.md) |
| [CartItem](CartItem/README.md) | Linha do pedido na tela de leitura dos produtos: miniatura, nome, preço unitário e quantidade. | [Props](../api/components/CartItem.md) |
| [CategoryItem](CategoryItem/README.md) | Linha de categoria do catálogo: miniatura, nome, quantidade de produtos e chevron. Abre a lista de produtos da categoria. | [Props](../api/components/CategoryItem.md) |
| [Checkbox](Checkbox/README.md) | Seleção múltipla e independente, ou um único sim/não que só vale após confirmar (ex.: aceitar termos). | [Props](../api/components/Checkbox.md) |
| [Chip](Chip/README.md) | Elemento compacto (32dp, `radius-sm` 6dp, texto 14/20 médio) para filtrar, sugerir ações ou representar valores inseridos. | [Props](../api/components/Chip.md) |
| [Dialog](Dialog/README.md) | Interrompe o fluxo para uma decisão importante ou confirmação de ação destrutiva. | [Props](../api/components/Dialog.md) |
| [EmptyState](EmptyState/README.md) | Bloco centralizado com ícone em círculo, título, texto e ações. Usado em tela de conclusão, pedido de permissão, permissão negada e busca sem resultado. | [Props](../api/components/EmptyState.md) |
| [Fab](Fab/README.md) | Floating action button: a ação mais importante da tela, flutuando no canto inferior direito, 16dp das bordas e acima da navigation bar. | [Props](../api/components/Fab.md) |
| [HeroSheet](HeroSheet/README.md) | Layout de topo com foto e uma folha de conteúdo sobreposta. Usado nas boas-vindas e na etapa do código. | [Props](../api/components/HeroSheet.md) |
| [Icon](Icon/README.md) | Ícones arredondados em duas versões — **contorno** (`outline`) e **preenchido** (`filled`) — numa grade de 24×24dp com traço de 2dp, pontas e junções arredondadas e cantos com raio mínimo de 1dp (nada pontudo). | [Props](../api/components/Icon.md) |
| [IconButton](IconButton/README.md) | Ação compacta representada só por um ícone, com área de toque de 48dp e forma circular (`radius-full`). | [Props](../api/components/IconButton.md) |
| [ListItem](ListItem/README.md) | Linha de lista: o bloco mais usado em apps Android (feeds, configurações, contatos). | [Props](../api/components/ListItem.md) |
| [MenuItem](MenuItem/README.md) | Linha de menu do perfil e das configurações: ícone, título, apoio e chevron. | [Props](../api/components/MenuItem.md) |
| [NavigationBar](NavigationBar/README.md) | Navegação inferior entre 3 a 5 destinos de mesmo nível. | [Props](../api/components/NavigationBar.md) |
| [NotificationItem](NotificationItem/README.md) | Notificação na lista: ícone, título, hora e prévia. | [Props](../api/components/NotificationItem.md) |
| [NumericKeypad](NumericKeypad/README.md) | Teclado numérico do próprio app, usado para digitar a senha. Garante que só números entrem, sem depender do teclado do sistema. | [Props](../api/components/NumericKeypad.md) |
| [OptionCard](OptionCard/README.md) | Cartão tocável para escolher uma opção numa lista de escolha única, como o condomínio no cadastro. | [Props](../api/components/OptionCard.md) |
| [PageIndicator](PageIndicator/README.md) | Indica o passo atual numa sequência curta, como o tutorial do primeiro acesso. | [Props](../api/components/PageIndicator.md) |
| [PaymentOption](PaymentOption/README.md) | Forma de pagamento selecionável: saldo, Pix ou cartão. | [Props](../api/components/PaymentOption.md) |
| [PinInput](PinInput/README.md) | Exibe a senha numérica de 6 dígitos como quadros com pontos. A senha nunca aparece em texto e não há opção de mostrar. | [Props](../api/components/PinInput.md) |
| [ProductCard](ProductCard/README.md) | Produto do catálogo: foto ou ícone, nome, unidade, preço e estoque. | [Props](../api/components/ProductCard.md) |
| [ProfileCard](ProfileCard/README.md) | Cartão do topo do perfil: iniciais, nome, e-mail, unidade e situação do cadastro. | [Props](../api/components/ProfileCard.md) |
| [Progress](Progress/README.md) | Indica carregamento ou progresso de uma tarefa. | [Props](../api/components/Progress.md) |
| [QuantityStepper](QuantityStepper/README.md) | Ajusta a quantidade de um item do pedido com diminuir, número e aumentar. | [Props](../api/components/QuantityStepper.md) |
| [Radio](Radio/README.md) | Escolha única entre 2 a 5 opções que precisam estar todas visíveis. Mais que isso: use uma lista em `BottomSheet`. | [Props](../api/components/Radio.md) |
| [ScanFrame](ScanFrame/README.md) | Moldura do leitor de [QR](https://pt.wikipedia.org/wiki/Código_QR) Code da porta da quitanda, para usar sobre a câmera em `inverse-surface`. | [Props](../api/components/ScanFrame.md) |
| [SectionHeader](SectionHeader/README.md) | Título de seção numa tela de conteúdo, com uma ação textual opcional à direita. | [Props](../api/components/SectionHeader.md) |
| [Snackbar](Snackbar/README.md) | Confirmação breve de uma ação, na parte inferior da tela, acima da navigation bar e do FAB. | [Props](../api/components/Snackbar.md) |
| [Switch](Switch/README.md) | Liga/desliga uma configuração com efeito **imediato** (sem botão de salvar). | [Props](../api/components/Switch.md) |
| [Tabs](Tabs/README.md) | Alterna entre visões do mesmo conteúdo (filtros de status, períodos) sem sair da tela. | [Props](../api/components/Tabs.md) |
| [TextField](TextField/README.md) | Campo de texto com label sempre visível acima (padrão Tailwind/shadcn, mais claro que o label flutuante). | [Props](../api/components/TextField.md) |
| [TopAppBar](TopAppBar/README.md) | Barra superior com título, navegação e até 3 ações. | [Props](../api/components/TopAppBar.md) |
| [TransactionRow](TransactionRow/README.md) | Linha de compra (Home, Histórico) ou de movimentação (Extrato da carteira). | [Props](../api/components/TransactionRow.md) |

Radio também oferece [RadioGroup](../api/components/RadioGroup.md) para agrupar escolhas.

Os bundles e previews dos artefatos são material de referência; implementações de produção ficam nos repositórios das aplicações.
