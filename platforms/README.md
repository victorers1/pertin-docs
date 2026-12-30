# Documentação por plataforma

Consulte a [lista única de andamento das tasks](../andamento.md) para acompanhar histórias, entregas de apoio e pendências de Android e backoffice.

Um registro novo não precisa entrar nas listas abaixo: basta criá-lo na pasta da plataforma e ligá-lo no item da tarefa em `andamento.md`. As listas ficam como índice dos registros até 27/12.

Todo complemento de planejamento, história, sprint e evidência documental BMAD fica neste repositório, separado por plataforma. Código, testes executáveis, capturas, binários e relatórios gerados permanecem nas aplicações.

## Android

Registros em [android/implementation-artifacts](android/implementation-artifacts/):

- **Design system (DS-09 a DS-11 e componentes do handoff, 13/12):** [barras do sistema](android/implementation-artifacts/2026-12-13-barras-do-sistema.md), [bottom sheets](android/implementation-artifacts/2026-12-13-bottom-sheets.md), [margens dos avisos](android/implementation-artifacts/2026-12-13-margens-avisos.md) e [componentes do handoff](android/implementation-artifacts/2026-12-13-componentes-handoff.md).
- **Integração com o backend (15/12):** [telas do morador e a API](android/implementation-artifacts/2026-12-15-integracao-backend.md).
- **Telas restantes (27/12):** [levantamento, integração e necessidades para o backend](android/implementation-artifacts/2026-12-27-telas-restantes.md).
- **Responsividade (DS-08, 27/12):** [telas pequenas, tablets e dobráveis](android/implementation-artifacts/2026-12-27-responsividade.md).
- **Testes:** [resumo dos testes do showcase](android/implementation-artifacts/tests/test-summary.md).

Os registros de 12/12 foram migrados do app e preservam seu contexto histórico, sem representar nova validação. As notas antigas de denúncias e de cartão no [MVP](https://pt.wikipedia.org/wiki/Produto_viável_mínimo) 2 foram removidas e ficam no histórico git.

## Backoffice

Complementos web e registros em [backoffice](backoffice/README.md), com os registros em [backoffice/implementation-artifacts](backoffice/implementation-artifacts/). Os das provas de conceito, já substituídas, estão no [histórico](../historico/README.md):

- **BO-01 (13/12):** [telas da prova de conceito em TanStack](../historico/2026-12-13-poc-tanstack-completa.md).
- **BO-03 (19/12):** [telas nas três provas de conceito](../historico/2026-12-19-telas-backoffice-tres-frameworks.md).
- **BO-04 (19/12):** [integração das três provas com o backend](../historico/2026-12-19-integracao-backend-pocs.md).
- **BO-02 (19/12):** [decisões de acesso e contas](backoffice/implementation-artifacts/2026-12-19-decisoes-acesso-contas.md), com o perfil padrão do administrador do condomínio e os ajustes pedidos ao design.
- **BO-05 (27/12):** [React Router como projeto definitivo](backoffice/implementation-artifacts/2026-12-27-react-router-definitivo.md).
- **BO-06 (27/12):** [telas que faltavam, ainda sem desenho](backoffice/implementation-artifacts/2026-12-27-telas-sem-desenho.md).
- **BO-07 (29/12):** [endpoints do backend que ainda não tinham tela](backoffice/implementation-artifacts/2026-12-29-endpoints-restantes.md).
- **BO-08 (29/12):** [escopo de telas, avisos e conteúdo do app](backoffice/implementation-artifacts/2026-12-29-escopo-telas-avisos-conteudo.md).

A [UX](https://pt.wikipedia.org/wiki/Experiência_do_usuário) Android é referência de produto, mas não define a UX web.
