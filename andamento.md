# Andamento das tasks

Esta é a lista única do andamento de Android, backoffice e dependências da V1. Cada item diz o que está pronto e o que falta; os critérios de aceite estão nos [épicos](epics.md#histórias-de-usuário), as decisões `RDY` em [decisões e bloqueios](decisoes.md) e os detalhes de cada entrega nos registros ligados.

**Próxima tarefa local sugerida: DS-07.** Falta aplicar o truncamento em ProductCard. O contrato visual já está definido, e a alteração não depende de provedor ou hardware. É uma sugestão, não uma sprint aprovada.

## Tarefas de apoio e design system

Todas são do Android. Os IDs `DS-*` e `INT-*` são desta lista e não substituem os das histórias; concluir uma delas não conclui a história que ela apoia.

### Design system e app (DS)

- **DS-01 — CardBrand** · **Concluída**
  - Componente em uso na carteira e na recarga. Apoia E5.3/E5.4. [Registro][H]

- **DS-02 — CategoryItem** · **Concluída**
  - Componente em uso nas categorias do catálogo. Apoia E2.1. [Registro][H]

- **DS-03 — CalloutCard** · **Concluída**
  - Componente em uso no convite à sugestão. Apoia E2.1/E8.1. [Registro][H]

- **DS-04 — PageIndicator** · **Concluída**
  - Componente acessível. Não inclui o tutorial, entregue na INT-02. [Registro][H]

- **DS-05 — Ajustar OptionCard/PaymentOption** · **Concluída**
  - 27/12: seleção por peso do título e borda, sem radio visual. [Registro][CS]

- **DS-06 — Ações destrutivas** · **Concluída**
  - 27/12: tom `danger` e lixeira no QuantityStepper com uma unidade. [Registro][CS]

- **DS-07 — Truncamento de nomes de produtos** · **Em andamento**
  - Pronto no CartItem ([registro][CS]). Falta em ProductCard. [Contrato][D] · [Código atual][S]

- **DS-08 — Completar a validação adaptável dos novos componentes** · **Em andamento**
  - 27/12: todas as telas conferidas em 17 formatos, com correções no pertin-android. Falta testar em aparelho ou emulador dobrável. [Registro][RS]

- **DS-09 — Barras do sistema e respiro superior** · **Concluída**
  - Insets reais e rolagem conjunta em altura compacta. [Registro](platforms/android/implementation-artifacts/2026-12-13-barras-do-sistema.md)

- **DS-10 — Cantos e saída dos bottom sheets** · **Concluída**
  - Cantos inferiores retos e saída animada, com repetição bloqueada. [Registro](platforms/android/implementation-artifacts/2026-12-13-bottom-sheets.md)

- **DS-11 — Margens laterais dos avisos modais** · **Concluída**
  - Margem mínima de 16 dp por lado. A checagem com fonte a 200% só passou na janela grande. [Registro e pendência do ambiente](platforms/android/implementation-artifacts/2026-12-13-margens-avisos.md)

- **DS-12 — Animações do app do morador** · **Em andamento**
  - 27/12: transições de tela, microinterações e R8 no release, mesclados no [pertin-android#4](https://github.com/victorers1/pertin-android/pull/4). Falta conferir em aparelho modesto e abrir o [APK](https://pt.wikipedia.org/wiki/APK) de release. [Registro](platforms/android/implementation-artifacts/2026-12-27-animacoes.md)

### Integração com a API (INT)

- **INT-01 — Integrar as telas do morador à [API](https://pt.wikipedia.org/wiki/Interface_de_programação_de_aplicações)** · **Concluída**
  - 15/12: as telas consomem a API local. Faltam o provedor real, o push e a controladora, nas histórias. [Registro][I]

- **INT-02 — Criar as telas do morador que faltavam e integrá-las à API** · **Em andamento**
  - 27/12: nova senha e convite por link, histórico, notificações, permissão, tutorial e erros gerais mesclados no [pertin-android#3](https://github.com/victorers1/pertin-android/pull/3). Falta testar em emulador ou aparelho. [Registro][I2]

- **INT-03 — Consultar a situação do Pix no endpoint próprio** · **Em andamento**
  - 29/12: a recarga usa `GET resident/wallet/pix/{id}` mesclada no [pertin-android#7](https://github.com/victorers1/pertin-android/pull/7). Falta testar em emulador ou aparelho. [Registro](platforms/android/implementation-artifacts/2026-12-29-situacao-do-pix.md)

## Tarefas do backoffice

- **BO-01 — Telas da [PoC](https://pt.wikipedia.org/wiki/Prova_de_conceito) TanStack** · **Substituída**
  - 19/12: trocada pela BO-03. [Histórico](historico/2026-12-13-poc-tanstack-completa.md)

- **BO-02 — Alinhar o design às decisões de acesso e contas** · **Pendente**
  - Depende do designer: [CPF](https://pt.wikipedia.org/wiki/Cadastro_de_Pessoas_Físicas) mascarado, convite e redefinição, tipos de conta, exclusão e reativação com origem, sugestões sem tipo e rótulo do Totem. Não altera `pertin-design`. [Lista completa][G]

- **BO-03 — Telas do design nas três PoCs** · **Concluída**
  - 19/12: logins separados, Início, Moradores, Estoque, Unidades, Sugestões e Usuários. [Histórico][BO3]

- **BO-04 — Integrar as três PoCs à pertin-backend** · **Concluída**
  - 19/12: escopo de PoC, seguido pela BO-05. [Histórico][BO4]

- **BO-05 — Tornar o React Router o projeto definitivo** · **Concluída**
  - 27/12: TanStack Start e Next.js removidos no [pertin-backoffice#2](https://github.com/victorers1/pertin-backoffice/pull/2). A foto do produto segue simulada. [Registro][BO5]

- **BO-06 — Criar as telas que faltavam e o backend já atende** · **Concluída**
  - 27/12: compras, relatos, entradas, avisos, conteúdo, auditoria, permissões e movimentações de estoque no [pertin-backoffice#3](https://github.com/victorers1/pertin-backoffice/pull/3). Falta a revisão de design. [Registro][BO6]

- **BO-07 — Usar os endpoints do backend que ainda não tinham tela** · **Em andamento**
  - 29/12: catálogo global no cadastro de produto, motivos de estoque e de decisões, logs operacionais, auditoria por pessoa e acesso pelo ngrok no [pertin-backoffice#5](https://github.com/victorers1/pertin-backoffice/pull/5). Falta mesclar e a revisão de design. [Registro][BO7]
  - 29/12: telas de Auditoria, Entradas e Relatos retiradas do backoffice por enquanto, e escopo definido para avisos e conteúdo por condomínio. Falta o suporte no backend. [Registro][BO8]

## Histórias da V1

**[API](https://pt.wikipedia.org/wiki/Interface_de_programação_de_aplicações) local** quer dizer que a tela já consome a pertin-backend em desenvolvimento ([registro][I]); isso não comprova aceite em produção. Uma história com telas e API integradas continua em andamento até a validação de ponta a ponta.

- **E1.1 — Criar conta e acompanhar análise** (Android + API) · **Em andamento**
  - Pronto: Cadastro e estado pendente no [app][A], com API local.
  - Falta: Validar no servidor o vínculo e as restrições de entrada e compra.

- **E1.2 — Entrar com [PIN](https://pt.wikipedia.org/wiki/Número_de_identificação_pessoal) e lembrar e-mail** (Android + API) · **Pendente definição**
  - Pronto: Login por PIN e troca de conta no [app][A], com API local.
  - Falta: Regra única de lembrança e biometria (RDY-07); validar autenticação real.

- **E1.3 — Recuperar senha** (Android + API/e-mail) · **Pendente definição**
  - Pronto: [Pedido do link][L] e criação da nova senha, com convite do morador ([registro][I2]).
  - Falta: Validade e uso do link (RDY-08), domínio dos links, e-mail real e resposta uniforme para qualquer conta.

- **E1.4 — Provisionar conta e permissões do administrador do condomínio** (Backoffice + API) · **Em andamento**
  - Pronto: Contas, convite e redefinição por link no [backend][BG] e no [backoffice][BO5], conforme as [decisões][G].
  - Falta: Provedor de e-mail; confirmar o perfil padrão e o papel de desenvolvedor; validar revogação, autorização e auditoria de ponta a ponta.

- **E1.5 — Garantir continuidade do acesso administrativo** (API + operação) · **Pendente**
  - Pronto: Primeira conta por convite, recuperação auditada e proteção da última conta ativa no [backend][BG].
  - Falta: Comprovar os três critérios em ambiente gerenciado, com e-mail real.

- **E1.6 — Decidir uma solicitação de cadastro** (Backoffice + API + Android) · **Em andamento**
  - Pronto: Fila, aprovação e recusa com motivo no [backoffice][BO5].
  - Falta: Validar de ponta a ponta a atualização no app e o isolamento por loja; depende de E1.4.

- **E1.7 — Solicitar ou cancelar a exclusão da conta** (Android + backoffice + API) · **Pendente definição**
  - Pronto: Exclusão e cancelamento no [app][A], com API local. A equipe exclui e reativa pelo [backoffice][BO5], e o [backend][BG] guarda a origem.
  - Falta: Validar carência, aviso, eliminação, retenção e baixa única do saldo; a carteira real depende de RDY-06.

- **E2.1 — Consultar catálogo e preços da loja** (Android + API) · **Em andamento**
  - Pronto: Catálogo, categorias e busca no [app][A], com API local.
  - Falta: Validar dados e versão publicada da loja no backend real.

- **E2.2 — Publicar catálogo e preços** (Backoffice + API) · **Em andamento**
  - Pronto: Cadastro, preço, quantidade e retirada no [backoffice][BO5].
  - Falta: Envio da foto no backend; verificar rascunhos, publicação e isolamento por loja, com resultado no app.

- **E2.3 — Consultar e manter perguntas frequentes** (Android + backoffice + API) · **Pendente definição**
  - Pronto: Consulta e busca no [app][A], com API local. Manutenção pela Equipe Pertin no [backoffice][BO6], sem desenho do designer.
  - Falta: Validar a manutenção pelo administrador do condomínio; incluir [CPF](https://pt.wikipedia.org/wiki/Cadastro_de_Pessoas_Físicas) no totem, saldo residual e estornos (RDY-03/RDY-05).

- **E2.4 — Acompanhar informações e notificações na Home** (Android + API) · **Em andamento**
  - Pronto: Home e notificações com API local; tutorial, períodos, detalhe e permissão ([registro][I2]).
  - Falta: Envio de push no backend; validar dados reais, estado de leitura e destinos (RDY-09).

- **E3.1 — Autorizar entrada por [QR](https://pt.wikipedia.org/wiki/Código_QR) e registrar a visita** (Android + API + controladora) · **Pendente definição**
  - Pronto: Leitura e envio do QR, com API local. Contrato interno definido.
  - Falta: Adaptador do equipamento e homologação em bancada (RDY-06). Até a compra pelo app ser ligada, a entrada leva ao [catálogo][N].

- **E3.2 — Entrar pela porta já aberta** (Android + [PDV](https://en.wikipedia.org/wiki/Point_of_sale) + API) · **Pendente definição**
  - Pronto: Ação no [protótipo][T], sem pedir autorização pelo QR; abre o pedido quando a compra está disponível ([registro][CS]).
  - Falta: Validar o início da sessão física e a atribuição pelo CPF (RDY-06).

- **E3.3 — Sair e registrar o encerramento da visita** (Controladora + API + operação) · **Pendente definição**
  - Pronto: Regra de saída e encerramento definida em RDY-06.
  - Falta: Homologar o botão, os sinais do equipamento e o registro operacional das visitas.

- **E4.1 — Ativar e revogar tablet por loja** (PDV + backoffice + API) · **Pendente definição**
  - Pronto: nada ainda.
  - Falta: Credencial de uso único, vínculo entre tablet e loja e revogação em equipamento real (RDY-06).

- **E4.2 — Montar e recuperar carrinho físico** (PDV + API) · **Pendente**
  - Pronto: [Especificação do carrinho](architecture/architecture-Pertin-2026-11-28/carrinho-pdv.md).
  - Falta: Verificar implementação, persistência de revisão, recuperação, reenvio e cancelamento.

- **E4.3 — Finalizar pedido e recuperar Pix na maquineta** (PDV + API + terminal/provedor) · **Pendente definição**
  - Pronto: nada ainda.
  - Falta: Homologar revisão de preços, criação única de pedido e cobrança, perda de resposta, expiração e repetição (RDY-06).

- **E4.4 — Atribuir compra física e disponibilizar comprovante** (PDV + API + Android/operação) · **Pendente definição**
  - Pronto: Identificação pelo CPF definida (RDY-03).
  - Falta: Validar vínculo entre CPF, conta e pedido, compra paga não atribuída, comprovante e solicitação fiscal (RDY-06).

- **E5.1 — Consultar saldo e extrato** (Android + API) · **Em andamento**
  - Pronto: Tela no [app][W], com [testes][WT] e API local.
  - Falta: Validar saldo real, autorização por conta, estados desconhecidos e restrição de recarga.

- **E5.2 — Adicionar saldo por Pix** (Android + API + provedor) · **Pendente definição**
  - Pronto: QR, cópia, expiração e repetição no [app][W], com [testes][WT] e API local.
  - Falta: Implementar a faixa de RDY-05; homologar confirmação, recuperação e crédito único (RDY-06).

- **E5.3 — Gerenciar cartões para recarga** (Android + API + provedor) · **Pendente definição**
  - Pronto: Formulário, cartões fictícios e remoção no [app][W], com [testes][WT] e API local.
  - Falta: Contrato de tokenização homologado e prova de que os dados completos não são guardados nem registrados (RDY-06).

- **E5.4 — Adicionar saldo com cartão** (Android + API + provedor) · **Pendente definição**
  - Pronto: Processamento simulado no [app][W], com [testes][WT] e API local com chave idempotente.
  - Falta: Aplicar uma parcela e a faixa de RDY-05; homologar autorização, recusa, recuperação e crédito único (RDY-06).

- **E6.1 — Montar o pedido pelo app durante a visita** (Android + API) · **Em andamento**
  - Pronto: Leitor, quantidades, cancelamento e rascunho de 15 minutos no app, em demonstração ([registro][CS]).
  - Falta: Rotas do [contrato proposto][CA] no backend e teste da câmera em aparelho.

- **E6.2 — Pagar o pedido no app com saldo ou Pix** (Android + API + provedor) · **Em andamento**
  - Pronto: Pagamento com saldo e recuperação do resultado, em demonstração ([registro][CS]). Sem saldo, o app leva à recarga.
  - Falta: Rotas do [contrato proposto][CA], Pix na compra e devolução assistida; o provedor depende de RDY-06.

- **E6.3 — Consultar o comprovante da compra pelo app** (Android + API) · **Em andamento**
  - Pronto: Resumo, comprovante, compartilhamento e orientação de saída ([registro][CS]).
  - Falta: Validar a compra em E7.1 com o backend real.

- **E7.1 — Consultar compras próprias por canal** (Android + API) · **Em andamento**
  - Pronto: [Histórico][P] por mês e com filtros ([registro][I2]), com API local.
  - Falta: Validar o filtro por conta e canal e a exclusão de compras pendentes ou não atribuídas.

- **E7.2 — Pesquisar transações por loja** (Backoffice + API) · **Pendente definição**
  - Pronto: Lista por loja no [backend][BG] e tela no [backoffice][BO6], sem desenho do designer.
  - Falta: Verificar busca e filtros; comprovar a recusa de consulta a outra loja.

- **E7.3 — Corrigir atribuição e dados operacionais da compra** (Backoffice + API) · **Pendente definição**
  - Pronto: nada ainda.
  - Falta: Desenho da tela e contrato da correção; verificar evidência, motivo, auditoria e bloqueio de itens e valores finalizados.

- **E7.4 — Enviar e acompanhar relato de compra** (Android + backoffice + API) · **Pendente definição**
  - Pronto: API local. A fila do backoffice saiu em 29/12.
  - 30/12: o envio saiu do app Android até haver desenho ([ajustes de design](platforms/android/implementation-artifacts/2026-12-30-ajustes-design.md)).
  - Falta: Detalhar o relato (RDY-08); validar autorização por compra, tratamento e preservação do registro financeiro.

- **E8.1 — Sugerir produto ou avisar falta** (Android + backoffice + API) · **Pendente definição**
  - Pronto: Sugestão com API local e aviso de falta no [app][F].
  - Falta: Detalhar os avisos (RDY-08); validar o recebimento na fila da loja e a manutenção do catálogo só por conta autorizada.
  - 30/12: o aviso de falta foi unificado à sugestão: "Sugerir um produto" cobre os dois casos (PRD FR-4.7.2). Os botões separados saíram do Android. [Ajustes de design](platforms/android/implementation-artifacts/2026-12-30-ajustes-design.md).

- **E8.2 — Organizar e responder à fila de sugestões** (Backoffice + API) · **Em andamento**
  - Pronto: Fila, descarte, reabertura e inclusão no estoque com aviso a quem sugeriu, no [backoffice][BO5].
  - Falta: Validar agrupamento de duplicatas, justificativa e privacidade dos demais moradores.

- **E8.3 — Abrir e revisar incidentes manualmente** (Backoffice + API + operação) · **Pendente definição**
  - Pronto: nada ainda.
  - Falta: Desenho da tela e contrato; verificar consulta autorizada de evidências e conclusão humana, sem acusação ou suspensão automática.

- **E8.4 — Acompanhar o painel de Início** (Backoffice + API) · **Em andamento**
  - Pronto: Painel do FR-4.9.1 no [backend][BG] e no [backoffice][BO5].
  - Falta: Validar os indicadores com vendas reais, que dependem de E4 e E6.

- **E9.1 — Configurar e publicar identidade e conteúdo** (Backoffice/CMS + API + Android) · **Pendente definição**
  - Pronto: nada ainda.
  - Falta: Desenho da tela; verificar edição, rascunho, publicação e aplicação no app da loja.

- **E9.2 — Isolar administração e auditar publicação** (Backoffice/CMS + API) · **Pendente definição**
  - Pronto: Consulta de auditoria no [backend][BG]. A tela do backoffice foi [retirada por enquanto][BO8].
  - Falta: Verificar o isolamento de dados, imagens e configurações e a auditoria de cada publicação por autor, condomínio e versão.

- **E9.3 — Gerenciar unidades** (Backoffice + API) · **Em andamento**
  - Pronto: Endereço, situação, atributo de totem e QR de entrada no [backoffice][BO5].
  - Falta: Validar que o QR anterior deixa de valer e que uma unidade com moradores só é desativada.

## Como manter esta lista

- **Um item por tarefa, com uma linha em branco entre eles.** Assim, dois pull requests que mudam tarefas diferentes não entram em conflito. Não volte ao formato de tabela nem acrescente contagens ou data de atualização, porque todo trabalho mudaria as mesmas linhas.
- **Tarefa nova:** coloque logo depois da última da mesma série (DS, INT ou BO), antes do título seguinte, e confira nos pull requests abertos se o número já foi usado.
- **Link novo:** escreva o endereço no próprio item, sem acrescentar referências no fim do arquivo.
- **Ao iniciar:** marque o item como **Em andamento** e informe a plataforma.
- **Pendente** é o que já pode começar. **Pendente definição** depende de uma decisão, que deve estar escrita no item.
- **Ao terminar:** atualize o item, com data e link para o registro da plataforma. Código, validação e limites ficam no registro, não aqui.
- **Concluída** exige todos os critérios e validações da tarefa. Uma história só é concluída com o aceite completo, incluindo integrações. Entrega parcial mantém a pendência no item.
- **Subtarefas** usam o ID da história como prefixo.

## Fontes e limites

- As linhas do Android vêm da leitura do código em `b409e4b` (13/12) e dos registros posteriores. As do backoffice foram revistas em 27/12, lendo a pertin-backend em `0fc13c9` e o backoffice em `fbe7a5a`, sem executar os dois juntos.
- O backend, o [PDV](https://en.wikipedia.org/wiki/Point_of_sale) e a produção não passaram por auditoria completa. As pendências de integração precisam ser alinhadas com os responsáveis.
- No app, DEV usa a [API](https://pt.wikipedia.org/wiki/Interface_de_programação_de_aplicações) remota de desenvolvimento, cujo endereço é segredo e fica em `local.properties`, fora do Git, ou a local com `pertin.api.local=true`. HOMOLOG e PROD usam a local nos builds `debug` até terem um backend remoto. O modo de demonstração usa `-Ppertin.auth.demo=true`. O backoffice usa a API simulada por padrão e a pertin-backend com `PERTIN_API=backend`.
- O [resumo de testes do protótipo][T] é histórico; para os 44 componentes, use o [registro de 13/12][H]. As comparações das [PoCs](https://pt.wikipedia.org/wiki/Prova_de_conceito) web estão no [repositório do backoffice][B].
- Uma nota antiga, só no histórico git (`8438691`), punha cartão no [MVP](https://pt.wikipedia.org/wiki/Produto_viável_mínimo) 2. Ela foi superada: a recarga por cartão está na [V1](epics.md#carteira-na-v1).
- Esta lista não é um planejamento de sprint e não concede PASS à prontidão integrada.

[A]: https://github.com/victorers1/pertin-android/blob/b409e4b7ecac0df4ef21ddc634acfeb9fa7f0462/app/src/main/java/com/app/pertin/AppDependencies.kt
[B]: https://github.com/victorers1/pertin-backoffice/blob/2b8b13adbdf087b6587df22c03fa10c92c40a0e1/pocs/COMPARACAO.md
[CA]: architecture/architecture-Pertin-2026-11-28/compra-app.md
[CS]: platforms/android/implementation-artifacts/2026-12-27-compra-com-saldo.md
[D]: design-system/CHANGELOG.md
[F]: https://github.com/victorers1/pertin-android/blob/b409e4b7ecac0df4ef21ddc634acfeb9fa7f0462/app/src/main/java/com/app/pertin/feature/storeactions/presentation/StoreReportScreen.kt
[H]: platforms/android/implementation-artifacts/2026-12-13-componentes-handoff.md
[G]: platforms/backoffice/implementation-artifacts/2026-12-19-decisoes-acesso-contas.md
[BO3]: historico/2026-12-19-telas-backoffice-tres-frameworks.md
[BO4]: historico/2026-12-19-integracao-backend-pocs.md
[BO5]: platforms/backoffice/implementation-artifacts/2026-12-27-react-router-definitivo.md
[BO6]: platforms/backoffice/implementation-artifacts/2026-12-27-telas-sem-desenho.md
[BO7]: platforms/backoffice/implementation-artifacts/2026-12-29-endpoints-restantes.md
[BO8]: platforms/backoffice/implementation-artifacts/2026-12-29-escopo-telas-avisos-conteudo.md
[BG]: https://github.com/EricksonMoura45/pertin-backend/blob/0fc13c9548a126b4770d06f9d2a0a7e254da5a3d/docs/backoffice-integration.md
[I]: platforms/android/implementation-artifacts/2026-12-15-integracao-backend.md
[I2]: platforms/android/implementation-artifacts/2026-12-27-telas-restantes.md
[L]: https://github.com/victorers1/pertin-android/blob/b409e4b7ecac0df4ef21ddc634acfeb9fa7f0462/app/src/main/java/com/app/pertin/feature/login/presentation/AuthFlowViewModel.kt
[N]: https://github.com/victorers1/pertin-android/blob/b409e4b7ecac0df4ef21ddc634acfeb9fa7f0462/app/src/main/java/com/app/pertin/navigation/AppDashboard.kt#L119
[P]: https://github.com/victorers1/pertin-android/tree/b409e4b7ecac0df4ef21ddc634acfeb9fa7f0462/app/src/main/java/com/app/pertin/feature/history/presentation
[RS]: platforms/android/implementation-artifacts/2026-12-27-responsividade.md
[S]: https://github.com/victorers1/pertin-android/blob/b409e4b7ecac0df4ef21ddc634acfeb9fa7f0462/app/src/main/java/com/app/pertin/ui/pertin/PertinSurfaces.kt
[T]: platforms/android/implementation-artifacts/tests/test-summary.md
[W]: https://github.com/victorers1/pertin-android/tree/b409e4b7ecac0df4ef21ddc634acfeb9fa7f0462/app/src/main/java/com/app/pertin/feature/wallet
[WT]: https://github.com/victorers1/pertin-android/blob/b409e4b7ecac0df4ef21ddc634acfeb9fa7f0462/app/src/androidTest/java/com/app/pertin/WalletE2ETest.kt
