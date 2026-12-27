# BO-06 — Telas do backoffice que faltavam

Data: 2026-12-27. Escopo: repositório `pertin-backoffice`. Não conclui histórias integradas e não altera `pertin-backend` nem `pertin-design`.

## Levantamento

A comparação usou o índice e as notas do artefato de design, as rotas do backoffice e o contrato da pertin-backend. Não houve comparação visual quadro a quadro.

- **Com desenho:** login, Início, Moradores, Estoque, Unidades, Sugestões e Usuários. Todas já existiam.
- **Sem desenho, com contrato no backend:** compras, relatos, entradas, avisos, conteúdo do app, auditoria, permissões por conta e movimentações de estoque. Criadas nesta entrega.
- **Sem desenho e sem contrato:** correção e atribuição de compras (E7.3), incidentes (E8.3) e identidade do condomínio (E9.1). Não criadas.

## Entrega

[PR 3 do backoffice](https://github.com/victorers1/pertin-backoffice/pull/3), revisão [`08b4ced`](https://github.com/victorers1/pertin-backoffice/tree/08b4ced9bc371e77fe9f24a32290d0ee251afb50), mesclada em 27/12:

- Rotas `/compras`, `/relatos`, `/entradas`, `/avisos`, `/conteudo` e `/auditoria`. As duas últimas são só da Equipe Pertin.
- Usuários cria contas da Equipe Pertin e de desenvolvedor e define as permissões do administrador do condomínio.
- Menu, rotas e ações seguem as permissões da conta. O perfil padrão não inclui compras, entradas, relatos nem avisos.
- O painel do produto mostra as 10 últimas movimentações, e o Início conta os relatos para tratar.

As telas usam os componentes e padrões das telas desenhadas e **esperam revisão do designer**.

## Validação

- Typecheck, builds, 15 testes da [API](https://pt.wikipedia.org/wiki/Interface_de_programação_de_aplicações) simulada e 4 fluxos Playwright passaram.
- As telas novas foram lidas e gravadas no navegador contra a pertin-backend local, com contas de equipe, condomínio e desenvolvedor, sem resposta de erro da API. O banco foi MySQL 8.0, não o 8.4 do projeto.
- Temas claro e escuro e largura de celular conferidos por captura.

## Pendências

- **Compras:** o backend não informa quem comprou nem filtra por período ou situação. O backoffice lê até 1.000 registros por loja e avisa quando há mais.
- **Relatos:** o backend não informa quem enviou.
- **Avisos:** não há rota que liste os publicados. A equipe vê o histórico pela auditoria, sem o texto; o administrador do condomínio não vê.
- **Auditoria:** o backend não informa o total de registros.
- **Permissões sem tela:** edição e atribuição de compras, [PDV](https://en.wikipedia.org/wiki/Point_of_sale), incidentes e gestão de catálogo e sugestões pelo condomínio. São mantidas quando já concedidas.
- **Foto do produto:** segue simulada no navegador.
