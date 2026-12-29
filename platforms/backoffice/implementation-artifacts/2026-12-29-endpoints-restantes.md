# BO-07 — Endpoints do backend que ainda não tinham tela

Data: 2026-12-29. Escopo: repositório `pertin-backoffice`. Não conclui histórias integradas e não altera `pertin-backend` nem `pertin-design`.

## Levantamento

A pertin-backend foi lida em [`3e96dc2`](https://github.com/EricksonMoura45/pertin-backend/tree/3e96dc2e15edda290efd9f1b3aa731598e7ad9cf). O contrato `openapi/v1.json` é o mesmo de 23/12: o que entrou depois foi a publicação da [API](https://pt.wikipedia.org/wiki/Interface_de_programação_de_aplicações) pelo ngrok, os logs no Grafana e a compatibilidade com MariaDB. Esta entrega cobre o ngrok e parte do que o contrato já oferecia sem uso no backoffice.

## Entrega

[PR 5 do backoffice](https://github.com/victorers1/pertin-backoffice/pull/5):

- **Catálogo global:** "Novo produto" busca o que outra unidade já vende e aproveita o cadastro. O código de barras é único na rede, e o cadastro repetido era recusado.
- **Movimentação de estoque:** reposição, ajuste de contagem ou perda, com detalhe opcional.
- **Motivos opcionais:** ao descartar uma sugestão e ao excluir um morador. O morador não recebe nenhum dos dois.
- **Logs operacionais:** no Início da Equipe Pertin e dos desenvolvedores.
- **Auditoria:** filtro por quem fez.
- **ngrok:** cabeçalho e `Host` exigidos pelo túnel.

Os campos novos usam os componentes existentes e **esperam revisão do designer**.

## Validação

- Typecheck, build, 19 testes da API simulada e 5 fluxos Playwright passaram.
- Telas e fluxos novos exercitados no navegador contra a pertin-backend local com MySQL 8.4. O aviso de código repetido mudou de lugar depois, e essa versão foi testada só com a API simulada.
- O ngrok foi testado com um servidor de eco, sem túnel real.

## Pendências

- **Foto do produto:** o backend ainda não recebe o arquivo.
- **E7.3, E8.3 e E9.1:** seguem sem rota no backend.
- **Categorias e perfil próprio:** têm rota de edição, mas não têm tela.
- As pendências do [registro BO-06](2026-12-27-telas-sem-desenho.md#pendências) sobre compras, relatos, avisos e auditoria continuam.
