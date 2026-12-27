# Integração das telas do morador com o backend — Android

- **Data:** 15/12/2026
- **Tarefa:** INT-01 ([andamento](../../../andamento.md))
- **Código:** [pertin-android `fa36c14`](https://github.com/victorers1/pertin-android/tree/fa36c14), com as correções desta data ainda não versionadas
- **Contrato:** `pertin-backend/openapi/v1.json` na revisão `a32684dbc241940e8403c4141d23ee9d0cbd96bb`, fixada pelo gerador `openapi/generate.mjs`

## Entrega

O build `debug` usa a [API](https://pt.wikipedia.org/wiki/Interface_de_programação_de_aplicações) local (`http://10.0.2.2:3000`) por padrão. O modo de demonstração continua disponível com `-Ppertin.auth.demo=true`. O cliente Kotlin é gerado a partir do OpenAPI. O adaptador `ApiAppBackend` implementa as portas de cada feature com uma única sessão, que renova o token uma vez quando várias requisições expiram juntas.

| Fluxo | Endpoints |
| --- | --- |
| Login, logout, estados da conta e recuperação de senha por link | `auth/login`, `auth/refresh`, `auth/logout`, `auth/email-availability`, `auth/password-reset/request` |
| Cadastro com lojas por localização, termos e privacidade | `public/condominiums`, `auth/register`, `public/legal-documents` |
| Perfil: ler, editar, solicitar e cancelar exclusão | `GET/PATCH me`, `POST/DELETE me/deletion` |
| [FAQ](https://pt.wikipedia.org/wiki/FAQ), catálogo e sugestão | `public/faq`, `resident/catalog`, `resident/catalog/suggestions` |
| Compras recentes e relato | `resident/purchases`, `resident/reports`, `resident/reports/purchases/{code}` |
| Notificações | `resident/notifications`, `resident/notifications/{id}/read` |
| Entrada por [QR](https://pt.wikipedia.org/wiki/Código_QR) | `resident/entry` |
| Carteira: saldo, cartões, recarga por cartão com `Idempotency-Key` e Pix | `resident/wallet`, `resident/wallet/cards`, `resident/wallet/recharges`, `resident/wallet/pix`; `simulate-payment` somente com a API local |

### Correções de 15/12

- **POST e DELETE sem corpo.** No Android, a conexão envia `application/x-www-form-urlencoded` quando não há corpo, e a API responde 415. O problema quebrava marcar notificação como lida, simular Pix, remover cartão e cancelar a exclusão da conta, sempre com o erro genérico "resposta inválida". Agora o app envia `{}` como [JSON](https://pt.wikipedia.org/wiki/JSON) (`core/data/api/ApiHttp.kt`).
- **Confirmação do Pix sem simulação.** Enquanto o código Pix está na tela, o app consulta a carteira a cada 5 s. Uma movimentação nova com o valor cobrado confirma a recarga (`pixCredit` em `feature/wallet/domain/WalletRepository.kt`). Sem isso, fora do ambiente local, a tela só expirava.

## Validação

- `RemoteScreensTest` (2 testes, 0 pulados) no emulador Pixel 9 Pro XL ([API](https://pt.wikipedia.org/wiki/Interface_de_programação_de_aplicações) 37), contra uma API descartável na porta 3011 com um MySQL próprio e o seed de desenvolvimento:
  - `residentJourney`: todos os fluxos da tabela, inclusive a repetição da recarga com a mesma chave, que credita uma única vez, e a exclusão seguida do cancelamento.
  - `pixPaidElsewhereCompletesRecharge`: Pix gerado pelo `WalletViewModel` e pago por outra chamada; a tela passa sozinha ao sucesso e o saldo sobe uma vez.
- O teste agora pode ser repetido no mesmo banco: [CPF](https://pt.wikipedia.org/wiki/Cadastro_de_Pessoas_Físicas) e e-mail aleatórios no cadastro, compras já relatadas, notificações já lidas e porta já aberta são tolerados.
- `WalletDomainTest` (3 testes) passou. `ApiLoginTest` foi pulado, porque depende de `PERTIN_TEST_LOCAL_API`.
- O banco de trabalho (porta 3000) não foi alterado.

## Fora desta entrega

Estes itens não são aceite das histórias. Faltam provedor de pagamento real, push, controladora da porta e as definições RDY indicadas no andamento.

| Endpoint ou necessidade | Situação |
| --- | --- |
| `POST me/credential` (trocar [PIN](https://pt.wikipedia.org/wiki/Número_de_identificação_pessoal) logado) | Não usado: o design troca a senha por link de e-mail. |
| `POST auth/password-reset/confirm` | Pertence à página web do link, que ainda não existe (RDY-08). |
| `GET resident/purchases/{code}` | Não usado: a lista já traz os itens de cada compra. |
| Status do Pix ou aviso por push | **Necessidade para o backend.** A confirmação depende de consultar a carteira; um `GET resident/wallet/pix/{id}` ou um push reduziria as consultas. |
| Biometria | Continua só no modo de demonstração (RDY-07). |
