# Compra pelo app com saldo — Android

- **Data:** 27/12/2026
- **Escopo:** E6.1, a parte de E6.2 paga com saldo e o comprovante de E6.3; DS-05, DS-06 e o item do carrinho de DS-07
- **Código:** [pertin-android#2](https://github.com/victorers1/pertin-android/pull/2)
- **Contrato:** [compra-app.md](../../../architecture/architecture-Pertin-2026-11-28/compra-app.md), proposto e ainda sem rotas no backend
- **Protótipo:** `pertin-design/telas/Compra.dc.html`

## Entrega

Com a compra disponível, a entrada autorizada e **A porta está aberta** abrem o pedido. Sem ela, o app continua mostrando o catálogo depois da entrada.

| Etapa | Comportamento |
| --- | --- |
| Leitura | Câmera contínua para [EAN-13](https://pt.wikipedia.org/wiki/EAN-13), EAN-8 e [UPC-A](https://en.wikipedia.org/wiki/Universal_Product_Code), com o código em pé ou deitado. A mesma embalagem parada conta uma vez. |
| Pedido | Quantidade de 1 a 99, remoção pela lixeira, total e cancelamento com confirmação |
| Pagamento | Saldo do app. Quando falta saldo, a recarga volta para a compra. Pix aparece como **Em breve**. |
| Resultado incerto | Só permite consultar o mesmo pedido |
| Conclusão | Saldo após a compra, comprovante e compartilhamento em texto |
| Início | **Retomar compra** ou **Ver pagamento** quando há algo em aberto |

O modo de demonstração (`-Ppertin.auth.demo=true`) tem o fluxo completo. A ligação com a [API](https://pt.wikipedia.org/wiki/Interface_de_programação_de_aplicações) exige `-Ppertin.checkout.api=true` e um backend com as rotas do contrato.

## Validação

- Testes unitários: 23 novos para regras do pedido, leitura dos códigos, recuperação do pagamento e requisições [HTTP](https://pt.wikipedia.org/wiki/Hypertext_Transfer_Protocol) do contrato.
- `CheckoutE2ETest` (3 testes): compra com saldo, produto desconhecido com cancelamento, e recarga por saldo insuficiente. Executado no computador com Robolectric ([API](https://pt.wikipedia.org/wiki/Interface_de_programação_de_aplicações) 35), junto dos testes de entrada e de carteira.
- Telas conferidas em 390 × 844, 360 × 640 no tema escuro com texto a 130% e 840 × 480.

**Não validado:** a câmera em um aparelho real, a execução dos testes instrumentados em emulador e a integração com o backend, que ainda não tem as rotas.

## Fora desta entrega

Pagamento com Pix, texto longo do `ProductCard` (restante de DS-07) e encerramento da visita pelo botão de saída.
