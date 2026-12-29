# Contrato da compra pelo app

**Estado:** proposto em 27/12/2026. O Android já implementa este contrato. As rotas ainda não existem em `pertin-backend` (revisão conferida em 29/12: `3e96dc2`), e a decisão final sobre elas é de quem mantém o backend.

Este documento detalha AD-7, AD-8 e a visita de [Contratos de integração da V1](integracoes-v1.md) para as telas de E6. Cobre a compra paga com o **saldo do app**. O Pix entra depois no mesmo recurso de pagamentos.

## Regras comuns

- Prefixo `/app/api/v1/resident`, com `Authorization: Bearer` de um morador aprovado. Conta e loja vêm da sessão, nunca do corpo.
- Valores em centavos, como inteiros. Instantes em [UTC](https://pt.wikipedia.org/wiki/Tempo_Universal_Coordenado) ([ISO 8601](https://pt.wikipedia.org/wiki/ISO_8601)).
- `Idempotency-Key` obrigatória onde indicada. A mesma chave com o mesmo corpo devolve a mesma resposta. A mesma chave com outro corpo é recusada.
- Erros no formato atual, `{"error": {"code": "..."}}`. O app decide pelo `code`, por isso os códigos abaixo são estáveis.
- Um pedido de outra conta responde 404.

## Operações

| Operação | Corpo | Resposta 200 |
| --- | --- | --- |
| `POST /visits` | sem campos | `{id, storeName, startedAt, expiresAt}` |
| `GET /products/{barcode}` | | `{id, title, unit, priceCents, icon}` |
| `POST /orders` com `Idempotency-Key` | `{visitId, items: [{productId, quantity}]}` | pedido |
| `POST /orders/{id}/payments` com `Idempotency-Key` | `{method: "WALLET", amountCents}` | pedido |
| `GET /orders/{id}` | | pedido |
| `POST /orders/{id}/cancel` | sem campos | pedido |

### Visita

`POST /visits` atende a declaração **A porta está aberta** e também recupera a visita vigente, com a mesma identidade. `POST /resident/entry` deve registrar a visita quando autorizar a entrada. O app chama `POST /visits` depois da entrada autorizada, então uma única operação entrega o identificador nos dois caminhos.

A visita vale 30 minutos a partir do registro no servidor. Depois disso, criar ou pagar um pedido responde 409 `VISIT_EXPIRED`. Consultar um pedido continua permitido.

### Produto

O app envia [EAN-13](https://pt.wikipedia.org/wiki/EAN-13) ou EAN-8. Um código [UPC-A](https://en.wikipedia.org/wiki/Universal_Product_Code) chega como EAN-13, com zero à esquerda. A busca usa `products.barcode` e considera só o que está à venda na loja da conta.

Um código sem produto responde 404 com `PRODUCT_NOT_FOUND`. O código próprio é necessário porque uma rota inexistente já responde 404 `NOT_FOUND`, e o app não pode tratar uma falha de publicação como produto desconhecido.

### Pedido

```json
{
  "id": "…",
  "status": "AWAITING_PAYMENT",
  "items": [
    {"productId": "…", "name": "Água mineral", "unit": "500 ml", "unitPriceCents": 250, "quantity": 2, "icon": "bottle"}
  ],
  "totalCents": 500,
  "code": null,
  "paidAt": null,
  "paymentPending": false
}
```

- `status`: `AWAITING_PAYMENT`, `PAID` ou `CANCELLED`.
- `quantity` vai de 1 a 99.
- O servidor congela nome e preço na criação. `totalCents` é a soma dos itens. O app recusa um pedido em que a soma não confere.
- `code` (formato `PT-48214`) e `paidAt` são obrigatórios em `PAID`.
- `paymentPending` indica um pagamento aceito e ainda sem resultado. Com saldo, o débito é imediato e o campo fica `false`. O Pix vai usá-lo.

Se o total do servidor for diferente do que estava na tela, o app mostra os dois valores e pede uma nova confirmação antes de pagar.

### Pagamento

`amountCents` é o total que o morador confirmou. O servidor recusa um valor diferente do total do pedido.

| Código (409) | Significado | O que o app faz |
| --- | --- | --- |
| `INSUFFICIENT_BALANCE` | Saldo menor que o total. Já existe na carteira. | Mostra quanto falta e oferece a recarga |
| `ORDER_ALREADY_PAID` | O pedido já foi pago, ou não pode mais ser cancelado | Consulta o pedido e mostra o resultado |
| `ORDER_NOT_PAYABLE` | Pedido cancelado ou expirado | Informa a falha e cria outro pedido na nova tentativa |
| `PAYMENT_IN_PROGRESS` | Outra tentativa ainda não terminou | Só permite consultar |
| `VISIT_EXPIRED` | A visita terminou | Pede uma nova entrada e começa um pedido vazio |
| `AMOUNT_MISMATCH` | O valor confirmado não é o total do pedido | Informa a falha, sem cobrança |

Depois de um cancelamento confirmado, nenhuma tentativa pode pagar aquele pedido. O app cancela o pedido antes de liberar a edição dos itens.

## Uma única cobrança

1. O app grava no aparelho a chave do pedido antes de criá-lo e a chave do pagamento antes de pagar.
2. Se a resposta se perde, o app consulta `GET /orders/{id}`. A tela só oferece essa consulta enquanto não houver resultado.
3. Se o servidor responder que o pedido segue sem pagamento, a nova tentativa usa **a mesma chave**. A primeira requisição pode ter atrasado, e as duas precisam resultar em um só débito.
4. Uma recusa definitiva, como saldo insuficiente, encerra aquela chave. A tentativa seguinte usa outra.
5. A consulta funciona depois do fim da visita, de um novo login e do encerramento do app.

O rascunho fica no aparelho por conta e visita. Ele expira após 15 minutos em segundo plano. Um pagamento iniciado não expira com o rascunho.

## Necessidades no backend

- **Uma transação para o pagamento:** débito na carteira (`wallet_entries`, compra), pedido pago, pagamento, saída de estoque e notificação. Se uma parte falhar, nenhuma fica gravada.
- **Pedido ainda não pago:** `orders` hoje só aceita leitura e inclusão, o que protege o histórico. Sugestão: guardar pedidos abertos e tentativas em tabelas próprias e gravar em `orders` somente o pedido pago.
- **Limpeza:** um pedido sem pagamento expira com a visita.
- **Histórico:** incluir `paymentMethod` em `GET /resident/purchases` quando houver mais de uma forma de pagamento.
- **OpenAPI:** publicar as operações. O Android então passa a gerá-las por `openapi/generate.mjs` e remove a propriedade `pertin.checkout.api`.

## Venda com estoque registrado em zero

**Decisão de Victor em 27/12/2026: vender.** Se o estoque registrado for zero ou menor que a quantidade do pedido e o morador estiver com o produto na mão, a compra segue normalmente.

- A leitura do produto, a criação do pedido e o pagamento não são recusados por falta de estoque.
- O pagamento reduz o estoque registrado até zero, sem ficar negativo.
- O backend registra a quantidade vendida além do estoque como divergência, para o administrador conferir a contagem.

## Pix, em outra entrega

O Pix usa `POST /orders/{id}/payments` com `method: "PIX"`, uma tentativa com validade de 10 minutos e `paymentPending`. Os dados do código, a troca de forma de pagamento e a devolução de um pagamento duplicado dependem de RDY-06. O app mostra a opção como **Em breve**.
