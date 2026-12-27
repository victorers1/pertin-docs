# Compra pelo app

Contrato visual incorporado de [Compra.dc.html, revisão 15e53af](https://github.com/thiagodz/pertin-design/blob/15e53afc194d7e9337d5bf98b4f453955456295c/telas/Compra.dc.html). Requisitos funcionais e critérios de aceite continuam em [E6](../../epics.md#e6--compra-presencial-pelo-app) e no [PRD](../../prds/prd-Pertin-2026-10-28/prd.md). Dados e tempos do protótipo são exemplos.

## Composição

| Superfície | Componentes e regras oficiais |
| --- | --- |
| Leitura de produtos | Câmera com moldura e instrução; pedido rolável; total e ação principal no rodapé. Use [CartItem](../components/CartItem/README.md) e [QuantityStepper](../components/QuantityStepper/README.md), preservando a área de leitura na adaptação. |
| Carrinho | Miniatura 48dp, nome em uma linha com reticências, preço unitário e quantidade com números tabulares. Com uma unidade, a lixeira em [IconButton danger](../components/IconButton/README.md) remove; com várias, menos reduz uma unidade. Rótulos identificam o produto. |
| Pagamento | [TopAppBar](../components/TopAppBar/README.md) com voltar; resumo do total em card bege; [PaymentOption](../components/PaymentOption/README.md) para saldo/Pix. Títulos em 500 ou 700 conforme seleção, sem radio ou check desenhado; preserve a semântica de escolha única. |
| Saldo insuficiente | Opção de saldo desabilitada com apoio que explica o motivo, aviso contextual e ação de adicionar saldo. Não comunique a restrição apenas por cor. |
| Pix | Valor destacado, área de [QR](https://pt.wikipedia.org/wiki/Código_QR), status textual com [Progress](../components/Progress/README.md), copiar código e escolher outra forma. Expiração e retorno usam as regras funcionais vigentes. |
| Compra concluída | Ícone de confirmação, título, resumo de total/itens/data, acesso ao comprovante e ação de voltar ao início. |
| Comprovante | Total, data, loja e itens legíveis, rolagem e ação [Button](../components/Button/README.md) primary lg com ícone `share` e texto “Compartilhar comprovante”. A ação de produção usa o compartilhamento nativo da plataforma. |
| Confirmações e falhas | [BottomSheet](../components/BottomSheet/README.md) para produto desconhecido, cancelamento, Pix expirado, troca de forma e pagamento não concluído; título, mensagem e ações explícitas. |

## Estados observados no handoff

Os presets são referências para revisar o visual e as transições; não equivalem a novas histórias concluídas.

| Grupo | Presets em `CP_PRESETS` |
| --- | --- |
| Leitura | `scan-vazio`, `scan-itens`, `produto-lido`, `produto-nao-encontrado`, `cancelar` |
| Escolha e processamento | `pagamento`, `saldo-insuficiente`, `pagando-saldo`, `pagamento-falhou` |
| Pix | `pix`, `pix-expirado`, `trocar-forma`, `pagamento-duplicado` |
| Resultado | `concluida-pix`, `concluida-saldo`, `comprovante` |

## Temas, adaptação e acessibilidade

O protótipo usa 390×844 e fundo branco; a implementação segue os [tokens semânticos](../tokens.json), com tema claro e escuro. Preserve a hierarquia de câmera, pedido e ação principal ao redimensionar, considerar insets e dobradiça ou ampliar a fonte. Nomes truncados visualmente continuam completos para tecnologias assistivas. Controles têm área de toque mínima de 48dp, foco visível e rótulos contextuais.

Os estilos locais do [HTML](https://pt.wikipedia.org/wiki/HTML) não substituem os componentes oficiais. As diferenças de peso tipográfico e cor da lixeira estão registradas no [changelog](../CHANGELOG.md#divergências-internas-do-protótipo).
