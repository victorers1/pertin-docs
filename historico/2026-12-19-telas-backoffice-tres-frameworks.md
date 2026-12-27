# BO-03 · Telas do backoffice nas três PoCs

Data: 2026-12-19. Escopo: PoCs web em `backoffice/pocs` (TanStack Start, Next.js e React Router). Não conclui histórias integradas e não altera `pertin-backend` nem `pertin-design`. Nada foi versionado (commit) nesta entrega.

## O que foi feito

As três PoCs passaram a ter as telas do projeto de design do backoffice, nas versões da Equipe Pertin e do administrador do condomínio. O código anterior foi **substituído**, por decisão do dono do produto: login único com senha temporária, perfil, equipe, auditoria e as 14 áreas da [BO-01](2026-12-13-poc-tanstack-completa.md) saíram das três aplicações.

| Tela | Equipe Pertin | Administrador do condomínio |
| --- | --- | --- |
| Login (`/equipe/entrar`, `/condominio/entrar`) | Login próprio, sem seletor | Login próprio, sem seletor |
| Início | Todas as unidades, filtro de período e condomínios | Só o próprio condomínio |
| Moradores | Cadastrar, editar, trocar condomínio, aprovar, recusar, excluir, reativar | O mesmo, sem trocar condomínio |
| Estoque | Cadastrar, editar e excluir produtos | Consulta, solicitar produto e reposição |
| Unidades | Cadastro, QR Code, desativar ou excluir | Sem acesso |
| Sugestões | Descartar, em análise, reabrir, adicionar ao estoque | Consulta |
| Usuários | Convite de administradores do condomínio, acesso, remoção | Sem acesso |

Estados de carregamento, erro e lista vazia; painel lateral com confirmação de descarte; busca, filtros e página na URL; tema escuro pelo sistema; layout para janelas abaixo de 840 px.

## Decisões aplicadas

As [decisões de acesso e contas](../platforms/backoffice/implementation-artifacts/2026-12-19-decisoes-acesso-contas.md) prevalecem sobre o desenho onde os dois divergem:

- CPF mascarado em todas as telas e modais; inteiro só enquanto é digitado no cadastro novo. A API simulada nunca devolve o CPF completo.
- Convite por e-mail e "Esqueci minha senha" por link, sem senha temporária. A resposta de redefinição é igual para qualquer e-mail.
- Exclusão de morador pelo backoffice desativa a conta na hora, registra o responsável e mantém 15 dias até apagar. O aviso não diz que o morador pode desistir quando a exclusão foi do backoffice. Equipe Pertin e administrador do condomínio reativam.
- Sugestões sem tipo: a solicitação do administrador do condomínio é uma sugestão comum, sem "Administração ·" nem "marcado como da administração".
- Rótulo do Totem: "Esta loja tem totem de autoatendimento".
- Início com aviso de números de demonstração.

Ajustes próprios da implementação, a confirmar com o design:

- "Gerar novo" QR Code pede confirmação, porque invalida o código da porta. O desenho trocava direto.
- Excluir unidade sem moradores mas com administradores é recusado, pedindo para remover antes os acessos.
- Uma só foto no login das duas contas; o desenho tem uma por tipo de conta.
- O botão "Entrar" fica desabilitado até a página hidratar, para não perder o que foi digitado em PoCs com SSR.

Ficaram fora por não terem desenho: contas da Equipe Pertin em "Usuários" e a tela de criar senha pelo convite (itens da [BO-02](../andamento.md#tarefas-do-backoffice) e da [lista de ajustes ao design](../platforms/backoffice/implementation-artifacts/2026-12-19-decisoes-acesso-contas.md#ajustes-pedidos-ao-design-bo-02)).

## Como cada framework foi usado

Telas, estilos e RTK Query ficam num pacote compartilhado; cada app só fornece `Link`, `navigate`, as rotas, o guarda de sessão e a leitura da busca. Um pacote de domínio sem React concentra tipos, formatação, validações com as mensagens do design e o esquema da busca na URL, usado também pela API simulada.

- **TanStack Start 1.170**: rota de layout `_app` com `ssr: false` e `beforeLoad` (sessão pela store no contexto do roteador, `throw redirect`); `validateSearch` com `SearchSchemaInput` e `stripSearchParams`; `head` por rota; `shellComponent` e `notFoundComponent`.
- **Next.js 16.5**: `proxy.ts` (antigo middleware) faz a checagem otimista do cookie; grupo de rotas `(app)`; páginas de servidor só com `metadata`; `useSearchParams` em `<Suspense>`; `typedRoutes`.
- **React Router 8.5** (SPA): `layout()` com `clientMiddleware` e `createContext`; `clientLoader` no layout para o guarda rodar no primeiro carregamento; `useSearchParams` com o esquema do domínio; `<title>` do React 19.

A comparação está em `backoffice/pocs/COMPARACAO.md`; o guia de uso, em `backoffice/pocs/README.md`.

## Validação

Feita em 2026-12-19, com Node.js 24.17.0:

- Typecheck dos três apps e dos três pacotes: passou.
- Build de produção das três aplicações: passou.
- API simulada, 8 testes (`npm test`): passaram. O primeiro rascunho do teste de reativação estava errado e foi corrigido conforme a decisão 5.
- Playwright, 6 cenários (Equipe Pertin e administrador do condomínio em cada framework): passaram depois de dois ajustes encontrados por eles: envio do login antes da hidratação no TanStack e rejeição sem tratamento no login com senha errada.
- Capturas de login, Início, Moradores e Estoque nos temas claro e escuro e no celular, nas três aplicações: revisadas, sem imagem faltando nem erro de JavaScript.

Não houve auditoria completa de acessibilidade nem teste contra o backend real.

## Necessidades de integração com o backend

A integração com a pertin-backend foi feita na [BO-04](2026-12-19-integracao-backend-pocs.md), que lista o que o backend já atende e o que ainda falta.

Além das já listadas nas [decisões de acesso e contas](../platforms/backoffice/implementation-artifacts/2026-12-19-decisoes-acesso-contas.md#necessidades-de-integração-com-o-backend), as telas assumem:

- Contagens do menu: cadastros em análise e sugestões novas, no escopo da conta.
- Lista de unidades para filtros e formulários, já limitada ao condomínio do administrador.
- Horário da última atualização das quantidades do estoque ("Quantidades atualizadas às").
- Envio de foto do produto (JPG ou PNG até 2 MB; a PoC reduz para 480 × 360 e envia como data URL).
- Pedidos agrupados por produto e unidade, com os outros pedidos do grupo no detalhe; ao cadastrar o produto a partir de uma sugestão, todo o grupo passa a Adicionada e a resposta informa quantas pessoas serão avisadas.
- QR Code de entrada por unidade, com versão, geração de um novo (invalida o anterior) e arquivo para impressão.
- Exclusão de unidade: com moradores, só desativa; sem moradores, apaga produtos e QR Code.
- Desligar o acesso de um administrador do condomínio encerra as sessões abertas.

## Limites

A API é um simulador com dados fictícios do design, sessões em memória e bancos JSON por PoC. Os números do Início são sintéticos. Não há envio de e-mail, PDF do QR Code nem notificação real. O cookie de sessão é HttpOnly e SameSite=Strict, mas sem `Secure` (HTTP local).
