---
status: approved
approvedOn: 2026-12-01
stepsCompleted: [1, 2, 3]
inputDocuments:
  - prds/prd-Pertin-2026-10-28/prd.md
  - historico/2026-10-28-adendo-prd.md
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

Inventário inicial da V1 para os três produtos integrados: app do morador, [PDV](https://en.wikipedia.org/wiki/Point_of_sale) físico e backoffice. Os identificadores FR vêm do [PRD](https://en.wikipedia.org/wiki/Product_requirements_document). As referências CAR registram capacidades de carteira confirmadas para a V1 durante o planejamento. O protótipo Android fornece evidências de [UI](https://pt.wikipedia.org/wiki/Interface_do_utilizador) e testes, inclusive do Scan de entrada. A integração de produção deve ser verificada separadamente para cada história.

**Consulta rápida:** [Andamento das tasks](andamento.md) · [Decisões e bloqueios](decisoes.md) · [Critérios de aceite](#histórias-de-usuário).

## Requisitos funcionais

| ID do [PRD](https://en.wikipedia.org/wiki/Product_requirements_document) | Capacidade |
|---|---|
| FR-4.0.1 | Exigir conta e cadastrar o morador associado a condomínio e loja. |
| FR-4.0.2 | Permitir perfil, catálogo e [FAQ](https://pt.wikipedia.org/wiki/FAQ) durante a análise e restringir entrada e compra conforme a elegibilidade. |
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
| FR-4.2.1 | Autorizar entrada por [QR](https://pt.wikipedia.org/wiki/Código_QR) de morador aprovado e registrar visita identificada. Rejeitar QR inválido, desativado ou de outra loja. |
| FR-4.2.2 | Permitir compra no [PDV](https://en.wikipedia.org/wiki/Point_of_sale) mesmo quando a pessoa entrou com a porta aberta e sem leitura do QR. |
| FR-4.2.3 | Permitir saída pelo botão físico. |
| FR-4.2.4 | Preservar registros de visita mesmo sem compra. |
| FR-4.3.1 | Iniciar sessão física quando o PDV aceita a primeira leitura de código de barras. |
| FR-4.3.2 | Registrar itens e quantidades no PDV e apresentar o total para revisão. |
| FR-4.3.3 | Finalizar no PDV e pagar pelo Pix da maquineta acoplada. |
| FR-4.3.4 | Disponibilizar comprovante da compra concluída. |
| FR-4.3.5 | Vincular a compra à conta pelo [CPF](https://pt.wikipedia.org/wiki/Cadastro_de_Pessoas_Físicas) informado no totem e confirmar o pagamento pelo Pix do pedido. Encaminhar casos sem vínculo seguro à revisão operacional. |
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
| FR-4.8.1 | Configurar e publicar visual e conteúdo white-label por condomínio em um [CMS](https://pt.wikipedia.org/wiki/Sistema_de_gerenciamento_de_conteúdo) compartilhado. |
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
- **RNF-02 — Acessibilidade e adaptação.** Aplicar [WCAG](https://pt.wikipedia.org/wiki/Web_Content_Accessibility_Guidelines) 2.2 AA na web e critérios aplicáveis às interfaces nativas. Considerar critérios AAA aplicáveis nos fluxos financeiros críticos quando viáveis. Validar teclado, foco, leitor de tela, contraste, alvos de toque, escala de fonte e redimensionamento.
- **RNF-03 — Integridade financeira, segurança e isolamento.** Usar centavos inteiros no [BRL](https://pt.wikipedia.org/wiki/Real_%28moeda_brasileira%29), transações [ACID](https://pt.wikipedia.org/wiki/ACID) e processamento idempotente. Autorizar cada operação no servidor; aplicar escopo por loja/conta, [FKs](https://pt.wikipedia.org/wiki/Chave_estrangeira) compostas, privilégios mínimos por tabela e testes de isolamento no MySQL. Validar entradas, proteger dados e auditar ações relevantes.
- **RNF-04 — Compatibilidade e publicações.** Usar [API](https://pt.wikipedia.org/wiki/Interface_de_programação_de_aplicações) [REST](https://pt.wikipedia.org/wiki/Representational_State_Transfer) versionada e clientes com versão independente. Verificar contratos no [CI](https://pt.wikipedia.org/wiki/Integração_contínua), ativar funcionalidades conforme capacidades do backend e suportar a transição entre versões maiores. Exibir atualização obrigatória ao retirar o contrato antigo.
- **RNF-05 — Qualidade e desempenho.** Medir carregamento e interação em dispositivos e condições de rede representativos. Definir orçamentos com base nas medições e usar bibliotecas estáveis suportadas.
- **RNF-06 — Monitoramento.** Registrar eventos persistentes e exibir saúde dos serviços, último contato de [PDVs](https://en.wikipedia.org/wiki/Point_of_sale) e revisões pendentes. Alertar sobre indisponibilidade, falhas de backup e cobranças Pix atrasadas. Publicar status externo.

## Requisitos de arquitetura

- Organizar o backend como monólito modular TypeScript/Fastify, com Zod, MySQL e migrações [SQL](https://pt.wikipedia.org/wiki/SQL) pelo Drizzle. Preservar domínio e aplicação independentes dos adaptadores [HTTP](https://pt.wikipedia.org/wiki/Hypertext_Transfer_Protocol) e de banco. Usar Android nativo em base compartilhada para as variantes de produto e React/TypeScript para o backoffice web.
- Publicar OpenAPI por versão maior. Gerar clientes Kotlin e TypeScript a partir de uma revisão fixa. Nas alterações incompatíveis, manter o contrato anterior por um mês após o app compatível chegar à loja.
- Aplicar os filtros de escopo autorizados e as permissões vigentes em cada operação. A credencial da [API](https://pt.wikipedia.org/wiki/Interface_de_programação_de_aplicações) recebe somente os privilégios [DML](https://pt.wikipedia.org/wiki/Linguagem_de_manipulação_de_dados) previstos por tabela; migrações e administração usam credenciais próprias. Testar acesso entre lojas e contas no MySQL real. Separar credenciais por ambiente, usar dados fictícios ou anonimizados em homologação e testar restauração isolada. Após restaurar produção, reconciliar o Pix antes de reativar cobranças.
- Usar contas individuais de Equipe Pertin e de administrador do condomínio, convite por e-mail para definir a própria senha, redefinição por link, permissões vigentes por loja e revogação de sessões. Auditar administração e preservar ao menos uma conta ativa da Equipe Pertin.
- Vincular a ativação de uso único a tablet e loja. Persistir localmente o carrinho e a revisão antes de exibir a alteração. Recuperar após reinício, sincronizar a última revisão e lidar com repetições, mensagens fora de ordem, cancelamento e inatividade.
- Finalizar a revisão exibida no [PDV](https://en.wikipedia.org/wiki/Point_of_sale). Pedir nova confirmação se o total mudar e recuperar pedido e cobrança após falha ou perda de resposta. Preservar os valores e itens do pedido finalizado e separar confirmação financeira de atribuição.
- O [registro de hospedagem](architecture/architecture-Pertin-2026-11-28/hospedagem.md) define um servidor próprio enquanto não houver clientes, com o Google Cloud (Cloud Run e Cloud SQL para MySQL) adiado desde 27/12; a proposta [AWS](https://pt.wikipedia.org/wiki/Amazon_Web_Services) do backend não foi adotada. Dimensionamento, metas de recuperação, retenção e provedor de e-mail dependem da preparação da infraestrutura.

## Requisitos de UX

- **UX-01 — Referência visual.** Consultar o [design system oficial](design-system/README.md) e o [contrato visual](design-system/DESIGN.md) antes de implementar [UI](https://pt.wikipedia.org/wiki/Interface_do_utilizador). Aplicar tokens semânticos, tipografia, ícones e componentes do Pertin em ambos os temas.
- **UX-02 — Janelas.** Usar classes oficiais do Android e insets. Manter controles fora de dobradiças e preservar etapas, formulários, filtros, seleção e rolagem. Priorizar conteúdo essencial em áreas compactas e validar uma janela compacta e outra expandida.
- **UX-03 — Assets.** Dimensionar, comprimir, deduplicar e decodificar imagens conforme área útil e densidade. Preservar recorte e nitidez.
- **UX-04 — Entrada na conta.** Expor a troca de e-mail lembrado, estados de [PIN](https://pt.wikipedia.org/wiki/Número_de_identificação_pessoal) e biometria compatível após autenticação com senha. Mostrar termos e privacidade por abas com carregamento, fallback e nova tentativa.
- **UX-05 — Scan.** Pedir câmera no contexto, mostrar orientação do [QR](https://pt.wikipedia.org/wiki/Código_QR), indicar registro em andamento e distinguir sucesso, código desconhecido ou desativado, loja incorreta, falha, permissão negada e conta pendente. Após a entrada registrada ou pela opção **A porta está aberta**, abrir o leitor de produtos do app com o pedido vazio.
- **UX-06 — Catálogo e suporte.** Mostrar categorias, busca, estado vazio, sugestão e aviso de falta. Manter [FAQ](https://pt.wikipedia.org/wiki/FAQ) pesquisável com acordeões e notificações com estado de leitura e destino correspondente.
- **UX-07 — Compras e atendimento.** Mostrar histórico, detalhe e relato conforme a compra. Distinguir espera, confirmação, expiração, recusa e duplicidade do Pix nos pontos aplicáveis do [PDV](https://en.wikipedia.org/wiki/Point_of_sale).
- **UX-08 — Estados e acessibilidade.** Indicar carregamento, vazio, sucesso e erro por texto e semântica. Bloquear envios repetidos em andamento e preservar dados válidos. Validar leitor de tela, teclado, contraste e texto ampliado.
- **UX-09 — Perfil e confirmação.** Exibir estados de análise, edição, troca de senha, confirmação de saída e exclusão. No tutorial, preservar indicação de progresso e opção de pular conforme a referência quando essa jornada for priorizada.

## Limites e decisões para revisar no detalhamento

- **Escopo confirmado.** O [PRD](https://en.wikipedia.org/wiki/Product_requirements_document) final prevalece. A V1 inclui a compra virtual no app durante a visita à quitanda (FR-4.3.7 e FR-4.3.8) e a compra no [PDV](https://en.wikipedia.org/wiki/Point_of_sale). A compra remota e o início de pedido pelo catálogo ficam fora do escopo.
- A carteira foi confirmada para a V1. Cartão é meio de **recarga**. O checkout presencial do app descrito no PRD usa saldo ou Pix. A compra no PDV usa Pix na maquineta.
- O crédito de saldo exige confirmação do provedor. RDY-05 define limites de recarga, devolução e tratamento de saldo residual. A escolha do provedor, a tokenização e a homologação permanecem em RDY-06. Os valores e cartões simulados no protótipo servem para testar a [UI](https://pt.wikipedia.org/wiki/Interface_do_utilizador).
- O [QR](https://pt.wikipedia.org/wiki/Código_QR) da porta é fixo e impresso. Ainda faltam definir seu formato, a interface com a fechadura instalada e os contratos de conciliação do Pix. Isso afeta a preparação de histórias integradas, inclusive de um Scan que já tem UI e testes com repositório local.
- O nível de acessibilidade requerido para cada fluxo deve ser alinhado entre o PRD e a meta mais ampla descrita em [UX](https://pt.wikipedia.org/wiki/Experiência_do_usuário). Preserve as exigências aplicáveis do PRD ao escrever os critérios até que essa diferença seja resolvida.

## Épicos propostos e mapa de cobertura

A ordem abaixo é uma proposta de entrega por valor. Os [RNFs](https://pt.wikipedia.org/wiki/Requisito_não_funcional) e requisitos de [UX](https://pt.wikipedia.org/wiki/Experiência_do_usuário) se aplicam conforme o fluxo e devem aparecer nos critérios das histórias correspondentes.

| Épico | Resultado para o usuário | Requisitos |
|---|---|---|
| E1 — Conta do morador e aprovação | O morador consegue criar conta, acompanhar a análise e gerenciar o acesso. O administrador do condomínio autorizado decide a aprovação. | FR-4.0.1 a FR-4.0.9 |
| E2 — Consulta à quitanda | O morador encontra produtos, preços e respostas da loja associada. | FR-4.1.1, FR-4.1.2, FR-4.1.4 |
| E3 — Acesso e visita | O morador aprovado registra a entrada por [QR](https://pt.wikipedia.org/wiki/Código_QR), pode entrar pela porta aberta e sai pelo botão físico. | FR-4.2.1 a FR-4.2.4 |
| E4 — Compra no [PDV](https://en.wikipedia.org/wiki/Point_of_sale) | O morador passa produtos, revisa o pedido, paga por Pix na maquineta e recebe o comprovante quando a compra é atribuída. | FR-4.3.1 a FR-4.3.6 |
| E5 — Carteira e recargas | O morador consulta saldo e movimentações, gerencia cartões e adiciona crédito por Pix ou cartão. | CAR-01 a CAR-04 |
| E6 — Compra presencial pelo app | O morador monta o pedido durante a visita, paga por saldo ou Pix e recebe o comprovante. | FR-4.3.7, FR-4.3.8 |
| E7 — Histórico e atendimento | O morador acompanha compras por canal e relata problemas. O administrador do condomínio consulta e corrige atribuições autorizadas. | FR-4.4.1, FR-4.4.2, FR-4.4.3, FR-4.4.5 |
| E8 — Operação da loja | O administrador do condomínio acompanha o painel, as sugestões, os avisos de falta e os incidentes nas lojas autorizadas. | FR-4.5.1, FR-4.5.3, FR-4.5.4, FR-4.7.1 a FR-4.7.3, FR-4.9.1 |
| E9 — Publicação por condomínio | O administrador do condomínio publica identidade e conteúdo do próprio ambiente e consulta o histórico dessas mudanças. | FR-4.8.1, FR-4.8.4, FR-4.8.5, FR-4.9.2 |

## Sequência e critérios transversais

- **Primeira fatia de integração sugerida:** E1.4 e E1.6 habilitam a aprovação de cadastro. E3.1 leva a entrada por [QR](https://pt.wikipedia.org/wiki/Código_QR) do Android ao serviço de autorização e registro de visita. A [UI](https://pt.wikipedia.org/wiki/Interface_do_utilizador) e os testes com repositório local são evidência de protótipo. A aceitação de produção exige validação com o controlador da porta.
- E6.1 usa os caminhos de entrada de E3.1 e E3.2. E6.2 usa a carteira de E5 no pagamento com saldo. A compra no [PDV](https://en.wikipedia.org/wiki/Point_of_sale) tem suas próprias histórias de ativação, pedido e Pix em E4.
- Para histórias com UI, consultar o design system oficial, usar componentes Pertin e validar tema, estados de erro, semântica acessível, fonte ampliada e janelas compactas e expandidas. Fluxos que dependem de postura precisam de teste da transição em dobrável. Aplicar UX-01 a UX-03 e UX-08 e os requisitos de desempenho e acessibilidade do [PRD](https://en.wikipedia.org/wiki/Product_requirements_document).
- Para histórias integradas, definir contratos versionados, estados de falha e verificação de autorização por conta e loja. Para pagamentos, incluir testes de duplicidade, resultado incerto e conciliação. Aplicar RNF-01, RNF-03, RNF-04 e RNF-06 junto ao fluxo correspondente.
- A preparação da sprint depende dos contratos e validações de cada história. As [propostas para as integrações](research/technical-integracoes-v1-2026-12-01/research.md) registram opções para QR e porta, Pix e cartão, conciliação no PDV e demais decisões operacionais.

## Histórias de usuário

### E1 — Conta do morador e aprovação

#### E1.1 — Criar conta e acompanhar análise

Como novo morador, quero criar minha conta e consultar o que já está disponível para me preparar para usar a quitanda. **FR-4.0.1, FR-4.0.2, FR-4.0.5.**

- **Dado** uma sessão ausente, **quando** abro o app, **então** vejo a marca e as ações Entrar e Ainda não tenho uma conta.
- **Dado** dados válidos e vínculo confirmado com a loja e o condomínio, **quando** concluo o cadastro, **então** minha conta fica pendente de aprovação.
- **Dado** uma conta pendente, **quando** uso o app ou tento iniciar uma compra, **então** posso editar perfil, consultar catálogo e [FAQ](https://pt.wikipedia.org/wiki/FAQ), e o servidor restringe abertura por [QR](https://pt.wikipedia.org/wiki/Código_QR) e início de compra.

#### E1.2 — Entrar com PIN e lembrar e-mail

Como morador cadastrado, quero entrar com meu e-mail e [PIN](https://pt.wikipedia.org/wiki/Número_de_identificação_pessoal) para acessar minha conta com segurança. **FR-4.0.6, FR-4.0.7.**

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
- **Dado** um administrador do condomínio, **quando** tenta abrir os módulos de contas, vínculos ou permissões, **então** a [UI](https://pt.wikipedia.org/wiki/Interface_do_utilizador) não os mostra e o servidor rejeita a operação.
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
- **Dado** qualquer tela de morador no backoffice, **quando** exibo o [CPF](https://pt.wikipedia.org/wiki/Cadastro_de_Pessoas_Físicas), **então** ele aparece mascarado, inclusive nos modais de análise, edição e exclusão.
- **Dado** um cadastro aprovado, **quando** o morador volta ao fluxo de entrada, **então** o acesso por QR e a compra pelo app passam a respeitar a aprovação sem exigir novo cadastro.
- **Dado** um cadastro de loja fora dos meus vínculos, **quando** tento decidir pela UI ou [API](https://pt.wikipedia.org/wiki/Interface_de_programação_de_aplicações), **então** a operação é rejeitada.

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

Como morador aprovado, quero seguir para a compra com a porta aberta para usar o app ou o [PDV](https://en.wikipedia.org/wiki/Point_of_sale) sem escanear a porta. **FR-4.2.2.**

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

- **Dado** que a carteira foi carregada, **quando** abro a tela, **então** vejo o saldo em [BRL](https://pt.wikipedia.org/wiki/Real_%28moeda_brasileira%29) e o extrato da minha própria conta, com data, valor e identificação de cada lançamento.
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

- **Dado** um ambiente autorizado, **quando** edito visual, textos ou conteúdo no [CMS](https://pt.wikipedia.org/wiki/Sistema_de_gerenciamento_de_conteúdo), **então** o rascunho é preservado até a publicação.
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
