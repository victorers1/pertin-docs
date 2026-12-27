# Telas que faltavam no app do morador — Android

- **Data:** 27/12/2026
- **Tarefa:** INT-02 ([andamento](../../../andamento.md))
- **Código:** [pertin-android#3](https://github.com/victorers1/pertin-android/pull/3)
- **Contrato:** `pertin-backend/openapi/v1.json` na revisão `0fc13c9`, fixada pelo gerador `openapi/generate.mjs`
- **Design:** protótipos em `pertin-design/telas/`

## Levantamento

| Telas do design | Situação |
| --- | --- |
| Nova senha por link: criar, confirmar, sucesso e link vencido | Criadas nesta entrega |
| Convite do morador cadastrado pela equipe | Criado nesta entrega. Não tem desenho próprio: reusa as telas de nova senha, com o aceite dos termos. |
| Histórico de compras com filtros, meses, vazio e erro | Ajustado ao design nesta entrega |
| Notificações por período, marcar todas como lidas e detalhe | Ajustadas ao design nesta entrega |
| Permissão de notificações e tutorial de quatro passos | Criados nesta entrega, uma vez por aparelho |
| Sem conexão, erro inesperado, sessão expirada e atualização obrigatória | Criados nesta entrega |
| Compra pelo app | Entregue à parte: [compra com saldo](2026-12-27-compra-com-saldo.md) |
| Aviso de atualização disponível | **Falta.** Nenhuma rota informa a versão mais recente do app. |
| Manutenção | **Não criada.** RDY-09 decidiu não ter mensagem de manutenção por ora. |

Login, Perfil, Carteira, Catálogo, [FAQ](https://pt.wikipedia.org/wiki/FAQ) e leitura do [QR](https://pt.wikipedia.org/wiki/Código_QR) já existiam. Foi conferida a presença das telas, sem comparação visual detalhada com o design.

## Integração

| Fluxo | Endpoints |
| --- | --- |
| Nova senha e convite | `auth/password-reset/confirm`, `auth/invitation/accept` |
| Notificações | `resident/notifications`, `resident/notifications/{id}/read` |
| Histórico | `resident/purchases` |
| Atualização obrigatória | Qualquer resposta 426 |

Os links usam `https://<host>/redefinir-senha` e `https://<host>/criar-senha`. O host vem da propriedade Gradle `pertin.link.host` e precisa ser o mesmo de `PASSWORD_RESET_URL` e `RESIDENT_INVITE_URL`.

## Validação

- Testes unitários novos para o link, os motivos de erro da [API](https://pt.wikipedia.org/wiki/Interface_de_programação_de_aplicações), os períodos das notificações, a navegação delas e o fluxo de nova senha e primeiro acesso.
- Contra o backend local com MySQL 8.0 e o seed de desenvolvimento: [PIN](https://pt.wikipedia.org/wiki/Número_de_identificação_pessoal) fraco recusado, senha trocada, link reutilizado recusado, login com o novo PIN, convite aceito, notificações lidas e histórico carregado. `ApiLoginTest` passou.
- Telas novas conferidas em imagens geradas no computador, em um tamanho de tela.

**Não validado:** testes instrumentados, abertura do link e pedido de permissão em emulador ou aparelho; fonte ampliada, tema escuro e telas largas nas telas novas.

## Necessidades para o backend

| Necessidade | Efeito hoje |
| --- | --- |
| Marcar todas as notificações como lidas em uma chamada | O app chama a rota de leitura uma vez por notificação. |
| Código da compra na notificação | O app só abre os detalhes da compra quando o texto traz o código `PT-…`. As notificações do seed não trazem. |
| Envio de push | O app pede a permissão, mas nenhum aviso chega com ele fechado. |
| Versão mínima e versão mais recente do app | O código `CLIENT_UPGRADE_REQUIRED` existe, mas nenhuma rota o devolve. O aviso de atualização disponível depende da versão mais recente. |
| Recusar a nova senha igual à anterior | O design prevê o aviso, mas a [API](https://pt.wikipedia.org/wiki/Interface_de_programação_de_aplicações) aceita a mesma senha. |
| Domínio dos links com `/.well-known/assetlinks.json` | Sem ele, o Android não abre o link direto no app. |
