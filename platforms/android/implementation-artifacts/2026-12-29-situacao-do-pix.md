# Situação do Pix na recarga — Android

- **Data:** 29/12/2026
- **Tarefa:** INT-03 ([andamento](../../../andamento.md))
- **Código:** [pertin-android#7](https://github.com/victorers1/pertin-android/pull/7)
- **Contrato:** `pertin-backend/openapi/v1.json` na revisão `3e96dc2`, idêntico ao de `0fc13c9`

## O que mudou no backend

Entre `0fc13c9` e `3e96dc2` não entrou endpoint novo. Entraram a publicação da API local pelo ngrok (`npm run online`), a compatibilidade com MariaDB e guias de hospedagem.

## Entrega

- Enquanto o código Pix está na tela, o app consulta `GET resident/wallet/pix/{id}` a cada 5 s. Isso substitui a leitura da carteira inteira descrita na [integração de 15/12](2026-12-15-integracao-backend.md).
- O servidor decide se a cobrança foi paga ou expirou. O relógio do aparelho deixou de contar o prazo.
- Uma falha na consulta mantém a espera. Depois do pagamento confirmado, uma falha ao carregar o extrato não esconde o sucesso.
- O README do app explica como usar a API publicada pelo ngrok.

## Endpoints do morador que o app não usa

| Endpoint | Motivo |
| --- | --- |
| `POST me/credential` | O design troca a senha por link de e-mail. |
| `GET resident/purchases/{code}` | A lista já traz os itens de cada compra. |

## Validação

- Testes unitários da variante `devDebug`, com seis novos para a espera do Pix.
- `ApiWalletTest` contra o backend `3e96dc2` com MySQL local: cobrança pendente, paga e inexistente. A resposta `EXPIRED` foi conferida só na API.

**Não validado:** testes instrumentados (só compilados), a tela em emulador ou aparelho e a conexão real pelo ngrok.

## Necessidades para o backend

As rotas do [contrato da compra](../../../architecture/architecture-Pertin-2026-11-28/compra-app.md) e as [necessidades de 27/12](2026-12-27-telas-restantes.md#necessidades-para-o-backend) continuam sem atendimento.
