---
status: approved
approvedOn: 2026-12-01
stepsCompleted: [1, 2, 3]
inputDocuments:
  - prds/prd-Pertin-2026-10-28/prd.md
  - prds/prd-Pertin-2026-10-28/addendum.md
  - architecture/architecture-Pertin-2026-11-28/ARCHITECTURE-SPINE.md
  - architecture/architecture-Pertin-2026-11-28/stack-tecnica.md
  - architecture/architecture-Pertin-2026-11-28/acesso-backoffice.md
  - architecture/architecture-Pertin-2026-11-28/carrinho-pdv.md
  - architecture/architecture-Pertin-2026-11-28/hospedagem.md
  - architecture/architecture-Pertin-2026-11-28/monitoramento.md
  - design-system/DESIGN.md
  - ux-designs/ux-Pertin-2026-11-05/EXPERIENCE.md
scopeDecisions:
  - "QR impresso e fixo por porta, compra virtual sem foto ou prova de presença e escolha de provedor de pagamento por menor custo efetivo entre os compatíveis."
  - "2026-12-01 — O PRD final prevalece. A V1 inclui compra virtual durante a visita à quitanda e compra no PDV."
  - "2026-12-01 — Carteira, recargas e cartões incluídos na V1 pelo responsável pelo produto."
  - "2026-12-13 — Arquitetura existente do backend adotada; catálogo pode mostrar estoque; CPF informado no totem vincula a compra ao morador (RDY-01 a RDY-03)."
architectureReviewedOn: 2026-12-13

---

# Pertin — preparação dos épicos e histórias

Inventário inicial da V1 para os três produtos integrados: app do morador, PDV físico e backoffice. Os identificadores FR vêm do PRD. As referências CAR registram capacidades de carteira confirmadas para a V1 durante o planejamento. O protótipo Android fornece evidências de UI e testes, inclusive do Scan de entrada. A integração de produção deve ser verificada separadamente para cada história.

**Consulta rápida:** [Andamento das tasks](#andamento-das-tasks) · [Tarefas de apoio](#tarefas-de-apoio-e-design-system) · [Pendências por história](#histórias-da-v1) · [Decisões e bloqueios](#decisões-e-bloqueios-conhecidos) · [Critérios de aceite](#histórias-de-usuário).

## Requisitos funcionais

| ID do PRD | Capacidade |
|---|---|
| FR-4.0.1 | Exigir conta e cadastrar o morador associado a condomínio e loja. |
| FR-4.0.2 | Permitir perfil, catálogo e FAQ durante a análise e restringir entrada e compra conforme a elegibilidade. |
| FR-4.0.3 | Permitir ao administrador do condomínio aprovar cadastro e liberar o acesso do morador. |
| FR-4.0.4 | Solicitar exclusão no app, desativar a conta, permitir reversão durante 15 dias e concluir eliminação conforme a política de retenção. |
| FR-4.0.5 | Apresentar boas-vindas com entrada e criação de conta. |
| FR-4.0.6 | Autenticar por e-mail e senha numérica no app. |
| FR-4.0.7 | Lembrar o e-mail e permitir troca de conta. |
| FR-4.0.8 | Enviar recuperação de senha ao e-mail cadastrado. |
| FR-4.0.9 | Autenticar a Equipe Pertin e os administradores do condomínio no backoffice e restringir operações pelo papel e pelos vínculos. |
| FR-4.1.1 | Consultar produtos e preços publicados da loja associada. |
| FR-4.1.2 | Publicar catálogo e preços e disponibilizar as mudanças aos clientes. |
| FR-4.1.4 | Consultar FAQ do condomínio, mantida pelo administrador do condomínio. |
| FR-4.2.1 | Autorizar entrada por QR de morador aprovado e registrar visita identificada. Rejeitar QR inválido, desativado ou de outra loja. |
| FR-4.2.2 | Permitir compra no PDV mesmo quando a pessoa entrou com a porta aberta e sem leitura do QR. |
| FR-4.2.3 | Permitir saída pelo botão físico. |
| FR-4.2.4 | Preservar registros de visita mesmo sem compra. |
| FR-4.3.1 | Iniciar sessão física quando o PDV aceita a primeira leitura de código de barras. |
| FR-4.3.2 | Registrar itens e quantidades no PDV e apresentar o total para revisão. |
| FR-4.3.3 | Finalizar no PDV e pagar pelo Pix da maquineta acoplada. |
| FR-4.3.4 | Disponibilizar comprovante da compra concluída. |
| FR-4.3.5 | Vincular a compra à conta pelo CPF informado no totem e confirmar o pagamento pelo Pix do pedido. Encaminhar casos sem vínculo seguro à revisão operacional. |
| FR-4.3.6 | Ativar e revogar o PDV por loja e equipamento. |
| FR-4.3.7 | Ler produtos e montar, revisar ou cancelar o pedido durante a visita pelo app. |
| FR-4.3.8 | Pagar o pedido presencial pelo app usando saldo ou Pix e compartilhar o comprovante após confirmação. |
| FR-4.4.1 | Consultar compras próprias e detalhes no app, com filtros Pelo app e No totem. |
| FR-4.4.2 | Consultar transações das lojas autorizadas no backoffice. |
| FR-4.4.3 | Atribuir e corrigir dados permitidos de compras no backoffice com evidência e auditoria. |
| FR-4.4.5 | Permitir relato sobre compra própria e acompanhamento operacional. |
| FR-4.5.1 | Criar incidentes para revisão operacional. |
| FR-4.5.3 | Reservar à revisão humana decisões sobre incidentes. |
| FR-4.5.4 | Comparar manualmente registros de compra com imagens quando houver divergência. |
| FR-4.7.1 | Enviar sugestão de produto à loja vinculada. |
| FR-4.7.2 | Avisar sobre produto em falta por item conhecido ou descrição livre. |
| FR-4.7.3 | Organizar sugestões e avisos por loja e registrar a triagem do administrador do condomínio. |
| FR-4.8.1 | Configurar e publicar visual e conteúdo white-label por condomínio em um CMS compartilhado. |
| FR-4.8.4 | Isolar dados e permissões por condomínio. |
| FR-4.8.5 | Auditar mudanças e publicações do CMS e preservar histórico de versões. |
| FR-4.9.1 | Mostrar o painel de Início do backoffice, com indicadores por período e escopo, vindos do backend. |
| FR-4.9.2 | Cadastrar e manter unidades, incluindo o atributo de totem e o QR de entrada. |

### Carteira na V1

| ID | Capacidade confirmada |
|---|---|
| CAR-01 | Consultar saldo disponível e movimentações da própria carteira. |
| CAR-02 | Recarregar o saldo por Pix. |
| CAR-03 | Adicionar e remover cartões e optar por salvar um cartão para outras recargas. |
| CAR-04 | Recarregar por cartão novo ou salvo e acompanhar o resultado. |

A decomposição em Pix e cartão segue o [fluxo da Carteira no Figma](https://www.figma.com/design/svGQ446cdtfqAZNOAlzWGX/Pertin---Projeto?node-id=103-1673) e o protótipo Android.

## Requisitos não funcionais

- **RNF-01 — Testabilidade e diagnóstico.** Isolar regras de negócio e cálculos monetários, injetar adaptadores substituíveis e controlar a verbosidade de logs por ambiente. Remover credenciais, tokens e dados sensíveis dos logs.
- **RNF-02 — Acessibilidade e adaptação.** Aplicar WCAG 2.2 AA na web e critérios aplicáveis às interfaces nativas. Considerar critérios AAA aplicáveis nos fluxos financeiros críticos quando viáveis. Validar teclado, foco, leitor de tela, contraste, alvos de toque, escala de fonte e redimensionamento.
- **RNF-03 — Integridade financeira, segurança e isolamento.** Usar centavos inteiros no BRL, transações ACID e processamento idempotente. Autorizar cada operação no servidor; aplicar escopo por loja/conta, FKs compostas, privilégios mínimos por tabela e testes de isolamento no MySQL. Validar entradas, proteger dados e auditar ações relevantes.
- **RNF-04 — Compatibilidade e publicações.** Usar API REST versionada e clientes com versão independente. Verificar contratos no CI, ativar funcionalidades conforme capacidades do backend e suportar a transição entre versões maiores. Exibir atualização obrigatória ao retirar o contrato antigo.
- **RNF-05 — Qualidade e desempenho.** Medir carregamento e interação em dispositivos e condições de rede representativos. Definir orçamentos com base nas medições e usar bibliotecas estáveis suportadas.
- **RNF-06 — Monitoramento.** Registrar eventos persistentes e exibir saúde dos serviços, último contato de PDVs e revisões pendentes. Alertar sobre indisponibilidade, falhas de backup e cobranças Pix atrasadas. Publicar status externo.

## Requisitos de arquitetura

- Organizar o backend como monólito modular TypeScript/Fastify, com Zod, MySQL e migrações SQL pelo Drizzle. Preservar domínio e aplicação independentes dos adaptadores HTTP e de banco. Usar Android nativo em base compartilhada para as variantes de produto e React/TypeScript para o backoffice web.
- Publicar OpenAPI por versão maior. Gerar clientes Kotlin e TypeScript a partir de uma revisão fixa. Nas alterações incompatíveis, manter o contrato anterior por um mês após o app compatível chegar à loja.
- Aplicar os filtros de escopo autorizados e as permissões vigentes em cada operação. A credencial da API recebe somente os privilégios DML previstos por tabela; migrações e administração usam credenciais próprias. Testar acesso entre lojas e contas no MySQL real. Separar credenciais por ambiente, usar dados fictícios ou anonimizados em homologação e testar restauração isolada. Após restaurar produção, reconciliar o Pix antes de reativar cobranças.
- Usar contas individuais de Equipe Pertin e de administrador do condomínio, convite por e-mail para definir a própria senha, redefinição por link, permissões vigentes por loja e revogação de sessões. Auditar administração e preservar ao menos uma conta ativa da Equipe Pertin.
- Vincular a ativação de uso único a tablet e loja. Persistir localmente o carrinho e a revisão antes de exibir a alteração. Recuperar após reinício, sincronizar a última revisão e lidar com repetições, mensagens fora de ordem, cancelamento e inatividade.
- Finalizar a revisão exibida no PDV. Pedir nova confirmação se o total mudar e recuperar pedido e cobrança após falha ou perda de resposta. Preservar os valores e itens do pedido finalizado e separar confirmação financeira de atribuição.
- O [registro de hospedagem](architecture/architecture-Pertin-2026-11-28/hospedagem.md) define o Google Cloud (Cloud Run e Cloud SQL para MySQL) como hospedagem de produção desde 21/12; a proposta AWS do backend não foi adotada. Dimensionamento, metas de recuperação, retenção e provedor de e-mail dependem da preparação da infraestrutura. Em 27/12, o responsável pelo produto adiou essa contratação: enquanto não houver clientes, o Pertin usa um servidor próprio, preparado pelo desenvolvedor do backend.

## Requisitos de UX

- **UX-01 — Referência visual.** Consultar o [design system oficial](design-system/README.md) e o [contrato visual](design-system/DESIGN.md) antes de implementar UI. Aplicar tokens semânticos, tipografia, ícones e componentes do Pertin em ambos os temas.
- **UX-02 — Janelas.** Usar classes oficiais do Android e insets. Manter controles fora de dobradiças e preservar etapas, formulários, filtros, seleção e rolagem. Priorizar conteúdo essencial em áreas compactas e validar uma janela compacta e outra expandida.
- **UX-03 — Assets.** Dimensionar, comprimir, deduplicar e decodificar imagens conforme área útil e densidade. Preservar recorte e nitidez.
- **UX-04 — Entrada na conta.** Expor a troca de e-mail lembrado, estados de PIN e biometria compatível após autenticação com senha. Mostrar termos e privacidade por abas com carregamento, fallback e nova tentativa.
- **UX-05 — Scan.** Pedir câmera no contexto, mostrar orientação do QR, indicar registro em andamento e distinguir sucesso, código desconhecido ou desativado, loja incorreta, falha, permissão negada e conta pendente. Após a entrada registrada ou pela opção **A porta está aberta**, abrir o leitor de produtos do app com o pedido vazio.
- **UX-06 — Catálogo e suporte.** Mostrar categorias, busca, estado vazio, sugestão e aviso de falta. Manter FAQ pesquisável com acordeões e notificações com estado de leitura e destino correspondente.
- **UX-07 — Compras e atendimento.** Mostrar histórico, detalhe e relato conforme a compra. Distinguir espera, confirmação, expiração, recusa e duplicidade do Pix nos pontos aplicáveis do PDV.
- **UX-08 — Estados e acessibilidade.** Indicar carregamento, vazio, sucesso e erro por texto e semântica. Bloquear envios repetidos em andamento e preservar dados válidos. Validar leitor de tela, teclado, contraste e texto ampliado.
- **UX-09 — Perfil e confirmação.** Exibir estados de análise, edição, troca de senha, confirmação de saída e exclusão. No tutorial, preservar indicação de progresso e opção de pular conforme a referência quando essa jornada for priorizada.

## Limites e decisões para revisar no detalhamento

- **Escopo confirmado.** O PRD final prevalece. A V1 inclui a compra virtual no app durante a visita à quitanda (FR-4.3.7 e FR-4.3.8) e a compra no PDV. A compra remota e o início de pedido pelo catálogo ficam fora do escopo.
- A carteira foi confirmada para a V1. Cartão é meio de **recarga**. O checkout presencial do app descrito no PRD usa saldo ou Pix. A compra no PDV usa Pix na maquineta.
- O crédito de saldo exige confirmação do provedor. RDY-05 define limites de recarga, devolução e tratamento de saldo residual. A escolha do provedor, a tokenização e a homologação permanecem em RDY-06. Os valores e cartões simulados no protótipo servem para testar a UI.
- O QR da porta é fixo e impresso. Ainda faltam definir seu formato, a interface com a fechadura instalada e os contratos de conciliação do Pix. Isso afeta a preparação de histórias integradas, inclusive de um Scan que já tem UI e testes com repositório local.
- O nível de acessibilidade requerido para cada fluxo deve ser alinhado entre o PRD e a meta mais ampla descrita em UX. Preserve as exigências aplicáveis do PRD ao escrever os critérios até que essa diferença seja resolvida.

## Épicos propostos e mapa de cobertura

A ordem abaixo é uma proposta de entrega por valor. Os RNFs e requisitos de UX se aplicam conforme o fluxo e devem aparecer nos critérios das histórias correspondentes.

| Épico | Resultado para o usuário | Requisitos |
|---|---|---|
| E1 — Conta do morador e aprovação | O morador consegue criar conta, acompanhar a análise e gerenciar o acesso. O administrador do condomínio autorizado decide a aprovação. | FR-4.0.1 a FR-4.0.9 |
| E2 — Consulta à quitanda | O morador encontra produtos, preços e respostas da loja associada. | FR-4.1.1, FR-4.1.2, FR-4.1.4 |
| E3 — Acesso e visita | O morador aprovado registra a entrada por QR, pode entrar pela porta aberta e sai pelo botão físico. | FR-4.2.1 a FR-4.2.4 |
| E4 — Compra no PDV | O morador passa produtos, revisa o pedido, paga por Pix na maquineta e recebe o comprovante quando a compra é atribuída. | FR-4.3.1 a FR-4.3.6 |
| E5 — Carteira e recargas | O morador consulta saldo e movimentações, gerencia cartões e adiciona crédito por Pix ou cartão. | CAR-01 a CAR-04 |
| E6 — Compra presencial pelo app | O morador monta o pedido durante a visita, paga por saldo ou Pix e recebe o comprovante. | FR-4.3.7, FR-4.3.8 |
| E7 — Histórico e atendimento | O morador acompanha compras por canal e relata problemas. O administrador do condomínio consulta e corrige atribuições autorizadas. | FR-4.4.1, FR-4.4.2, FR-4.4.3, FR-4.4.5 |
| E8 — Operação da loja | O administrador do condomínio acompanha o painel, as sugestões, os avisos de falta e os incidentes nas lojas autorizadas. | FR-4.5.1, FR-4.5.3, FR-4.5.4, FR-4.7.1 a FR-4.7.3, FR-4.9.1 |
| E9 — Publicação por condomínio | O administrador do condomínio publica identidade e conteúdo do próprio ambiente e consulta o histórico dessas mudanças. | FR-4.8.1, FR-4.8.4, FR-4.8.5, FR-4.9.2 |

## Andamento das tasks

Atualizado em **2026-12-27**. Esta é a lista única de consulta do andamento de Android, backoffice e dependências da V1. Os critérios de aceite estão nas [histórias de usuário](#histórias-de-usuário). Os detalhes e evidências de execução ficam em `platforms/<plataforma>/implementation-artifacts/`.

**Resumo.** Das 36 histórias, 14 estão em andamento, 2 estão pendentes e 20 estão pendentes de definição. As nove tarefas DS-01 a DS-06 e DS-09 a DS-11 estão concluídas no escopo de UI. DS-07 está em andamento e DS-08 está pendente. Dos 11 itens de decisões e bloqueios, RDY-01 a RDY-05 estão concluídos no escopo documental e RDY-06 tem contratos internos definidos. RDY-09 está definido e a RDY-11 tem o framework web escolhido. O restante de RDY-06 e RDY-11 e RDY-07, RDY-08 e RDY-10 seguem abertos. [Decisões e bloqueios](#decisões-e-bloqueios-conhecidos)

Não foi feita uma auditoria completa do backend, do PDV ou de produção. As pendências de integração abaixo precisam de alinhamento com seus responsáveis; o trabalho de implementação local está restrito a Android e backoffice.

### Tarefas de apoio e design system

Os IDs `DS-*` identificam tarefas locais desta lista e não substituem os IDs das histórias.

| ID | Tarefa / plataforma | Estado | Evidência ou trabalho restante |
| --- | --- | --- | --- |
| DS-01 | CardBrand — Android | **Concluída** | Componente, previews, uso na carteira e nas opções de recarga; medição ajustada para fonte a 200%. [Entrega e validação][H]. Apoia E5.3/E5.4. |
| DS-02 | CategoryItem — Android | **Concluída** | Componente e uso nas categorias do catálogo, contagem com plural e ação na linha. [Entrega e validação][H]. Apoia E2.1. |
| DS-03 | CalloutCard — Android | **Concluída** | Componente e uso no convite à sugestão do catálogo. [Entrega e validação][H]. Apoia E2.1/E8.1. |
| DS-04 | PageIndicator — Android | **Concluída** | Componente acessível, demonstração e fallback textual; showcase ampliado para 44 componentes. [Entrega e validação][H]. Não inclui implementação do tutorial. |
| DS-05 | Ajustar OptionCard/PaymentOption — Android | **Concluída** | 27/12: título 500/700, borda de 2 dp na cor `primary` e sem radio visual, com a semântica de escolha única. Usado no pagamento e na recarga. [Entrega e validação][CS]. |
| DS-06 | Ações destrutivas — Android | **Concluída** | 27/12: tom `danger` no IconButton e lixeira no QuantityStepper com uma unidade, com rótulos que citam o produto. [Entrega e validação][CS]. |
| DS-07 | Truncamento de nomes de produtos — Android | **Em andamento** | 27/12: CartItem com uma linha, reticências e nome completo acessível [CS][CS]. Falta aplicar em ProductCard. [Contrato e diferenças][D]; [superfícies atuais][S]. |
| DS-08 | Completar validação adaptável dos novos componentes — Android | **Pendente** | A entrega já tem previews e teste com fonte a 200%; faltam a matriz completa de limites de largura e transições de dobrável, conforme os [limites da execução][H]. |
| DS-09 | Respeitar barras do sistema e ampliar respiro superior — Android | **Concluída** | Insets reais e 16 dp de respiro superior; painel de Welcome/Login protegido e rolagem conjunta em altura compacta; status bar transparente. Compilação, 12 testes unitários, três instrumentados e matriz com fonte a 200% passaram. [Registro e evidências](platforms/android/implementation-artifacts/2026-12-13-barras-do-sistema.md). |
| DS-10 | Corrigir cantos e saída dos bottom sheets — Android | **Concluída** | Base compartilhada com cantos inferiores retos e saída animada antes do fechamento; repetição da ação bloqueada durante a animação. Compilação, 12 testes unitários e sete instrumentados passaram. [Registro e evidências](platforms/android/implementation-artifacts/2026-12-13-bottom-sheets.md). |
| DS-11 | Acrescentar margens laterais aos avisos modais — Android | **Concluída** | Margem externa mínima de 16 dp por lado, respeitando a janela e os insets, com limites máximos anteriores preservados. Compilação, 12 testes unitários e suíte de três instrumentados passaram em janela compacta e grande. Checagem final de fonte a 200% passou somente na janela grande; repetição compacta e restauração final do emulador não autorizadas. [Registro, evidências e pendência do ambiente](platforms/android/implementation-artifacts/2026-12-13-margens-avisos.md). |
| INT-01 | Integrar as telas do morador à API — Android | **Concluída** | 15/12: login, cadastro, perfil e exclusão, FAQ, catálogo, compras, relatos, notificações, entrada por QR e carteira consomem a API local. Também foram corrigidos os POST/DELETE sem corpo e a confirmação do Pix por consulta à carteira. `RemoteScreensTest` (2 testes) passou no emulador contra uma API descartável. [Registro, validação e limites][I]. Não conclui histórias: faltam provedor real, push, controladora e as definições RDY de cada linha. |
| INT-02 | Criar as telas do morador que faltavam e integrá-las à API — Android | **Em andamento** | 27/12: nova senha e convite por link, histórico, notificações com detalhe, permissão, tutorial e erros gerais implementados e em revisão no [pertin-android#3](https://github.com/victorers1/pertin-android/pull/3). Falta testar em emulador ou aparelho. [Levantamento, validação e necessidades para o backend][I2]. Não conclui histórias. |

**Próxima tarefa local sugerida: DS-07, restante.** Falta aplicar o truncamento em ProductCard. O contrato visual já está definido e a alteração não depende de provedor ou hardware. É uma sugestão de sequência, não uma sprint aprovada. Para uma história funcional, selecione explicitamente seu ID e o escopo de plataforma antes de iniciar.

### Tarefas do backoffice

| ID | Tarefa / plataforma | Estado | Evidência ou trabalho restante |
| --- | --- | --- | --- |
| BO-01 | Completar as telas da PoC TanStack — Backoffice | **Substituída** | 19/12: substituída pela BO-03, que removeu este código das PoCs. Registro original: 14 áreas operacionais adicionadas às dez rotas existentes, com ações locais, persistência por usuário/loja e navegação adaptada. Build/TypeScript e conferência focada no navegador aprovados. [Entrega, decisões e limites](platforms/backoffice/implementation-artifacts/2026-12-13-poc-tanstack-completa.md). Escopo de PoC; não conclui histórias integradas. |
| BO-02 | Alinhar o design do backoffice às decisões de acesso e contas — Design | **Pendente** | 19/12: ajustar o artefato do designer (CPF mascarado, convite e redefinição, Equipe Pertin × administrador do condomínio, contas gerenciadas pela Equipe Pertin, ações de exclusão e reativação com a origem da exclusão, sugestões sem tipo, rótulo do Totem, nome administrador do condomínio no lugar de "administrador do condomínio"). Segunda rodada em 19/12. [Lista de ajustes e decisões abertas][G]. Não altera `pertin-design` nem o backend. |
| BO-03 | Implementar as telas do design nas três PoCs (Equipe Pertin e administrador do condomínio) — Backoffice | **Concluída** | 19/12: logins separados, Início, Moradores, Estoque, Unidades, Sugestões e Usuários em TanStack Start, Next.js e React Router, aplicando as decisões de acesso e contas. Typecheck, builds, 8 testes da API, 6 cenários Playwright e capturas claro/escuro/celular passaram. [Entrega, validação e necessidades de integração][BO3]. Escopo de PoC; não conclui histórias integradas nem a BO-02. |
| BO-04 | Integrar as telas das três PoCs à pertin-backend — Backoffice | **Concluída** | 19/12: com `PERTIN_API=backend`, logins, sessão por refresh em cookie, primeiro acesso com senha temporária, Início, Moradores (aprovar/recusar), Estoque, Unidades (com QR), Sugestões e Usuários usam os endpoints prontos; o que ainda não tem endpoint é simulado no navegador, com latência e a rota proposta registrada no console, para as telas ficarem completas. Navegador nos três frameworks e escritas reversíveis passaram contra o backend local; typecheck, build e Playwright no modo demonstração passaram. [Mapeamento, validação e necessidades de integração][BO4]. 23/12: convite por e-mail, unidades, moradores e painel passaram a vir do backend; só a foto do produto segue simulada. Escopo de PoC; não conclui histórias integradas. |
| BO-05 | Tornar o React Router o projeto definitivo — Backoffice | **Concluída** | 27/12: framework escolhido; TanStack Start e Next.js removidos no [PR 2](https://github.com/victorers1/pertin-backoffice/pull/2), mesclado em 27/12 (`4a4f2d3`). Typecheck, build, 8 testes da API simulada e 2 fluxos Playwright passaram. [Decisão, validação e pendências][BO5]. Não conclui histórias integradas. |
| BO-06 | Criar as telas que faltavam e o backend já atende — Backoffice | **Em andamento** | 27/12: compras, relatos, entradas, avisos, conteúdo do app, auditoria, permissões por conta e movimentações de estoque no [PR 3](https://github.com/victorers1/pertin-backoffice/pull/3), em revisão. Sem desenho do designer: falta a revisão de design. Typecheck, builds, 15 testes da API simulada, 4 fluxos Playwright e conferência no navegador contra a API local passaram. [Levantamento, entrega e pendências][BO6]. Não conclui histórias integradas. |

### Histórias da V1

A evidência de protótipo Android é identificada por [A][A], os registros históricos de execução por [T][T], os novos componentes por [H][H] e as PoCs web por [B][B], o backoffice atual por [BO5][BO5] e o contrato do backend para o backoffice por [BG][BG]. Cada linha informa o que ainda falta para avaliar a história completa. Os critérios detalhados permanecem nos [épicos](#histórias-de-usuário). A implementação web usa React Router em modo SPA (RDY-11). Uma história com telas e API integradas continua em andamento até a validação de ponta a ponta.

| História | Plataforma envolvida | Estado | Evidência disponível / próxima pendência |
| --- | --- | --- | --- |
| E1.1 — Criar conta e acompanhar análise | Android + API | **Em andamento** | Cadastro e estado pendente no protótipo [A][A]/[T][T]. Validar vínculo real e restrições de entrada/compra no servidor. API local integrada (cadastro e estado pendente) [I][I]. |
| E1.2 — Entrar com PIN e lembrar e-mail | Android + API | **Pendente definição** | Login, troca de conta e persistência local no protótipo [A][A]/[T][T]. Reconciliar lembrança/biometria (RDY-07) e validar autenticação real. API local integrada (login por PIN) [I][I]. |
| E1.3 — Recuperar senha | Android + API/e-mail | **Pendente definição** | Solicitação e confirmação visível no [fluxo Android][L]. Detalhar a redefinição, validade e uso do link (RDY-08); validar envio e tratamento uniforme das contas. API local integrada (pedido do link) [I][I]. Criação da nova senha pelo link e convite do morador integrados em 27/12 [I2][I2]; faltam o domínio dos links e o e-mail real. |
| E1.4 — Provisionar conta e permissões do administrador do condomínio | Backoffice + API | **Em andamento** | Contas de Equipe Pertin e de administrador do condomínio, convite por e-mail e redefinição por link, sem senha temporária, decididos em 19/12 [G][G] e entregues no backend em 22/12 [BG][BG] e no backoffice em 23/12 [BO5][BO5]. Falta o provedor de e-mail, confirmar o perfil padrão de permissões e o papel de desenvolvedor e validar revogação, autorização e auditoria de ponta a ponta. |
| E1.5 — Garantir continuidade do acesso administrativo | API + operação | **Pendente** | O backend tem convite para a primeira conta, recuperação auditada por script e recusa desativar ou remover a última conta ativa da Equipe Pertin [BG][BG]. Falta comprovar os três critérios em um ambiente gerenciado, com e-mail real [G][G]. |
| E1.6 — Decidir uma solicitação de cadastro | Backoffice + API + Android | **Em andamento** | Fila, aprovação e recusa com motivo, com CPF mascarado, no backoffice integrado ao backend [BO5][BO5]. Validar de ponta a ponta a atualização do acesso no app e o isolamento por loja; depende do acesso operacional de E1.4 [G][G]. |
| E1.7 — Solicitar ou cancelar a exclusão da conta | Android + backoffice + API | **Pendente definição** | Fluxo de exclusão e simulação de carência no app [A][A]/[T][T]. Validar carência, aviso e baixa única do saldo residual na exclusão definitiva, eliminação e retenção. A aplicação da política à carteira real depende de RDY-06. API local integrada (exclusão e cancelamento) [I][I]. Decidido em 19/12: a equipe também exclui e reativa (Equipe Pertin e administrador do condomínio autorizado) contas pelo backoffice, e o morador só reverte a exclusão que ele mesmo iniciou [G][G]. Desde 22/12 o backend guarda a origem da exclusão e recusa o login quando a equipe excluiu [BG][BG], e o backoffice exclui e reativa por ele [BO5][BO5]. O app não muda. |
| E2.1 — Consultar catálogo e preços da loja | Android + API | **Em andamento** | Catálogo, categorias, busca e estados de UI [A][A]/[T][T]/[H][H]. Exibição de estoque autorizada (RDY-02 concluído); validar dados e versão publicada da loja no backend real. API local integrada (catálogo) [I][I]. |
| E2.2 — Publicar catálogo e preços | Backoffice + API | **Em andamento** | Cadastro, preço, quantidade e retirada de produtos no backoffice integrado ao backend [BO5][BO5]. Faltam o envio da foto no backend e a verificação de rascunhos, publicação e isolamento por loja, com resultado consumido pelo app. |
| E2.3 — Consultar e manter perguntas frequentes | Android + backoffice + API | **Pendente definição** | Consulta, busca e acordeões no Android [A][A]/[T][T]. Validar manutenção/publicação pelo administrador do condomínio e aplicar as orientações de identificação no totem, saldo residual e estornos (RDY-03/RDY-05). API local integrada (consulta da FAQ) [I][I]. Manutenção e publicação pela Equipe Pertin no backoffice, em revisão e sem desenho do designer [BO6][BO6]. |
| E2.4 — Acompanhar informações e notificações na Home | Android + API | **Em andamento** | Home, resumos e notificações no protótipo [A][A]/[T][T]. Validar dados reais, estado de leitura e destinos; tutorial na ordem do design e notificações com tipos, por gatilho do backend (RDY-09, decidido em 19/12). API local integrada (notificações e leitura) [I][I]. Tutorial, períodos, detalhe e permissão prontos em 27/12 [I2][I2]; falta o envio de push no backend. |
| E3.1 — Autorizar entrada por QR e registrar a visita | Android + API + controladora | **Pendente definição** | Câmera e resultados simulados com testes históricos [T][T]. A navegação atual leva ao [catálogo][N]. O contrato interno do QR e dos resultados da controladora está definido em RDY-06. Faltam o adaptador do equipamento e a homologação em bancada. API local integrada (envio do QR e resultados) [I][I]. |
| E3.2 — Entrar pela porta já aberta | Android + PDV + API | **Pendente definição** | Ação sem solicitar autorização pelo QR no protótipo [T][T]. Corrigir o destino atual para pedido vazio [N][N]; validar início da sessão física e atribuição pelo CPF informado no totem (RDY-03 concluído; integração em RDY-06). |
| E3.3 — Sair e registrar o encerramento da visita | Controladora + API + operação | **Pendente definição** | RDY-06 define saída local e encerramento por prazo ou evento verificável. Homologar o botão, eventuais sinais do equipamento e o registro operacional de visitas. |
| E4.1 — Ativar e revogar tablet por loja | PDV + backoffice + API | **Pendente definição** | Verificar credencial de ativação de uso único, vínculo tablet/loja e revogação nos contratos/equipamentos reais (RDY-06). |
| E4.2 — Montar e recuperar carrinho físico | PDV + API | **Pendente** | Existe [especificação do carrinho](architecture/architecture-Pertin-2026-11-28/carrinho-pdv.md). Verificar implementação, persistência de revisão, recuperação, reenvio e cancelamento. |
| E4.3 — Finalizar pedido e recuperar Pix na maquineta | PDV + API + terminal/provedor | **Pendente definição** | Homologar revisão de preços, criação única de pedido/cobrança, perda de resposta, expiração e repetição (RDY-06). |
| E4.4 — Atribuir compra física e disponibilizar comprovante | PDV + API + Android/operação | **Pendente definição** | CPF informado no totem definido (RDY-03 concluído). Validar vínculo CPF/conta/pedido, pagamento confirmado, compra paga não atribuída, comprovante e solicitação fiscal; contrato e homologação em RDY-06. |
| E5.1 — Consultar saldo e extrato | Android + API | **Em andamento** | Tela e repositório de demonstração [W][W]; há [testes de carteira][WT] no código. Validar saldo real, autorização por conta, estados desconhecidos e restrição de recarga. API local integrada (saldo e extrato) [I][I]. |
| E5.2 — Adicionar saldo por Pix | Android + API + provedor | **Pendente definição** | QR, cópia, expiração e repetição na demonstração [W][W]/[WT][WT]. Implementar a faixa de recarga definida em RDY-05 e homologar confirmação, recuperação e crédito único em RDY-06. API local integrada (Pix com confirmação por consulta) [I][I]. |
| E5.3 — Gerenciar cartões para recarga | Android + API + provedor | **Pendente definição** | Formulário, cartões fictícios, remoção e CardBrand [W][W]/[WT][WT]/[H][H]. Definir contrato de tokenização com o provedor (RDY-06); falta tokenização homologada e verificação de que dados completos não são persistidos nem registrados. API local integrada (cartões) [I][I]. |
| E5.4 — Adicionar saldo com cartão | Android + API + provedor | **Pendente definição** | Processamento e resultados simulados [W][W]/[WT][WT]/[H][H]. Aplicar recarga em uma parcela e a mesma faixa do Pix, definidas em RDY-05. Homologar autorização, recusa, recuperação e crédito único em RDY-06. API local integrada (recarga com chave idempotente) [I][I]. |
| E6.1 — Montar o pedido pelo app durante a visita | Android + API | **Em andamento** | 27/12: leitor, quantidades, código desconhecido, cancelamento e rascunho de 15 minutos prontos no Android [CS][CS], no modo de demonstração. Faltam as rotas do [contrato proposto][CA] no backend e o teste da câmera em aparelho. |
| E6.2 — Pagar o pedido no app com saldo ou Pix | Android + API + provedor | **Em andamento** | 27/12: pagamento com saldo e recuperação do resultado prontos no Android [CS][CS], no modo de demonstração. Faltam as rotas do [contrato proposto][CA] no backend, o Pix (sem ele, falta de saldo leva à recarga) e a devolução assistida. O provedor depende de RDY-06. |
| E6.3 — Consultar o comprovante da compra pelo app | Android + API | **Em andamento** | 27/12: resumo, comprovante, compartilhamento e orientação de saída prontos no Android [CS][CS]. Validar a inclusão da compra em E7.1 com o backend real. |
| E7.1 — Consultar compras próprias por canal | Android + API | **Em andamento** | Lista, filtros e detalhes no [histórico Android][P], com dados de demonstração [A][A]. Validar filtragem por conta/canal e exclusão de compras pendentes ou não atribuídas. API local integrada (compras recentes) [I][I]. Histórico completo, por mês e com filtros, em 27/12 [I2][I2]. |
| E7.2 — Pesquisar transações por loja | Backoffice + API | **Pendente definição** | O backend já lista compras por loja [BG][BG] e o backoffice tem a tela, em revisão e sem desenho do designer [BO6][BO6]. Verificar busca e filtros operacionais; comprovar recusa de consulta a outra loja no servidor. |
| E7.3 — Corrigir atribuição e dados operacionais da compra | Backoffice + API | **Pendente definição** | Falta o desenho da tela e o contrato da correção. Verificar evidência/motivo da atribuição, auditoria anterior/nova e impossibilidade de alterar itens e valores finalizados. |
| E7.4 — Enviar e acompanhar relato de compra | Android + backoffice + API | **Pendente definição** | Há formulário, envio e indicação de relato no [código Android][F]. Validar autorização por compra, tratamento pelo administrador do condomínio e preservação do registro financeiro; detalhamento pendente em RDY-08. API local integrada (envio e consulta de relato) [I][I]. Fila de tratamento no backoffice, em revisão e sem desenho do designer [BO6][BO6]. |
| E8.1 — Sugerir produto ou avisar falta | Android + backoffice + API | **Pendente definição** | Sugestão coberta pelo protótipo [T][T]; aviso de falta presente no [código Android][F]. Validar recebimento na fila da loja e manutenção do catálogo apenas pelo administrador do condomínio; estoque autorizado (RDY-02 concluído), detalhamento dos avisos em RDY-08. API local integrada (sugestão) [I][I]. |
| E8.2 — Organizar e responder à fila de sugestões | Backoffice + API | **Em andamento** | Fila com não atendidas primeiro [G][G], descarte, reabertura e inclusão no estoque, com aviso a quem sugeriu, no backoffice integrado ao backend [BO5][BO5]. Validar de ponta a ponta o agrupamento de duplicatas, a justificativa e a privacidade dos demais moradores. |
| E8.3 — Abrir e revisar incidentes manualmente | Backoffice + API + operação | **Pendente definição** | Falta o desenho da tela e o contrato de incidentes. Verificar abertura, consulta autorizada de evidências e conclusão humana; preservar ausência de acusação ou suspensão automática. |
| E8.4 — Acompanhar o painel de Início | Backoffice + API | **Em andamento** | Painel do FR-4.9.1 [G][G] entregue no backend em 22/12 [BG][BG] e ligado ao Início do backoffice [BO5][BO5]. Validar as definições de cada indicador com dados reais de venda, que dependem da compra em E4 e E6. |
| E9.1 — Configurar e publicar identidade e conteúdo | Backoffice/CMS + API + Android | **Pendente definição** | Falta o desenho da tela de identidade e conteúdo. Verificar edição, preservação de rascunho, publicação e aplicação do conteúdo correto no app da loja. |
| E9.2 — Isolar administração e auditar publicação | Backoffice/CMS + API | **Pendente definição** | O backend já oferece consulta de auditoria [BG][BG]. Falta o desenho da tela. Verificar isolamento de dados/imagens/configurações e auditoria de cada publicação por autor, condomínio e versão. |
| E9.3 — Gerenciar unidades | Backoffice + API | **Em andamento** | Módulo do FR-4.9.2 [G][G], com endereço, situação, atributo de totem e QR de entrada, integrado ao backend [BO5][BO5]. Validar que o QR anterior deixa de valer e que uma unidade com moradores só é desativada. |

### Decisões e bloqueios conhecidos

Os IDs e o diagnóstico vêm do [relatório de prontidão][R]. Esta lista acompanha suas pendências; não altera requisitos nem reexecuta o gate.

| ID | Estado | O que falta |
| --- | --- | --- |
| RDY-01 | **Concluída** | Arquitetura existente do backend adotada em 13/12 e registrada no PRD: monólito modular TypeScript, Fastify/Zod, Drizzle/mysql2 e MySQL. Hospedagem decidida em 21/12 (Google Cloud); a preparação da infraestrutura continua como pendência própria. [Decisão e limites][R]. |
| RDY-02 | **Concluída** | Exibição de disponibilidade, falta, quantidade e nível de estoque autorizada em 13/12. PRD, EXPERIENCE e E2.1 alinhados; catálogo segue sem compra remota ou reserva. [Decisão][R]. |
| RDY-03 | **Concluída** | CPF informado no totem identifica o morador; Pix confirma o pagamento do pedido. PRD, adendo, UX e histórias alinhados à FAQ do Claude. Contrato técnico e homologação permanecem em RDY-06. [Decisão][R]. |
| RDY-04 | **Concluída** | Rascunho, validade da sessão e recuperação da tentativa reconciliados no planejamento de Android e API. Critérios de E6.1/E6.2 atualizados. Homologação em RDY-06. [Decisão][R]. |
| RDY-05 | **Concluída** | Política de carteira, limites, saldo residual, tratamento de duplicidade e representação monetária definidos para Android, API e atendimento financeiro. Critérios de E1.7/E5/E6.2 atualizados. Contratos e homologação em RDY-06. [Decisão][R]. |
| RDY-06 | **Em andamento** | Contratos internos de Android, API, PDV e backoffice definidos. Pendentes a identificação e a bancada da controladora e da maquineta, cotação e homologação do PSP, revisão integrada do OpenAPI e validação da carteira real. [Entregas de integração](architecture/architecture-Pertin-2026-11-28/integracoes-v1.md#entregas-de-integração-e-homologação) |
| RDY-07 | **Pendente definição** | Unificar lembrança de e-mail, biometria e apresentação do PIN. |
| RDY-08 | **Pendente definição** | Completar aceite da redefinição, relatos, avisos de falta, perfil e preferências. Código de UI existente não resolve sozinho o detalhamento. |
| RDY-09 | **Definido** | 19/12: tutorial na ordem do design; notificações com tipos (compra, catálogo e loja), disparadas por gatilhos do backend; backend considerado sempre disponível, sem mensagem de manutenção por ora. |
| RDY-10 | **Pendente definição** | Definir matriz de acessibilidade e entregas verificáveis de monitoramento, alertas e status externo. |
| RDY-11 | **Em andamento** | Framework web definido em 27/12: React Router em modo SPA [BO5][BO5]. Falta ordenar histórias por dependências e plataforma e depois reavaliar a prontidão da fatia selecionada. |

### Fontes, limites e manutenção

- Consolidação por leitura de documentação e trechos de código em 13/12. A base Android consultada é `b409e4b7ecac0df4ef21ddc634acfeb9fa7f0462`, acrescida das mudanças locais documentadas em [H][H]; a PoC web é `2b8b13adbdf087b6587df22c03fa10c92c40a0e1`. As linhas do backoffice foram revistas em 27/12 por leitura da pertin-backend em `0fc13c9` e do backoffice em `fbe7a5a`, sem executar os dois juntos.
- [T][T] é um registro histórico: nomes de classes e inventário de 40 componentes antecedem a atualização de 13/12. Use [H][H] para a validação recente dos 44 componentes. A existência dos demais testes no código não significa que foram reexecutados nesta consolidação.
- Desde 15/12, o build `debug` do app usa a API local [I][I]; o modo de demonstração [A][A] fica disponível com `-Ppertin.auth.demo=true`. A integração com a API local não comprova aceite no backend de produção. O backoffice usa a API simulada por padrão e a pertin-backend com `PERTIN_API=backend` [BO5][BO5].
- As antigas notas de denúncias fora do MVP e de cartão em MVP 2 foram removidas da árvore e ficam no histórico git (commit `8438691`, em `platforms/android/implementation-artifacts/`). A de cartão foi superada pela inclusão da recarga por cartão na V1 dos [épicos](#carteira-na-v1); não deve ser usada para retirar E5.3/E5.4 desta lista.
- Ao iniciar trabalho, informe o ID e o escopo de plataforma e marque a tarefa como **Em andamento**. Use **Pendente** quando o trabalho puder começar e **Pendente definição** quando uma decisão em aberto impedir o avanço; registre a decisão necessária na própria linha. Ao terminar, atualize a linha existente, registre a data e vincule código/revisão, validação e limites no registro da plataforma. Para subtarefas, use o ID da história como prefixo e preserve o estado de aceite da história completa.
- **Concluída** exige todos os critérios da tarefa e suas validações aplicáveis. Uma história ou épico só muda para concluído após aceite completo, incluindo integrações. Mantenha a pendência explícita quando a entrega for parcial.
- Esta consulta não é um planejamento de sprint: não gera `sprint-status.yaml`, não escolhe fornecedor/framework e não concede PASS ao readiness integrado. Não há percentual global de entrega porque histórias, tarefas de apoio e decisões têm escopos diferentes.

## Status de entrega da V1

O quadro abaixo preserva a revisão histórica dos épicos.

Revisão de 2026-12-03. Um épico recebe **DONE** quando há evidência de que todas as histórias atendem aos critérios de aceite, incluindo as integrações aplicáveis. Os [testes do app Android](platforms/android/implementation-artifacts/tests/test-summary.md) registram a cobertura do protótipo. Nesta revisão, os nove épicos seguem em aberto.

| Épico | Pendência para concluir |
|---|---|
| E1 | Validar o provisionamento e a aprovação no backoffice e o ciclo de exclusão no servidor. |
| E2 | Validar a publicação de catálogo, preços e FAQ pelo administrador do condomínio e a consulta pelo morador da loja vinculada. |
| E3 | Validar autorização e resultado da controladora, abertura do pedido após registro e encerramento por prazo ou evento de saída verificável. |
| E4 | Validar o PDV com ativação por loja, recuperação de carrinho, cobrança na maquineta e conciliação. |
| E5 | Validar recargas com o provedor de pagamentos, incluindo tokenização e crédito único por confirmação. |
| E6 | Validar o fluxo do pedido durante a visita até o pagamento, a conciliação e o comprovante. |
| E7 | Validar a consulta por loja, as correções auditadas de atribuição e o atendimento dos relatos pelo administrador do condomínio. |
| E8 | Validar a fila de sugestões e avisos e a revisão manual de incidentes no backoffice. |
| E9 | Validar a publicação pelo CMS, o isolamento entre condomínios e a auditoria das mudanças. |

## Sequência e critérios transversais

- **Primeira fatia de integração sugerida:** E1.4 e E1.6 habilitam a aprovação de cadastro. E3.1 leva a entrada por QR do Android ao serviço de autorização e registro de visita. A UI e os testes com repositório local são evidência de protótipo. A aceitação de produção exige validação com o controlador da porta.
- E6.1 usa os caminhos de entrada de E3.1 e E3.2. E6.2 usa a carteira de E5 no pagamento com saldo. A compra no PDV tem suas próprias histórias de ativação, pedido e Pix em E4.
- Para histórias com UI, consultar o design system oficial, usar componentes Pertin e validar tema, estados de erro, semântica acessível, fonte ampliada e janelas compactas e expandidas. Fluxos que dependem de postura precisam de teste da transição em dobrável. Aplicar UX-01 a UX-03 e UX-08 e os requisitos de desempenho e acessibilidade do PRD.
- Para histórias integradas, definir contratos versionados, estados de falha e verificação de autorização por conta e loja. Para pagamentos, incluir testes de duplicidade, resultado incerto e conciliação. Aplicar RNF-01, RNF-03, RNF-04 e RNF-06 junto ao fluxo correspondente.
- A preparação da sprint depende dos contratos e validações de cada história. As [propostas para as integrações](research/technical-integracoes-v1-2026-12-01/research.md) registram opções para QR e porta, Pix e cartão, conciliação no PDV e demais decisões operacionais.

## Histórias de usuário

### E1 — Conta do morador e aprovação

#### E1.1 — Criar conta e acompanhar análise

Como novo morador, quero criar minha conta e consultar o que já está disponível para me preparar para usar a quitanda. **FR-4.0.1, FR-4.0.2, FR-4.0.5.**

- **Dado** uma sessão ausente, **quando** abro o app, **então** vejo a marca e as ações Entrar e Ainda não tenho uma conta.
- **Dado** dados válidos e vínculo confirmado com a loja e o condomínio, **quando** concluo o cadastro, **então** minha conta fica pendente de aprovação.
- **Dado** uma conta pendente, **quando** uso o app ou tento iniciar uma compra, **então** posso editar perfil, consultar catálogo e FAQ, e o servidor restringe abertura por QR e início de compra.

#### E1.2 — Entrar com PIN e lembrar e-mail

Como morador cadastrado, quero entrar com meu e-mail e PIN para acessar minha conta com segurança. **FR-4.0.6, FR-4.0.7.**

- **Dado** um e-mail com formato válido, **quando** avanço e digito os seis dígitos, **então** o app inicia a autenticação ao último dígito.
- **Dado** uma credencial incorreta, **quando** tento entrar, **então** vejo um erro genérico, o PIN é limpo e posso corrigir o e-mail.
- **Dado** um e-mail lembrado, **quando** reabro o app, **então** a etapa de PIN identifica a conta e Trocar descarta o e-mail salvo.

#### E1.3 — Recuperar senha

Como morador, quero solicitar a redefinição do meu PIN para recuperar o acesso. **FR-4.0.8.**

- **Dado** a opção de recuperação na etapa de senha, **quando** confirmo um e-mail válido, **então** vejo a confirmação e posso voltar ao PIN.
- **Dado** um e-mail cadastrado ou desconhecido, **quando** solicito recuperação, **então** a resposta visível é igual nos dois casos e o link de redefinição é enviado quando houver conta elegível.

#### E1.4 — Provisionar conta e permissões do administrador do condomínio

Como Equipe Pertin, quero criar contas de administrador do condomínio e da Equipe Pertin e definir suas permissões para delegar a operação por unidade. **FR-4.0.9.**

- **Dado** uma conta criada pela Equipe Pertin, **quando** o convite é enviado, **então** a conta fica "Convite enviado", a pessoa define a própria senha pelo link de uso único e nenhuma senha passa pela equipe do Pertin.
- **Dado** um convite pendente, **quando** a Equipe Pertin reenvia o convite, **então** o link anterior deixa de valer.
- **Dado** um administrador do condomínio, **quando** tenta abrir os módulos de contas, vínculos ou permissões, **então** a UI não os mostra e o servidor rejeita a operação.
- **Dado** uma conta que esqueceu a senha, **quando** pede a redefinição, **então** recebe um link de uso único com a mesma resposta para e-mails conhecidos e desconhecidos.
- **Dado** uma sessão ativa e mudanças de vínculo ou permissão, **quando** o administrador do condomínio faz nova requisição, **então** o servidor aplica as permissões vigentes e rejeita acesso a lojas não autorizadas.
- **Dado** uma redefinição de senha ou desativação, **quando** um token anterior tenta operar, **então** o servidor rejeita o acesso e a renovação; a ação administrativa fica auditada sem segredos.

#### E1.5 — Garantir continuidade do acesso administrativo

Como administrador do Pertin, quero manter e recuperar o acesso administrativo para preservar a operação do backoffice. **FR-4.0.9.**

- **Dado** um ambiente ainda não inicializado, **quando** executo a configuração administrativa, **então** o comando cria a primeira conta da Equipe Pertin uma única vez e envia o convite de definição de senha.
- **Dado** uma ou mais contas da Equipe Pertin ativas, **quando** dois pedidos tentam desativar a última conta da Equipe Pertin, **então** o sistema preserva ao menos uma conta ativa de forma atômica.
- **Dado** uma recuperação autorizada no ambiente afetado, **quando** o procedimento cria uma conta individual, **então** a conta é auditada, recebe o convite de definição de senha e nenhuma senha passa pelo script ou pela auditoria.

#### E1.6 — Decidir uma solicitação de cadastro

Como administrador do condomínio autorizado ou Equipe Pertin, quero revisar contas pendentes da minha loja e cadastrar moradores já aprovados para liberar o acesso dos elegíveis. **FR-4.0.3.**

- **Dado** um cadastro pendente da minha loja, **quando** abro a fila e aprovo ou recuso o cadastro, **então** a decisão é registrada e o morador vê seu novo estado. A recusa exige um motivo, enviado ao morador por e-mail.
- **Dado** a Equipe Pertin ou um administrador do condomínio autorizado, **quando** cadastro um morador no backoffice, **então** a conta entra como Aprovada e o morador recebe o convite por e-mail para criar a senha. Só a Equipe Pertin troca o condomínio de um morador existente.
- **Dado** qualquer tela de morador no backoffice, **quando** exibo o CPF, **então** ele aparece mascarado, inclusive nos modais de análise, edição e exclusão.
- **Dado** um cadastro aprovado, **quando** o morador volta ao fluxo de entrada, **então** o acesso por QR e a compra pelo app passam a respeitar a aprovação sem exigir novo cadastro.
- **Dado** um cadastro de loja fora dos meus vínculos, **quando** tento decidir pela UI ou API, **então** a operação é rejeitada.

#### E1.7 — Solicitar ou cancelar a exclusão da conta

Como morador, quero solicitar exclusão e poder revertê-la durante a carência para controlar meus dados. Como Equipe Pertin ou administrador do condomínio, quero excluir e reativar contas de moradores pelo backoffice. **FR-4.0.4.**

- **Dado** uma conta ativa, **quando** confirmo a solicitação nas configurações, **então** o servidor desativa o uso do mercado e inicia a carência de 15 dias.
- **Dada** uma conta com saldo residual, **quando** inicio a exclusão, **então** vejo o valor e o aviso de que perderei o saldo se confirmar e a conta for excluída após 15 dias.
- **Dada** uma exclusão em carência, **quando** autentico e confirmo a reativação, **então** a exclusão é cancelada, o saldo continua na carteira e o lembrete é desagendado.
- **Dado** um morador, **quando** a Equipe Pertin ou o administrador do condomínio autorizado confirma a exclusão no backoffice, **então** a conta entra na carência de 15 dias como `Desativado`, a confirmação avisa que o saldo não é reembolsado e a ação registra responsável e data.
- **Dada** uma conta `Desativado` em carência, **quando** a Equipe Pertin ou o administrador do condomínio autorizado confirma a reativação, **então** a exclusão é cancelada, o saldo é preservado e a ação é auditada.
- **Dada** uma exclusão feita pela equipe, **quando** o morador tenta entrar no app, **então** o login é recusado como conta indisponível, sem opção de cancelar, e o servidor também recusa o cancelamento feito por ele. Só a equipe reativa.
- **Dada** uma exclusão ainda pendente, **quando** chegam as últimas 24 horas e depois o prazo final, **então** o serviço envia um único lembrete, exclui o cadastro e registra a baixa do saldo residual uma única vez para auditoria. O saldo residual é perdido. Os protocolos de pagamentos pendentes e estornos independentes seguem em conciliação.

### E2 — Consulta à quitanda

#### E2.1 — Consultar catálogo e preços da loja

Como morador autenticado, quero navegar e buscar produtos da loja vinculada para conferir preços antes da visita. **FR-4.1.1.**

- **Dado** uma loja associada com catálogo publicado, **quando** abro o catálogo ou busco um produto, **então** vejo nomes e preços vigentes da loja.
- **Dado** uma busca sem resultado ou com falha, **quando** o app conclui a consulta, **então** vejo o estado correspondente e posso ajustar a busca ou tentar novamente.
- **Dado** um produto do catálogo, **quando** abro suas informações, **então** posso consultar os dados de disponibilidade, quantidade e nível de estoque publicados para a loja, incluindo últimas unidades e esgotado; o catálogo permanece informativo, sem reserva ou início de compra remota.
- **Dada** uma quantidade em estoque, **quando** o app a classifica, **então** 0 é Esgotado, de 1 a 5 é Últimas unidades e acima de 5 é Disponível, com a mesma regra do backoffice.

#### E2.2 — Publicar catálogo e preços

Como administrador do condomínio autorizado, quero publicar produtos e preços da minha loja para manter as consultas alinhadas ao preço publicado. **FR-4.1.2.**

- **Dado** um administrador do condomínio autorizado e um catálogo em edição, **quando** publico alterações válidas, **então** o app passa a consultar a versão publicada da mesma loja.
- **Dado** um rascunho ou uma publicação de outro condomínio, **quando** o morador consulta seu catálogo, **então** os dados retornados pertencem somente à versão publicada da loja vinculada.

#### E2.3 — Consultar e manter perguntas frequentes

Como morador, quero consultar respostas da minha quitanda para resolver dúvidas antes ou durante a visita. **FR-4.1.4.**

- **Dado** uma FAQ publicada, **quando** busco ou expando uma pergunta, **então** vejo a resposta vigente e consigo recolhê-la mantendo o contexto.
- **Dado** a dúvida sobre compra no totem, **quando** consulto a FAQ, **então** vejo a orientação de informar meu CPF no equipamento e pagar com Pix na maquineta; a compra confirmada e vinculada aparece no histórico **No totem**.
- **Dada** uma dúvida sobre a carteira, **quando** consulto a FAQ, **então** encontro a faixa de recarga, a loja em que posso usar o saldo, a regra de perda do saldo residual e o canal de atendimento para estornos.
- **Dado** um administrador do condomínio autorizado edita uma resposta, **quando** publica a alteração, **então** os moradores da loja passam a consultar a nova resposta.

#### E2.4 — Acompanhar informações e notificações na Home

Como morador, quero ver as informações mais relevantes da minha conta e abrir notificações para acompanhar o que aconteceu, conforme UX-06.

- **Dado** que tenho saldo e compras recentes, **quando** abro a Home, **então** vejo os resumos disponíveis e posso abrir o histórico completo. Em uma janela compacta, as ações essenciais permanecem visíveis com menos itens simultâneos.
- **Dado** que recebi uma notificação, **quando** abro sua lista e seleciono o item, **então** vejo o estado de leitura e chego ao conteúdo correspondente.
- **Dada** uma notificação, **quando** ela é exibida, **então** mostra título, mensagem e o ícone do seu tipo (compra, catálogo ou loja). Elas nascem de gatilhos automáticos do backend.

### E3 — Acesso e visita

#### E3.1 — Autorizar entrada por QR e registrar a visita

Como morador aprovado, quero escanear o QR da porta para entrar na quitanda com a visita registrada. **FR-4.2.1.**

- **Dado** um QR válido da minha loja e uma conta aprovada, **quando** o serviço autoriza a leitura e a controladora aceita o comando, **então** o backend registra ou recupera a visita identificada. O app informa que a liberação foi solicitada e abre o fluxo de compra. Só confirma abertura física com evidência da porta.
- **Dado** um QR inválido, desativado ou de outra loja, ou uma conta pendente, **quando** a tentativa chega ao serviço, **então** a porta não é acionada e o app mostra o resultado correspondente.
- **Dado** uma falha de serviço ou permissão de câmera, **quando** tento usar o scanner, **então** vejo uma alternativa de recuperação e o app mantém a tentativa distinta de uma entrada autorizada.
- **Dada** uma solicitação com resposta perdida, **quando** o app repete a mesma operação, **então** o serviço recupera o resultado sem enviar um segundo comando nem duplicar a visita.

#### E3.2 — Entrar pela porta já aberta

Como morador aprovado, quero seguir para a compra com a porta aberta para usar o app ou o PDV sem escanear a porta. **FR-4.2.2.**

- **Dada** uma conta aprovada no fluxo de entrada, **quando** seleciono **A porta está aberta**, **então** a API registra ou recupera uma visita da loja vinculada pela declaração e o app abre a compra sem solicitar abertura pelo QR, foto ou outra prova de presença.
- **Dado** uma entrada sem leitura do QR, **quando** passo o primeiro produto no PDV, **então** a sessão física inicia; na finalização, informo meu CPF no totem para vincular o pedido à minha conta, independentemente dos dados pessoais retornados pelo Pix.

#### E3.3 — Sair e registrar o encerramento da visita

Como morador, quero sair usando o botão físico com ou sem compra. A operação acompanha o encerramento da visita pelos registros disponíveis. **FR-4.2.3, FR-4.2.4.**

- **Dada** uma visita ativa, **quando** pressiono o botão físico, **então** a saída é liberada localmente, inclusive com pagamento pendente ou com a API e a rede indisponíveis.
- **Dado** um evento de saída com vínculo verificável, **quando** o serviço o processa, **então** encerra somente a visita correspondente. Um evento genérico permanece no histórico da porta e da loja, sem atribuição individual.
- **Dada** uma visita sem saída vinculada, **quando** completam 30 minutos do registro no servidor, **então** a visita encerra para novas compras. O administrador do condomínio pode consultar as visitas sem compra atribuída, sem classificação automática de suspeita. Tentativas financeiras iniciadas continuam em conciliação.

### E4 — Compra no PDV

#### E4.1 — Ativar e revogar tablet por loja

Como administrador do condomínio autorizado, quero controlar os tablets da minha loja para impedir o uso de equipamentos sem vínculo válido. **FR-4.3.6.**

- **Dado** um código de uso único gerado para minha loja, **quando** o tablet ativa o PDV, **então** recebe credencial individual e o código não pode ser reutilizado.
- **Dado** um tablet ativado, **quando** o administrador do condomínio revoga sua credencial, **então** o servidor rejeita novas operações do tablet e preserva pedidos e cobranças já registrados.

#### E4.2 — Montar e recuperar carrinho físico

Como morador na quitanda, quero passar códigos de barras e revisar o pedido para saber o que vou pagar. **FR-4.3.1, FR-4.3.2.**

- **Dado** um PDV ativado aguardando leitura, **quando** o primeiro produto válido é lido, **então** o carrinho recebe um identificador estável e as próximas leituras atualizam itens, quantidades e total.
- **Dado** um carrinho editado sem conexão, **quando** o tablet reinicia e a conexão volta, **então** o pedido e a revisão pendente são recuperados; reenvios e mensagens fora de ordem não sobrescrevem revisões mais novas.
- **Dado** um carrinho sem cobrança iniciada, **quando** confirmo cancelamento ou deixo expirar após o aviso de inatividade, **então** o encerramento é gravado e uma revisão anterior não reabre o carrinho.

#### E4.3 — Finalizar pedido e recuperar Pix na maquineta

Como morador na quitanda, quero finalizar e pagar por Pix para concluir a compra no PDV. **FR-4.3.3.**

- **Dado** um pedido revisado e conexão ativa, **quando** finalizo, **então** o servidor cria um único pedido e o PDV gera o Pix na maquineta; se os preços mudaram, vejo o novo total antes da cobrança.
- **Dado** uma resposta perdida ao finalizar ou iniciar cobrança, **quando** retomo a sessão, **então** o PDV recupera o pedido e o estado da tentativa anterior antes de oferecer uma nova cobrança.
- **Dado** uma cobrança expirada, cancelada ou confirmada, **quando** consulto seu estado, **então** vejo nova tentativa ou encerramento quando aplicável, e confirmações repetidas não duplicam a compra.
- **Dados** dois pedidos simultâneos na mesma loja, **quando** a maquineta ou o provedor confirma o pagamento de um deles, **então** a referência e o valor verificados concluem apenas o pedido correspondente, preservando a atribuição do morador como estado separado.

#### E4.4 — Atribuir compra física e disponibilizar comprovante

Como morador, quero receber a confirmação da minha compra física para consultar o que paguei. **FR-4.3.4, FR-4.3.5.**

- **Dado** meu CPF informado no totem e associado com segurança à minha conta da loja, **quando** o Pix do pedido é confirmado, **então** a compra é vinculada uma única vez, aparece em **No totem** e posso consultar o comprovante, mesmo que o provedor não retorne o CPF do pagador.
- **Dado** uma compra paga sem identificação segura, **quando** o provedor confirma a transação, **então** a compra segue para revisão operacional, sem atribuição por proximidade ou ordem temporal.
- **Dado** uma compra física concluída com opção de envio fiscal, **quando** solicito a nota no PDV, **então** o sistema encaminha a solicitação de envio por e-mail.

### E5 — Carteira e recargas

#### E5.1 — Consultar saldo e extrato

Como morador autenticado, quero consultar meu saldo e minhas movimentações para acompanhar o crédito disponível. **CAR-01.**

- **Dado** que a carteira foi carregada, **quando** abro a tela, **então** vejo o saldo em BRL e o extrato da minha própria conta, com data, valor e identificação de cada lançamento.
- **Dado** que ainda não tenho movimentações ou que a consulta falhou, **quando** abro o extrato, **então** o app apresenta o estado correspondente e oferece nova tentativa na falha, sem apresentar saldo desconhecido como zero.
- **Dado** que a V1 restringe recarga a moradores aprovados, **quando** um morador pendente consulta a carteira em um fluxo permitido, **então** vê a restrição da recarga.
- **Dado** um saldo vinculado à minha loja, **quando** consulto o extrato, **então** vejo apenas meus lançamentos e as devoluções efetivadas como movimentos individuais. Uma compra em outra loja fica inelegível para uso desse saldo.

#### E5.2 — Adicionar saldo por Pix

Como morador aprovado, quero recarregar por Pix para adicionar crédito à carteira. **CAR-02.**

- **Dado** um valor em centavos que respeita a política de recarga, **quando** escolho Pix, **então** vejo o valor, o QR, a opção de copiar o código e a validade da cobrança.
- **Dada** uma confirmação do provedor, **quando** a mesma transação é processada ou recebida novamente, **então** existe um único crédito e um único lançamento no extrato.
- **Dada** uma cobrança expirada ou cancelada, **quando** tento novamente, **então** vejo o estado da tentativa anterior e o serviço verifica seu resultado antes de criar outra cobrança.

#### E5.3 — Gerenciar cartões para recarga

Como morador aprovado, quero adicionar e remover cartões para escolher os meios que posso usar em recargas futuras. **CAR-03.**

- **Dado** um cartão aceito pelo provedor, **quando** escolho salvá-lo, **então** o cartão aparece na lista com dados mascarados e o Pertin conserva somente a referência do provedor e os metadados necessários.
- **Dado** um cartão salvo, **quando** confirmo sua remoção, **então** ele deixa de ser oferecido em novas recargas. O extrato anterior continua disponível.
- **Dada** uma falha de validação ou tokenização, **quando** envio o formulário, **então** a interface indica como corrigir ou tentar novamente. O app não persiste nem registra número completo ou código de segurança.

#### E5.4 — Adicionar saldo com cartão

Como morador aprovado, quero recarregar com um cartão novo ou salvo para escolher como pago a recarga. **CAR-04.**

- **Dado** um valor elegível e um cartão selecionado, **quando** confirmo a recarga, **então** vejo o processamento e recebo o resultado confirmado pelo serviço de pagamentos.
- **Dada** uma recarga aprovada, **quando** a resposta é repetida ou a solicitação é recuperada após uma falha, **então** o saldo recebe apenas um crédito e o extrato tem apenas um lançamento.
- **Dada** uma recarga recusada ou sem confirmação, **quando** o app mostra o resultado, **então** o saldo permanece sem crédito até que o pagamento seja confirmado. Um cartão novo só fica disponível para recargas futuras se o morador tiver escolhido salvá-lo.

#### Verificação comum às histórias de carteira

- Testar autorização por conta e por status de cadastro, saldos em centavos, confirmações duplicadas e recuperação de falhas.
- Para Pix e cartão em uma parcela, aceitar de 500 a 100.000 centavos por recarga, inclusive, e rejeitar valores fracionários ou fora da faixa antes de criar a cobrança. Exibir a faixa no formulário.
- Em recarga com resposta perdida ou resultado incerto, recuperar a mesma tentativa antes de criar outra e verificar que a confirmação produz um único crédito. [AD-7](architecture/architecture-Pertin-2026-11-28/ARCHITECTURE-SPINE.md#ad-7--persistência-e-recuperação-da-compra-pelo-app)
- Para recarga devolvida, confirmar que o estorno gera um único lançamento compensatório. Se o valor já tiver sido parcialmente usado e faltar saldo, bloquear novas operações de carteira e registrar a diferença para conciliação assistida. Verificar que o extrato preserva o original e que o saldo disponível permanece não negativo. [AD-8](architecture/architecture-Pertin-2026-11-28/ARCHITECTURE-SPINE.md#ad-8--valores-e-conciliação-financeira-do-mvp)
- Usar o contrato visual e os componentes oficiais da Carteira como referência visual e verificar leitura de texto, foco, contraste e ações em janelas compactas e expandidas.
- Usar confirmação e tokenização de um provedor habilitado em homologação antes de considerar concluída a integração de produção.

### E6 — Compra presencial pelo app

#### E6.1 — Montar o pedido pelo app durante a visita

Como morador aprovado, quero ler os códigos de barras dos produtos no app para revisar minha compra na quitanda. **FR-4.3.7.**

- **Dado** que a entrada foi registrada ou que usei **A porta está aberta**, **quando** inicio a compra pelo app, **então** vejo o leitor de produtos e um pedido vazio da loja da visita.
- **Dado** um código de barras válido, **quando** o leio, **então** o app atualiza itens, quantidades e total. Se o código for desconhecido, mantém o pedido e informa o erro.
- **Dado** um pedido vazio, **quando** reviso a compra, **então** o pagamento fica indisponível. Se eu decidir cancelar um pedido em andamento, o app pede confirmação.
- **Dado** um rascunho sem pagamento iniciado da minha conta, loja e visita, **quando** retomo a compra antes de completar 15 minutos em segundo plano, **então** vejo os mesmos itens e quantidades, inclusive após remover o app dos recentes ou recriar o processo.
- **Dado** um rascunho com 15 minutos ou mais em segundo plano, **quando** tento retomá-lo, **então** vejo o aviso de expiração e começo com o leitor vazio se ainda puder comprar na visita atual. Uma sessão válida segue aberta. Com uma sessão inválida, o app pede login antes de exibir dados da conta.

#### E6.2 — Pagar o pedido no app com saldo ou Pix

Como morador aprovado, quero pagar meu pedido pelo app para concluir a compra na quitanda. **FR-4.3.8.**

- **Dado** um pedido com produtos, **quando** escolho saldo, **então** o serviço confirma a compra e atualiza o saldo uma única vez se houver crédito suficiente. Se faltar saldo, o app oferece Pix.
- **Dado** que escolhi Pix, **quando** inicio a cobrança, **então** vejo o valor, o QR, o código copia e cola e a validade de 10 minutos. Após a expiração, posso gerar outro código para o mesmo pedido se o serviço confirmar que a tentativa anterior terminou sem pagamento e a compra ainda estiver autorizada.
- **Dado** um Pix ainda válido, **quando** troco a forma de pagamento, **então** o app avisa que o código continua válido até expirar. Apenas a primeira confirmação conclui a compra, e qualquer pagamento posterior é registrado para conciliação.
- **Dada** uma compra com tentativa iniciada, **quando** saio da tela ou peço cancelamento, **então** a tentativa permanece consultável. O cancelamento sem cobrança só é confirmado após o encerramento de todas as tentativas sem pagamento. Uma confirmação excepcional após o cancelamento é encaminhada à devolução assistida. Uma compra já paga segue o atendimento de estorno.
- **Dada** uma compra já confirmada, **quando** o backend comprova que a nova tentativa foi impedida sem efeito financeiro, **então** o app informa que essa tentativa não gerou cobrança adicional. Uma confirmação repetida da mesma transação mantém o pedido e o efeito únicos.
- **Dada** uma segunda transação efetivamente confirmada para a mesma compra, **quando** consulto o detalhe, **então** o app informa o valor adicional e o estado da devolução assistida, mantendo o comprovante original. A devolução só aparece como concluída após confirmação, com o valor devolvido separado da cobrança original.
- **Dada** uma resposta perdida ao iniciar o pagamento, **quando** consulto ou reenvio a mesma operação, **então** recupero o mesmo pedido e a mesma tentativa. Enquanto o resultado estiver incerto, o app oferece consulta e nenhuma cobrança equivalente é criada.
- **Dado** um pagamento que precisa ser recuperado, **quando** volto após fechar o app, expirar a sessão ou encerrar a visita, **então** posso consultar o estado do mesmo pedido pela ação **Ver pagamento** na Home, após autenticação quando necessária. Se a tela de pagamento ainda estiver aberta, o estado é atualizado nela. Uma falha de consulta oferece nova consulta.
- **Dada** uma confirmação recebida enquanto o app estava fechado, **quando** consulto o histórico da minha conta, **então** a compra aparece uma vez em **Pelo app**, com comprovante disponível.

#### E6.3 — Consultar o comprovante da compra pelo app

Como morador, quero consultar e compartilhar o comprovante para conferir o que paguei. **FR-4.3.8 e FR-4.4.1.**

- **Dada** uma compra paga, **quando** o serviço confirma a transação, **então** vejo o resumo, posso consultar e compartilhar o comprovante e recebo a orientação de saída pelo botão físico.
- **Dada** uma compra confirmada pelo app, **quando** consulto o histórico da minha conta, **então** encontro essa compra no filtro **Pelo app**. Os pedidos pendentes ficam fora das compras concluídas.

### E7 — Histórico e atendimento

#### E7.1 — Consultar compras próprias por canal

Como morador, quero filtrar e consultar minhas compras para conferir os detalhes de cada pagamento. **FR-4.4.1.**

- **Dado** compras concluídas no app e no PDV, **quando** uso os filtros Pelo app e No totem, **então** vejo apenas as compras da minha conta no canal escolhido, com acesso a data, loja, total e itens.
- **Dado** uma compra paga no totem vinculada à minha conta pelo CPF informado no equipamento, **quando** consulto o filtro **No totem**, **então** a compra aparece no meu histórico sem depender de identificação pessoal retornada pelo Pix.
- **Dado** um pedido pendente, cancelado, recusado ou pago no PDV sem atribuição, **quando** consulto compras concluídas, **então** o pedido fica fora da lista.

#### E7.2 — Pesquisar transações por loja

Como administrador do condomínio autorizado, quero filtrar transações das minhas lojas para encontrar compras para suporte e conciliação. **FR-4.4.2.**

- **Dado** acesso autorizado e transações registradas, **quando** busco por loja, morador, data, identificador ou status, **então** recebo apenas as compras das lojas e dos filtros autorizados.
- **Dado** uma loja sem vínculo de acesso, **quando** tento consultar diretamente sua transação, **então** o backend rejeita o acesso.

#### E7.3 — Corrigir atribuição e dados operacionais da compra

Como administrador do condomínio autorizado, quero corrigir uma compra com evidência para associar o pagamento ao morador certo. **FR-4.4.3.**

- **Dado** uma compra paga e evidência de correlação com conta no mesmo condomínio, **quando** confirmo a atribuição com motivo, **então** o vínculo atualiza o histórico da conta correta e o servidor audita os valores anteriores e novos.
- **Dado** uma compra finalizada, **quando** tento alterar produtos, quantidade, preço unitário ou total, **então** a operação é rejeitada.

#### E7.4 — Enviar e acompanhar relato de compra

Como morador, quero reportar um problema no detalhe da minha compra para acompanhar o atendimento. **FR-4.4.5.**

- **Dado** uma compra minha, **quando** envio a descrição do problema, **então** o relato fica vinculado à compra e o detalhe confirma o envio e mostra o andamento.
- **Dado** um relato recebido, **quando** um administrador do condomínio da loja autorizado atualiza o atendimento, **então** o sistema registra o responsável, o motivo e a data, preserva a descrição original e o registro financeiro.

### E8 — Operação da loja

#### E8.1 — Sugerir produto ou avisar falta

Como morador, quero enviar sugestões e avisos para minha loja para ajudar o administrador do condomínio a revisar a oferta. **FR-4.7.1, FR-4.7.2.**

- **Dado** uma conta vinculada à loja, **quando** envio sugestão com dados do produto ou aviso por item conhecido ou descrição livre, **então** a solicitação aparece na fila da loja e o app confirma o envio.
- **Dado** um aviso de falta recebido, **quando** consulto o catálogo, **então** preço e estoque publicado só mudam após ação autorizada do administrador do condomínio.

#### E8.2 — Organizar e responder à fila de sugestões

Como administrador do condomínio, quero revisar e agrupar sugestões e faltas para priorizar melhorias da loja. **FR-4.7.3.**

- **Dado** uma fila de loja autorizada, **quando** abro os itens recebidos, **então** vejo primeiro os pedidos não atendidos (Nova e Em análise) e depois os atendidos (Adicionada e Descartada), cada grupo do mais recente para o mais antigo, e posso agrupar duplicatas e registrar decisão e justificativa.
- **Dado** um administrador do condomínio que usa "Solicitar produto" ou "Solicitar reposição", **quando** envia o pedido, **então** ele entra na mesma lista como uma sugestão comum, sem tipo, rótulo ou prioridade própria.
- **Dado** um pedido de sugestão que passa para Adicionada, **quando** o backend registra a mudança, **então** envia automaticamente a notificação "Chegou o que você sugeriu" aos moradores relacionados a ele.
- **Dado** uma sugestão agrupada, **quando** um morador acompanha sua solicitação, **então** o sistema não expõe quem mais sugeriu o produto nem cria votação pública.

#### E8.3 — Abrir e revisar incidentes manualmente

Como administrador do condomínio autorizado, quero revisar registros e imagens de um incidente para registrar uma conclusão fundamentada. **FR-4.5.1, FR-4.5.3, FR-4.5.4.**

- **Dado** um contexto operacional da minha loja, **quando** inicio uma revisão manual, **então** o incidente fica Aguardando revisão sem acusação ou suspensão automática.
- **Dado** um incidente em revisão, **quando** comparo compras, quantidades, valores e o intervalo autorizado da gravação, **então** posso registrar notas, evidência e uma conclusão humana justificada.

#### E8.4 — Acompanhar o painel de Início

Como Equipe Pertin ou administrador do condomínio, quero ver um resumo da loja ao entrar no backoffice para saber o que precisa de atenção. **FR-4.9.1.**

- **Dado** um administrador do condomínio, **quando** abro o Início, **então** vejo só os dados da minha unidade e filtro apenas o período; **dado** a Equipe Pertin, **então** também filtro por condomínios e vejo as vendas por unidade. O servidor aplica o escopo.
- **Dado** um período de 7 ou 30 dias, **quando** o painel carrega, **então** vejo vendas, compras, ticket médio e moradores que compraram, cada um com a variação em relação ao período anterior de mesma duração, e o gráfico de vendas por dia com alternativa em tabela.
- **Dado** o painel, **quando** consulto a divisão entre app e totem, as recargas, as compras pagas por Pix, o estoque para repor (5 unidades ou menos) e as pendências, **então** cada pendência (cadastros em análise, sugestões novas e produtos esgotados) leva à lista já filtrada.
- **Dada** uma falha ou um período sem dados, **quando** o painel carrega, **então** vejo o estado de erro com nova tentativa ou o estado vazio, sem números inventados. Informações não dependem só de cor.
- **Dada** a origem dos números, **quando** o backend ainda não os fornece, **então** o painel permanece como desenho; a definição de cada indicador é fechada com o backend.

### E9 — Publicação por condomínio

#### E9.1 — Configurar e publicar identidade e conteúdo

Como administrador do condomínio autorizado, quero publicar a identidade e o conteúdo do meu condomínio para personalizar a experiência dos moradores. **FR-4.8.1.**

- **Dado** um ambiente autorizado, **quando** edito visual, textos ou conteúdo no CMS, **então** o rascunho é preservado até a publicação.
- **Dado** uma publicação válida, **quando** o morador da loja abre o app, **então** as configurações publicadas são aplicadas à sua conta na base compartilhada.

#### E9.3 — Gerenciar unidades

Como Equipe Pertin, quero cadastrar e manter as unidades para operar novos condomínios e lojas. **FR-4.9.2.**

- **Dado** a Equipe Pertin, **quando** cadastro ou edito uma unidade, **então** informo nome, endereço, situação (Ativa, Em implantação ou Inativa) e se a loja tem totem. O atributo de totem não altera a identificação pelo CPF.
- **Dado** o QR de entrada, **quando** gero um novo, **então** o anterior deixa de valer.
- **Dada** uma unidade com moradores, **quando** tento excluí-la, **então** o sistema oferece desativá-la. O administrador do condomínio não vê o módulo.

#### E9.2 — Isolar administração e auditar publicação

Como Equipe Pertin, quero acompanhar mudanças por condomínio para rastrear erros e manter as operações isoladas. **FR-4.8.4, FR-4.8.5.**

- **Dado** uma conta sem autorização para um condomínio, **quando** tenta acessar dados, imagens, configuração ou publicação dele, **então** as consultas e alterações são negadas pelo servidor.
- **Dado** uma configuração publicada por administrador do condomínio autorizado, **quando** consulto a auditoria, **então** vejo autor, condomínio, data, ação e valores anterior e novo, vinculados à publicação.

[A]: https://github.com/victorers1/pertin-android/blob/b409e4b7ecac0df4ef21ddc634acfeb9fa7f0462/app/src/main/java/com/app/pertin/AppDependencies.kt
[B]: https://github.com/victorers1/pertin-backoffice/blob/2b8b13adbdf087b6587df22c03fa10c92c40a0e1/pocs/COMPARACAO.md
[C]: https://github.com/victorers1/pertin-android/blob/b409e4b7ecac0df4ef21ddc634acfeb9fa7f0462/app/src/main/java/com/app/pertin/ui/pertin/PertinControls.kt
[CA]: architecture/architecture-Pertin-2026-11-28/compra-app.md
[CS]: platforms/android/implementation-artifacts/2026-12-27-compra-com-saldo.md
[D]: design-system/CHANGELOG.md
[F]: https://github.com/victorers1/pertin-android/blob/b409e4b7ecac0df4ef21ddc634acfeb9fa7f0462/app/src/main/java/com/app/pertin/feature/storeactions/presentation/StoreReportScreen.kt
[H]: platforms/android/implementation-artifacts/2026-12-13-componentes-handoff.md
[G]: platforms/backoffice/implementation-artifacts/2026-12-19-decisoes-acesso-contas.md
[BO3]: platforms/backoffice/implementation-artifacts/2026-12-19-telas-backoffice-tres-frameworks.md
[BO4]: platforms/backoffice/implementation-artifacts/2026-12-19-integracao-backend-pocs.md
[BO5]: platforms/backoffice/implementation-artifacts/2026-12-27-react-router-definitivo.md
[BO6]: platforms/backoffice/implementation-artifacts/2026-12-27-telas-sem-desenho.md
[BG]: https://github.com/EricksonMoura45/pertin-backend/blob/0fc13c9548a126b4770d06f9d2a0a7e254da5a3d/docs/backoffice-integration.md
[I]: platforms/android/implementation-artifacts/2026-12-15-integracao-backend.md
[I2]: platforms/android/implementation-artifacts/2026-12-27-telas-restantes.md
[L]: https://github.com/victorers1/pertin-android/blob/b409e4b7ecac0df4ef21ddc634acfeb9fa7f0462/app/src/main/java/com/app/pertin/feature/login/presentation/AuthFlowViewModel.kt
[N]: https://github.com/victorers1/pertin-android/blob/b409e4b7ecac0df4ef21ddc634acfeb9fa7f0462/app/src/main/java/com/app/pertin/navigation/AppDashboard.kt#L119
[P]: https://github.com/victorers1/pertin-android/tree/b409e4b7ecac0df4ef21ddc634acfeb9fa7f0462/app/src/main/java/com/app/pertin/feature/history/presentation
[R]: implementation-readiness.md
[S]: https://github.com/victorers1/pertin-android/blob/b409e4b7ecac0df4ef21ddc634acfeb9fa7f0462/app/src/main/java/com/app/pertin/ui/pertin/PertinSurfaces.kt
[T]: platforms/android/implementation-artifacts/tests/test-summary.md
[W]: https://github.com/victorers1/pertin-android/tree/b409e4b7ecac0df4ef21ddc634acfeb9fa7f0462/app/src/main/java/com/app/pertin/feature/wallet
[WT]: https://github.com/victorers1/pertin-android/blob/b409e4b7ecac0df4ef21ddc634acfeb9fa7f0462/app/src/androidTest/java/com/app/pertin/WalletE2ETest.kt
