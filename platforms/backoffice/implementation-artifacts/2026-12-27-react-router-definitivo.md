# BO-05 — React Router como framework do backoffice

Data: 2026-12-27. Escopo: repositório `pertin-backoffice`. Não conclui histórias integradas e não altera `pertin-backend` nem `pertin-design`.

## Decisão

O responsável pelo produto escolheu, em 27/12, **React Router em modo framework como [SPA](https://pt.wikipedia.org/wiki/Aplicativo_de_página_única)** (`ssr: false`). A escolha encerra a parte de framework e renderização web da [RDY-11](../../../decisoes.md). As alternativas eram TanStack Start e Next.js.

- O backoffice é autenticado e consome a [API](https://pt.wikipedia.org/wiki/Interface_de_programação_de_aplicações) compartilhada, sem necessidade identificada de [SEO](https://pt.wikipedia.org/wiki/Otimização_para_motores_de_busca) ou renderização no servidor.
- O build gera só arquivos estáticos, sem um segundo servidor de aplicação para operar.
- A avaliação completa está na [comparação dos três frameworks](https://github.com/victorers1/pertin-backoffice/blob/fbe7a5ac1dc5056fb41852c0c73b389afda401a1/pocs/COMPARACAO.md), preservada no histórico do Git.

## Entrega

[PR 2 do backoffice](https://github.com/victorers1/pertin-backoffice/pull/2), mesclado em 27/12 na revisão [`4a4f2d3`](https://github.com/victorers1/pertin-backoffice/tree/4a4f2d3a8691bbf6a0fdc4d49e2a487fcf2b4525):

- A prova de conceito em React Router passa a ser o projeto (`app/`), com os pacotes em `packages/`. TanStack Start e Next.js saem do repositório.
- O app usa a porta 5173, a mesma que o `.env.example` da pertin-backend libera em `CORS_ORIGINS` e `BACKOFFICE_URL`.
- As telas e a integração com o backend não mudam. A [API](https://pt.wikipedia.org/wiki/Interface_de_programação_de_aplicações) simulada continua como modo padrão de desenvolvimento.

## Validação

Typecheck, build de produção, 8 testes da [API](https://pt.wikipedia.org/wiki/Interface_de_programação_de_aplicações) simulada e 2 fluxos Playwright (Equipe Pertin e administrador do condomínio) passaram. As capturas claro, escuro e celular saíram sem erro de JavaScript nem imagem faltando. Nesta entrega o app não foi executado contra a pertin-backend.

## O que a integração já cobre

A [BO-04](../../../historico/2026-12-19-integracao-backend-pocs.md) listava necessidades do backend. A pertin-backend entregou a maior parte em 22/12 ([`bb43e45`](https://github.com/EricksonMoura45/pertin-backend/commit/bb43e451c3ba90d5abe6e458e41a0ff77098ac72)), e o backoffice passou a usá-las em 23/12 ([`d19b977`](https://github.com/victorers1/pertin-backoffice/commit/d19b977fc1b02bc1a5ad72704044b801a7d76821)): convite e redefinição por e-mail, portais de login separados, cadastro, edição, exclusão e reativação de moradores com a origem da exclusão, dados das unidades e totem, painel de Início, métricas e aviso a quem sugeriu o produto. O contrato está no [guia de integração](https://github.com/EricksonMoura45/pertin-backend/blob/0fc13c9548a126b4770d06f9d2a0a7e254da5a3d/docs/backoffice-integration.md).

## Pendências

- **Foto do produto:** o backend guarda só a chave da imagem e não recebe o arquivo. A foto continua simulada no navegador.
- **E-mail:** convites e redefinições só aparecem no log do backend até a escolha do provedor.
- **Hospedagem:** servir `index.html` para as rotas da [SPA](https://pt.wikipedia.org/wiki/Aplicativo_de_página_única) e encaminhar `/app/api` ao backend na mesma origem. O encaminhamento atual existe só no desenvolvimento. Por enquanto, o destino é o servidor próprio que o desenvolvedor do backend prepara.
- **Telas sem desenho:** compras por loja, relatos, [FAQ](https://pt.wikipedia.org/wiki/FAQ), incidentes, identidade do condomínio e auditoria.
- **Confirmação do produto:** o papel de desenvolvedor somente leitura e o perfil padrão do administrador do condomínio, implementados no [ADR 0009](https://github.com/EricksonMoura45/pertin-backend/blob/0fc13c9548a126b4770d06f9d2a0a7e254da5a3d/docs/adr/0009-contas-backoffice-portais-desenvolvedor.md).
