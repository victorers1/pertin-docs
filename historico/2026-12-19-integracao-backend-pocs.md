# BO-04 · Integração das três PoCs com a pertin-backend

Data: 2026-12-19. Escopo: PoCs web em `backoffice/pocs` (TanStack Start, Next.js e React Router), contra a pertin-backend na revisão [`db42c6c`](https://github.com/EricksonMoura45/pertin-backend/tree/db42c6c49d090dc135dc057fbd459f35a75fadc6). Continua a [BO-03](2026-12-19-telas-backoffice-tres-frameworks.md). Não altera `pertin-backend` nem `pertin-design`. Nada foi versionado (commit).

## O que foi feito

As telas da BO-03 passaram a funcionar também com o backend real, nos três frameworks. A API simulada continua sendo o padrão; `PERTIN_API=backend` troca a origem dos dados. Como executar e quais contas usar: `pocs/README.md`, seção "Backend real", no repositório do backoffice.

- **Uma camada só, compartilhada.** Cada endpoint do RTK Query chama uma origem de dados (`DataSource`): a API simulada ou o adaptador do backend (`packages/ui/src/backend-source.ts`). O adaptador converte as respostas para os tipos das telas. As telas não sabem qual origem está ativa.
- **Sessão web conforme a ADR 0004 do backend.** O token de acesso fica só na memória da aba. O refresh token fica no cookie HttpOnly que o backend grava para `/app/api/v1/auth`. Cada app encaminha `/app/api` para o backend, então o navegador vê tudo na mesma origem. Com o token vencido, o adaptador renova uma vez e repete a chamada; renovações simultâneas viram uma só, porque o refresh token é rotacionado. Todas as chamadas enviam `X-Client-Type: web-backoffice` e `X-Client-Version`.
- **Primeiro acesso.** Contas criadas em Usuários recebem uma senha temporária. O login mostra "Crie sua senha" e troca a senha por `POST /me/credential` antes de entrar.
- **Complemento simulado.** O que ainda não tem endpoint é simulado no navegador (`packages/ui/src/backend-mocks.ts`), para as telas ficarem completas como no produto final. Veja [Complemento simulado](#complemento-simulado).
- **Next.js.** O `proxy.ts` não vê o cookie do refresh token, que é restrito a `/app/api/v1/auth`. No modo backend, ele deixa a checagem da sessão para o shell no cliente.

## Endpoints usados

| Tela | Endpoints |
| --- | --- |
| Logins | `POST /auth/login`, `/auth/refresh`, `/auth/logout`, `/auth/password-reset/request`; `GET /me`; `POST /me/credential` |
| Menu e Início | `GET /backoffice/stores/{id}/residents?approval=PENDING`, `/suggestions?status=NEW`, `/orders`, `/products` |
| Unidades | `GET /backoffice/admin/condominiums`, `/admin/stores`; `POST /admin/condominiums`, `/admin/condominiums/{id}/stores`; `PATCH /admin/condominiums/{id}`, `/admin/stores/{id}`; `GET` e `POST /backoffice/stores/{id}/doors`, `POST .../doors/{id}/revoke` |
| Moradores | `GET /backoffice/stores/{id}/residents`; `POST .../residents/{userId}/approve` e `/reject` |
| Estoque | `GET /backoffice/stores/{id}/products`; `PUT .../products/{productId}`; `POST .../products/{productId}/stock`; `GET /backoffice/admin/categories`; `POST` e `PATCH /backoffice/admin/products` |
| Sugestões | `GET /backoffice/stores/{id}/suggestions`; `PATCH .../suggestions/{id}` |
| Usuários | `GET` e `POST /backoffice/admin/staff`; `PUT .../staff/{userId}/grants`; `POST .../deactivate`, `/reactivate`, `/temporary-password` |
| Administrador do condomínio | `GET /public/condominiums`, para descobrir as lojas liberadas |

Ficaram sem tela, porque o design não as tem: auditoria, relatos e avisos, FAQ e documentos legais, entradas registradas (`/visits`), histórico de movimentações e categorias.

## Como as telas foram ligadas ao modelo do backend

- **Papéis.** Equipe Pertin = `ADMIN`. Administrador do condomínio = `OPERATOR` com estas permissões na loja: `RESIDENT_APPROVE`, `CATALOG_MANAGE`, `SUGGESTION_TRIAGE` e `PURCHASE_VIEW`. Cada login aceita só o seu tipo, com a mesma mensagem de senha errada.
- **Unidade = loja + condomínio.** Ativa: os dois ativos. Em implantação: condomínio ativo e loja inativa. Inativa: condomínio inativo. O local do condomínio (`place`) guarda "Bairro, Cidade". "Excluir" desativa os dois. "Gerar novo QR Code" revoga as portas ativas e cria outra. A versão do QR é o número de portas já criadas, e o conteúdo novo aparece uma única vez.
- **Moradores.** Situações: `PENDING` = Em análise, `APPROVED` = Aprovado, `REJECTED` = Recusado. A tela pede motivo da recusa com 3 caracteres ou mais, como o backend.
- **Estoque.** Um produto da tela é uma oferta ativa numa loja. Cadastrar cria o produto global, com SKU gerado, a oferta e a entrada de estoque (`RESTOCK`). Mudar a quantidade gera um ajuste (`ADJUSTMENT`). "Excluir" desativa a oferta. A categoria vem pelo nome, com os mesmos slugs do design.
- **Sugestões.** `NEW` = Nova, `REVIEWING` = Em análise, `ACCEPTED` = Adicionada, `DECLINED` = Descartada. O grupo é o nome do produto normalizado, na mesma loja.
- **Usuários.** Lista os `OPERATOR`. Convite pendente = `mustChangePassword`. "Remover acesso" desativa a conta.
- **Início.** Vendas, compras, ticket, canal (`purchasedInApp`), vendas por dia e por unidade são somados no navegador a partir das compras não canceladas. Estoque para repor e a seção "Precisa da sua atenção" vêm das ofertas, moradores e sugestões.

## Complemento simulado

Pedido do dono do produto em 2026-12-19: o que ainda não tem endpoint deve aparecer na tela, com experiência parecida com a do produto final. No modo backend:

- **Ações simuladas** esperam de 250 a 650 ms, como uma requisição, e gravam o resultado no `localStorage` do navegador (chave `pertin_poc_backend_complement`, separada por PoC). O resultado sobrevive a recargas, mas não é compartilhado entre navegadores nem chega ao backend.
- Cada ação registra no console a rota que o backend deveria oferecer. A lista abaixo serve de proposta para a pertin-backend; nomes e formatos são sugestões.
- **Valores sem fonte** (endereço da unidade, saldo do morador, autor da sugestão, último acesso) são fictícios e determinísticos: o mesmo registro mostra sempre o mesmo valor.
- **Estimativas do Início:** moradores que compraram = 62% das compras; recargas = 42% das vendas; Pix = 37% das vendas pelo app. O aviso da tela diz que são estimativas.

| Ação ou dado simulado | Rota registrada (proposta) |
| --- | --- |
| Cadastrar morador pelo backoffice (já aprovado) | `POST /backoffice/stores/{storeId}/residents` |
| Corrigir dados do morador (também ao aprovar) | `PATCH /backoffice/stores/{storeId}/residents/{userId}` |
| Excluir morador (15 dias, com responsável) | `DELETE /backoffice/stores/{storeId}/residents/{userId}` |
| Reativar morador | `POST /backoffice/stores/{storeId}/residents/{userId}/reactivate` |
| Endereço, CEP, UF, contato, telefone e totem da unidade | `PATCH /backoffice/admin/stores/{storeId}/details` |
| Excluir unidade sem moradores (o backend já a desativa) | `DELETE /backoffice/admin/stores/{storeId}` |
| Marca e foto do produto | `PATCH /backoffice/admin/products/{productId}/media` |
| Pedido de produto do administrador do condomínio | `POST /backoffice/stores/{storeId}/product-requests` |
| Reabrir sugestão (voltar a Nova) | `PATCH /backoffice/stores/{storeId}/suggestions/{id}` com `NEW` |
| Avisar quem sugeriu, ao adicionar ao estoque | `POST /backoffice/stores/{storeId}/suggestions/notify` |
| Telefone, nome e e-mail do administrador do condomínio | `PATCH /backoffice/admin/staff/{userId}` |
| Remover o acesso da lista (o backend já desativa) | `DELETE /backoffice/admin/staff/{userId}` |

Somente leitura, sem chamada registrada: saldo e compras do mês do morador, autor das sugestões, último acesso, endereço padrão das unidades e as estimativas do Início.

Na integração, também passaram a vir do backend real: as contagens de moradores e produtos por unidade (somadas das listas) e a mudança de um produto para outra unidade (desativa a oferta antiga e cria a nova).

## Necessidades de integração com o backend

O que as telas precisam e a revisão `db42c6c` ainda não oferece, em ordem de impacto:

1. **Convite por e-mail no lugar da senha temporária.** As [decisões de acesso e contas](../platforms/backoffice/implementation-artifacts/2026-12-19-decisoes-acesso-contas.md) pedem convite por e-mail, sem senha temporária. O backend cria a conta com uma senha temporária que precisa ser entregue fora do sistema. No modo backend, a PoC mostra essa senha uma vez. A decisão continua valendo e é a pendência mais importante.
2. **Lojas e permissões do operador em `/me`.** Sem isso, a PoC testa cada loja pública com uma chamada que pode dar 403. O conceito de "administrador do condomínio" também não existe no backend: hoje ele é um `OPERATOR` com uma lista de permissões montada pela PoC. Falta ainda uma permissão só de consulta do estoque: `CATALOG_MANAGE` permite mudar preço e quantidade, embora a tela não ofereça isso.
3. **Busca, filtros, ordenação e total nas listas.** Moradores, produtos, sugestões e equipe vêm por cursor, sem busca e sem total. A PoC lê todas as páginas (no máximo 30 de 100) de todas as lojas e filtra no navegador. Somado ao limite de 300 chamadas por minuto por IP, isso gerou erro 429 ao abrir as telas em sequência rápida. O backoffice precisa de busca e contagem no servidor, ou de uma visão entre lojas para a Equipe Pertin.
4. **Agregados do Início.** Totais por período, por dia, por canal e por loja; moradores que compraram; recargas e Pix. Hoje a soma é feita no navegador a partir de todas as compras. A listagem de compras é ordenada pelo id e não pela data da compra, então não dá para parar no início do período.
5. **Moradores:** cadastro pelo backoffice (já aprovado), correção de dados (inclusive ao aprovar), exclusão com prazo de 15 dias e responsável, reativação, saldo e compras do mês.
6. **Unidades:** endereço, CEP, UF, contato, telefone, totem, a situação "em implantação" explícita, contagens de moradores e produtos, exclusão de unidade sem moradores e PDF do QR Code para impressão.
7. **Estoque:** marca, foto (o `imageKey` aceita até 40 caracteres, sem envio de arquivo), pedido de produto do administrador do condomínio para a equipe, e a hora da última sincronização das quantidades.
8. **Sugestões:** nome de quem sugeriu, reabrir (`NEW` não é aceito no PATCH), aceitar o grupo de uma vez e avisar pelo app quem pediu.
9. **Usuários:** telefone, último acesso e correção de nome e e-mail.
10. **Produto global × oferta da loja.** Editar nome, tamanho, categoria ou código muda o produto em todas as lojas. O design trata o produto como da unidade. É preciso decidir se a tela avisa ou se esses campos passam a ser da oferta.

## Validação

Com a pertin-backend local (MySQL do `docker compose`, dados de `setup:local`, `CORS_ORIGINS` com as origens das PoCs):

- Login, refresh pelo cookie e rotação do refresh token pelos três encaminhamentos (`/app/api` em 4101, 4102 e 4103).
- Navegador (Playwright), nos três frameworks, como Equipe Pertin e como administrador do condomínio: login e recarga completa de cada tela, renovando a sessão pelo cookie. Todas as telas carregaram sem erro de JavaScript nem resposta 4xx/5xx. A exceção foi uma rodada em sequência rápida, que bateu no limite de 300 chamadas por minuto (item 3).
- Escritas reversíveis no React Router: preço e quantidade de um produto (R$ 2,60 → 2,61 → 2,60; 6 → 7 → 6) e nome da quitanda, mudados e desfeitos. Ficaram no banco local as linhas de auditoria e dois ajustes de estoque.
- Sem chamada ao backend: recusa sem motivo bloqueada na tela; campos travados e ações escondidas em Moradores, Usuários e Sugestões.
- Typecheck de todos os pacotes e build de produção (`PERTIN_API=backend`) passaram. No modo de demonstração, os 6 cenários Playwright continuaram passando.

Complemento simulado, no React Router e contra o backend local: o morador cadastrado foi corrigido, excluído (com o aviso do responsável) e reativado; a marca foi salva num produto sem alterar o backend; detalhes e contagens das unidades, telefone e último acesso dos usuários, autor das sugestões e estimativas do Início apareceram. O pedido de produto do administrador do condomínio apareceu em Sugestões. Cada ação simulada registrou sua rota no console. Depois, a passagem completa pelas telas no TanStack Start e no Next.js, como os dois perfis, não teve erros nem respostas 429.

Não foram exercitadas contra o backend, para não deixar registros permanentes no banco local de desenvolvimento, as ações que gravam nele: aprovar e recusar moradores, cadastrar unidade, produto e usuário, o primeiro acesso com senha temporária, adicionar ao estoque a partir de sugestão, descartar sugestão e gerar novo QR Code. Este último revogaria os QR de desenvolvimento usados no Android.

## Limites

- Encaminhamento de `/app/api`: no TanStack Start e no React Router, só no servidor de desenvolvimento do Vite. Em produção, quem servir os arquivos precisa encaminhar o caminho, ou o backend precisa liberar CORS com cookie.
- A loja do administrador do condomínio é a primeira liberada em ordem alfabética. O `operador@pertin.local` do seed tem permissão nas cinco lojas.
- Testes automatizados (`npm test`, Playwright) continuam rodando contra a API simulada.
