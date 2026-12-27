# Revisões do design system

## 2026-12-27 — Adaptação a janelas e dobráveis

A pedido do Victor, todas as telas do app foram conferidas em celulares, tablets e dobráveis. As regras que faltavam entraram em [Adaptação à janela](DESIGN.md#adaptação-à-janela): trilho lateral com ícones no celular deitado, larguras máximas de 640 dp e 1100 dp e uso dos dois lados da dobradiça. O [BottomSheet](components/BottomSheet/README.md) passa a abrir inteiro e a ficar de um lado só da dobradiça, e o [Dialog](components/Dialog/README.md) vira BottomSheet quando há dobradiça separadora. O design de referência só traz 390 × 844; o trilho, as larguras e o painel com a marca são propostas da implementação e precisam da revisão do designer.

## 2026-12-27 — Movimento no Android

A pedido do usuário, a seção [Movimento](README.md#movimento) passa a detalhar a transição de telas, o que pode ser animado e onde cabe destaque. Durações e curvas do handoff foram mantidas. As telas do app usavam 160ms para tudo, abaixo dos 300–350ms já definidos para transições de tela. [Registro da implementação](../platforms/android/implementation-artifacts/2026-12-27-animacoes.md).

## 2026-12-13 — Margens laterais dos avisos modais

Os avisos apresentados como [BottomSheet](components/BottomSheet/README.md) devem manter 16 dp de margem externa em cada lado, além dos insets horizontais de segurança. O limite é calculado a partir da largura atual da janela, sem alterar a largura máxima existente em telas grandes. O ajuste se aplica à base compartilhada de autenticação, perfil, carteira, scan e showcase.

## 2026-12-13 — Cantos e fechamento dos bottom sheets

Por solicitação do usuário, fica explícito no [contrato de BottomSheet](components/BottomSheet/README.md) que apenas os cantos superiores são arredondados; os inferiores usam raio zero. O fechamento por botão deve aguardar a animação nativa de descida antes de remover a folha ou mudar o destino. A mesma regra vale para autenticação, perfil, carteira, scan e showcase.

## 2026-12-13 — Espaçamento sob as barras do Android

Por solicitação do usuário, o [contrato visual](DESIGN.md#barras-do-sistema-android) passa a exigir insets reais e mais 16 dp de respiro superior para conteúdo e controles. A status bar continua transparente e a fotografia das telas de autenticação pode ocupar o fundo dessa área. O painel de texto em janelas largas também deve respeitar o inset. Esta é uma adaptação Android do handoff; os arquivos do designer são preservados.

## 2026-12-12 — Incorporação do handoff Claude e centralização

O design system oficial é esta pasta. `pertin-design` preserva artefatos de entrada do Claude para comparação; os recursos executáveis das aplicações são atualizados em tarefas de implementação próprias.

### Fontes comparadas

- Documentação oficial anterior: [pertin-docs, revisão 0e06c65](https://github.com/victorers1/pertin-docs/tree/0e06c652fc02653e5c02469d625d4983beaa2423/design-system).
- Handoff Claude: [pertin-design, revisão 15e53af](https://github.com/thiagodz/pertin-design/tree/15e53afc194d7e9337d5bf98b4f453955456295c/design-system), incluindo tokens, guias, declarações de props e bundles de referência.
- Tela solicitada: [Compra.dc.html na mesma revisão](https://github.com/thiagodz/pertin-design/blob/15e53afc194d7e9337d5bf98b4f453955456295c/telas/Compra.dc.html), seus presets `CP_PRESETS` e a [nota de atualização do designer](https://github.com/thiagodz/pertin-design/blob/15e53afc194d7e9337d5bf98b4f453955456295c/CHANGELOG.md).

### Diferenças incorporadas

| Área | Documentação anterior | Handoff e decisão oficial |
| --- | --- | --- |
| Componentes | 39 especificações de componentes e [API](https://pt.wikipedia.org/wiki/Interface_de_programação_de_aplicações) de RadioGroup. | 43 especificações e API de RadioGroup: adicionados [CardBrand](components/CardBrand/README.md), [CategoryItem](components/CategoryItem/README.md), [CalloutCard](components/CalloutCard/README.md) e [PageIndicator](components/PageIndicator/README.md). |
| [OptionCard](components/OptionCard/README.md) | Título em peso 600; seleção com `check-circle`. | Título 500 em repouso e 700 selecionado, borda/fundo e conteúdo semânticos; sem check ou radio visual. |
| [PaymentOption](components/PaymentOption/README.md) | Título em peso 600 nos dois estados. | Título 500 em repouso e 700 selecionado; sem check ou radio visual. A semântica de escolha única permanece obrigatória nos dois componentes. |
| [Tipografia](api/tokens.md) | `option-title` também atendia seleções. | Novos `selection-title` (16/24, 500), `selection-title-active` (16/24, 700) e `card-brand` (10/12, 700). `option-title` permanece 16/24, 600 para CategoryItem, CalloutCard, Accordion e preço do ProductCard. |
| [IconButton](components/IconButton/README.md) | Sem prop de tom destrutivo. | `tone="danger"` para remover/excluir, com nome acessível contextual. |
| [QuantityStepper](components/QuantityStepper/README.md) | Lixeira com uma unidade, sem cor especificada. | Uma unidade: lixeira `danger` que remove o item; várias: menos que reduz a quantidade. |
| [CartItem](components/CartItem/README.md) | Sem regra explícita de truncamento. | Nome em uma linha com reticências. Nome completo preservado na semântica; a mesma regra vale para [ProductCard](components/ProductCard/README.md), conforme o guia do handoff. |
| Cartões salvos | Identificação sem componente próprio de bandeira. | CardBrand mostra Visa/Mastercard/Elo em texto, 56×36, sem logo de terceiros e sem inferir crédito/débito. |
| Catálogo | Contrato visual descrevia categorias em grade e chamada genérica. | Lista vertical com CategoryItem; convite à sugestão com CalloutCard e Button secondary sm. Fotos vêm do catálogo/CMS. |
| Tutorial | Indicador sem componente próprio. | PageIndicator com pontos 8×8, atual 24×8 e anúncio de etapa; não tocável. |
| Compra | Guia genérico do carrinho/pagamento. | [Padrão de compra](patterns/compra.md) reúne composição, estados, remoção e compartilhamento de comprovante observados na tela solicitada. |
| Governança | Guia e contrato visual separados; documentação também presente nas aplicações. | [Guia](README.md), [contrato visual](DESIGN.md), APIs e tokens centralizados aqui. O Figma permanece como registro histórico nos documentos anteriores. |

Cores dos três temas, famílias tipográficas, escalas de espaçamento, raios, elevação, tamanhos, opacidade e breakpoints não mudaram entre os dois arquivos de tokens. A diferença estrutural dos tokens está nos estilos de componente e no uso de `option-title`.

Os [tokens oficiais](tokens.json) correspondem ao handoff de 2026-12-12. As especificações e APIs afetadas foram reconciliadas, e o [guia Android](android.md) inclui Inter 700 e os novos estilos. Os demais componentes e as descrições de assets existentes foram preservados.

### Divergências internas do protótipo

- Em Compra, o título dos cards de pagamento está fixado localmente em peso 600. A regra oficial adota PaymentOption e os tokens de seleção 500/700 definidos pelo design system exportado.
- A tela colore a lixeira por `.pt-danger-ic`, enquanto o componente atualizado expõe `tone="danger"`. Use o contrato do componente, sem reproduzir a correção [CSS](https://pt.wikipedia.org/wiki/Cascading_Style_Sheets) local.
- O protótipo desenha parte das linhas e escolhas diretamente, apesar de existirem CartItem, QuantityStepper e PaymentOption. Implemente com os componentes equivalentes da plataforma.
- O bundle exporta os quatro componentes novos, mas seu comentário de metadados ainda lista o conjunto anterior. As declarações globais de `window.Pertin` também estão incompletas. Esses detalhes do empacotamento não definem o catálogo oficial, disponível no [índice de componentes](components/README.md).
- Os [HTMLs](https://pt.wikipedia.org/wiki/HTML) referenciam o ambiente do artefato, incluindo `support.js` e `ds/pertin/`; dados, temporizadores, [QR](https://pt.wikipedia.org/wiki/Código_QR) e ações simuladas não comprovam integração. Preserve os requisitos funcionais do [PRD](https://en.wikipedia.org/wiki/Product_requirements_document) e dos épicos.

### Organização dos repositórios

Instalação e skills BMAD foram centralizadas em `pertin-docs`; os registros Android foram preservados em [platforms/android](../platforms/android/implementation-artifacts/). Foram removidos os submódulos de documentação de Android e backoffice e 88 documentos duplicados do pacote de design Android. Seu manifesto foi ajustado para listar somente os recursos restantes.

Esta revisão altera documentação e organização. Tokens de execução, [SVGs](https://pt.wikipedia.org/wiki/SVG), fontes, bundles e previews locais do Android foram preservados. Atualizar a documentação oficial não afirma que o app já implementa os quatro novos componentes ou as regras revisadas.
