---
title: "Prontidão de implementação — Pertin"
date: 2026-12-12
updated: 2026-12-13
workflow: bmad-sprint-planning
intent: readiness
verdict: FAIL
scope: "Planejamento integrado da V1: morador, PDV, backoffice e backend"
---

# Prontidão de implementação do Pertin

**Veredito: FAIL para iniciar a implementação integrada da V1 com o planejamento atual.** Ainda há decisões funcionais, contratos de integração e critérios de aceite em aberto. RDY-01 a RDY-03 foram reconciliados documentalmente em 2026-12-13; RDY-04 a RDY-11 permanecem abertos. A atualização visual está incorporada, mas ainda faltam reconciliar regras de produto, completar critérios de aceite e definir os contratos das integrações.

Esta auditoria entrega o diagnóstico de prontidão. Preserva requisitos, histórias, decisões e status existentes. O acompanhamento de sprint permanece sem geração.

## Decisões confirmadas — 2026-12-13

| Achado | Estado | Decisão incorporada |
| --- | --- | --- |
| RDY-01 | **Concluída** | A arquitetura oficial é a base existente do backend: monólito modular TypeScript, Fastify/Zod, Drizzle/mysql2 e MySQL. O PRD registra o que já existe e distingue integrações e infraestrutura pendentes. |
| RDY-02 | **Concluída** | Removidas as proibições de disponibilidade, falta, quantidade e nível de estoque no catálogo. PRD, EXPERIENCE e E2.1 passam a permitir esses dados da loja, mantendo o catálogo informativo. |
| RDY-03 | **Concluída** | O morador informa CPF no totem para vincular o pedido à sua conta, conforme a FAQ do Claude. Pix confirma o pagamento do pedido; o vínculo não depende do CPF retornado pelo provedor. |

Fontes atualizadas: [PRD](prds/prd-Pertin-2026-10-28/prd.md), [adendo](prds/prd-Pertin-2026-10-28/addendum.md), [EXPERIENCE](ux-designs/ux-Pertin-2026-11-05/EXPERIENCE.md), [épicos e andamento](epics.md#andamento-das-tasks) e [contrato do PDV](architecture/architecture-Pertin-2026-11-28/carrinho-pdv.md).

Os três conflitos estão resolvidos no planejamento. Isso não comprova conclusão das histórias nem homologação do terminal ou dos pagamentos. A hospedagem de produção continua como pendência própria de infraestrutura, conforme [hospedagem](architecture/architecture-Pertin-2026-11-28/hospedagem.md); adotar o código existente não aprova nem comprova infraestrutura AWS. Os oito demais achados continuam abertos e o gate global não foi reexecutado.

## Registro histórico de bmad-architecture — 2026-12-12

A execução posterior de `bmad-architecture` encontrou os ADRs 0001–0003 aceitos no backend e incorporou Fastify/Zod/Drizzle/MySQL e o isolamento sem RLS à [arquitetura central](architecture/architecture-Pertin-2026-11-28/ARCHITECTURE-SPINE.md), à [stack](architecture/architecture-Pertin-2026-11-28/stack-tecnica.md), ao RNF-03 do PRD e às referências dos épicos. O corpo dos achados abaixo preserva o diagnóstico original; as antigas referências a PostgreSQL/RLS, Express e Prisma foram substituídas nos documentos normativos afetados.

**Situação em 12/12, superada pela decisão de stack em 13/12: RDY-01 estava parcialmente reconciliado.** A [hospedagem](architecture/architecture-Pertin-2026-11-28/hospedagem.md) ainda registra a decisão histórica de Google Cloud e a proposta AWS, aguardando a escolha solicitada ao usuário. A arquitetura permanece em revisão, sem presumir aprovação ou implantação de AWS.

A revisão também distinguiu requisitos planejados de CI/clientes/versões das capacidades já verificadas e registrou a divergência entre a convenção monetária `bigint`/`MoneyDto` e os campos numéricos de carteira observados. Essa divergência exige reconciliação antes das histórias financeiras e não foi corrigida no código. Naquela revisão, os demais achados do readiness continuavam abertos; não houve nova execução do gate global nem geração de sprint.

## Método e fontes

- Aplicada a intenção `readiness` da [skill instalada](.agents/skills/bmad-sprint-planning/SKILL.md) e seu [critério de prontidão](.agents/skills/bmad-sprint-planning/references/readiness-gate.md): seria possível implementar os épicos sem inventar decisões não registradas?
- Configuração resolvida pelos scripts locais: planejamento na raiz de `pertin-docs`, conhecimento em `architecture/`, implementação padrão em `platforms/android/implementation-artifacts/`. Hooks de ativação, fatos persistentes e ação de conclusão estão vazios.
- Planejamento inspecionado: [PRD](prds/prd-Pertin-2026-10-28/prd.md), [adendo](prds/prd-Pertin-2026-10-28/addendum.md), [brief](briefs/brief-Pertin-2026-10-21/brief.md), seu [adendo](briefs/brief-Pertin-2026-10-21/addendum.md), [épicos](epics.md), cinco documentos de arquitetura, [EXPERIENCE](ux-designs/ux-Pertin-2026-11-05/EXPERIENCE.md), [contrato visual](design-system/DESIGN.md), [changelog do design system](design-system/CHANGELOG.md), [pesquisa de integrações](research/technical-integracoes-v1-2026-12-01/research.md) e registros Android migrados.
- Handoff inspecionado: [índice](https://github.com/thiagodz/pertin-design/blob/15e53afc194d7e9337d5bf98b4f453955456295c/telas/INDICE.md), [notas](https://github.com/thiagodz/pertin-design/blob/15e53afc194d7e9337d5bf98b4f453955456295c/telas/NOTAS.md), fluxos e presets dos HTMLs, composição do protótipo e tokens da revisão `15e53afc194d7e9337d5bf98b4f453955456295c`.
- Verificação adicional limitada ao backend existente: stack declarada, criação do servidor HTTP, conexão com o banco e limites de implementação descritos nos módulos. Revisão `a32684dbc241940e8403c4141d23ee9d0cbd96bb`, sem alterações locais nos arquivos citados.
- O planejamento foi avaliado no working tree, incluindo a centralização e as alterações documentais locais posteriores ao commit `0e06c652fc02653e5c02469d625d4983beaa2423`. Os números de linha citados correspondem a esta leitura de 2026-12-12.

O diagnóstico se baseia em leitura de fontes e conferências de rastreabilidade. Não executa os protótipos no ambiente Claude, testes de aplicação, pagamentos reais ou homologação de hardware; também não reavalia a conclusão dos épicos a partir do código inteiro.

## Evidências positivas

- Existem **9 épicos e 34 histórias**. Os **37 requisitos FR** do PRD aparecem explicitamente nas histórias; não foram encontrados IDs FR desconhecidos. As quatro capacidades de carteira `CAR-01` a `CAR-04` também são referenciadas. A presença da referência não demonstra cobertura integral dos critérios.
- A carteira tem decisão de inclusão na V1 registrada nos [épicos](epics.md), linha 18, e capacidades próprias, linhas 68 em diante. Sua ausência como capítulo próprio do PRD não foi tratada como funcionalidade sem autorização.
- Os [tokens oficiais](design-system/tokens.json) correspondem ao export do Claude. CardBrand, CategoryItem, CalloutCard e PageIndicator têm especificações oficiais. Seleção em 500/700, lixeira `danger`, truncamento e compartilhamento de comprovante já foram incorporados documentalmente.
- Entrada por QR fixo, opção **A porta está aberta**, checkout presencial com saldo/Pix, compartilhamento e saída pelo botão físico têm direção funcional registrada no PRD e nos épicos.
- O carrinho do **PDV** já tem especificação de persistência, revisão, reenvio, finalização e recuperação em [carrinho-pdv](architecture/architecture-Pertin-2026-11-28/carrinho-pdv.md). Essa política não pode ser aplicada automaticamente ao pedido do app do morador.
- O handoff cobre o app do morador. Ausência de telas Claude de PDV ou backoffice não foi classificada, isoladamente, como bloqueio: decisões já registradas podem sustentar implementação, e lacunas relevantes devem ser detalhadas por história.

## Achados de prioridade alta

### RDY-01 — Arquitetura do backend adotada

**Estado: Concluída em 2026-12-13, no escopo de reconciliação documental.** O responsável pelo produto confirmou a arquitetura já implementada no backend como referência oficial. As antigas premissas de Express/Prisma/PostgreSQL/RLS foram substituídas; a base adotada é monólito modular TypeScript, Fastify 5, Zod, Drizzle ORM, mysql2 e MySQL 8.4, com autorização e isolamento por loja sem RLS.

**Evidência atual.** Conferidos os ADRs aceitos 0001–0003, o [servidor HTTP](https://github.com/EricksonMoura45/pertin-backend/blob/a32684dbc241940e8403c4141d23ee9d0cbd96bb/src/platform/http/app.ts), a [persistência MySQL](https://github.com/EricksonMoura45/pertin-backend/blob/a32684dbc241940e8403c4141d23ee9d0cbd96bb/src/platform/db/database.ts) e a [composição dos módulos](https://github.com/EricksonMoura45/pertin-backend/blob/a32684dbc241940e8403c4141d23ee9d0cbd96bb/src/main/container.ts). O [PRD](prds/prd-Pertin-2026-10-28/prd.md#base-técnica-adotada-e-estado-da-implementação) registra a base existente e seus limites; a [arquitetura central](architecture/architecture-Pertin-2026-11-28/ARCHITECTURE-SPINE.md) permanece a referência técnica.

**Limites preservados.** `payments` e `pos` ainda estão a implementar e a carteira usa `FakePaymentGateway`. A hospedagem e a preparação de produção permanecem em aberto, sem reabrir a stack adotada nem presumir implantação de AWS. A divergência de representação monetária continua em RDY-05.

### RDY-02 — Estoque permitido no catálogo

**Estado: Concluída em 2026-12-13, no escopo de decisão e alinhamento do planejamento.** O responsável pelo produto determinou remover as proibições de disponibilidade, indicação de falta, quantidade e nível de estoque. O EXPERIENCE também continha a restrição e foi atualizado para refletir essa decisão explícita.

**Regra vigente.** PRD, EXPERIENCE e E2.1 permitem exibir os dados de estoque da loja, incluindo disponível, últimas unidades e esgotado. A fonte é o catálogo do backend, cujo [schema de resposta](https://github.com/EricksonMoura45/pertin-backend/blob/a32684dbc241940e8403c4141d23ee9d0cbd96bb/src/modules/catalog/http/schemas.ts) já expõe `stockQty`. O catálogo permanece informativo, sem compra remota ou reserva; avisos enviados por moradores não alteram o estoque automaticamente.

### RDY-03 — CPF informado no totem identifica a compra

**Estado: Concluída em 2026-12-13, no escopo de decisão e alinhamento do planejamento.** Adotado o fluxo da [FAQ do Claude](https://github.com/thiagodz/pertin-design/blob/15e53afc194d7e9337d5bf98b4f453955456295c/telas/Faq.dc.html#L107): o morador informa CPF no totem e paga com Pix na maquineta. Após a confirmação, a compra vinculada à conta aparece no histórico **No totem**.

**Regra vigente.** A primeira leitura de produto inicia o pedido. O CPF informado durante a finalização identifica a conta do morador; a tentativa Pix se vincula ao pedido e comprova seu pagamento. A identificação do morador não depende dos dados pessoais retornados pelo Pix. PRD, adendo, EXPERIENCE, E3.2, E4.4, E7.1 e o contrato do carrinho físico foram alinhados.

**Limite preservado.** Compra paga sem vínculo seguro com uma conta segue para revisão operacional e fica fora do histórico até atribuição, sem associação por proximidade ou ordem temporal. A definição de produto está encerrada; contrato técnico e homologação do terminal permanecem em RDY-06.

### RDY-04 — Sessão, descarte do pedido e recuperação de pagamento não estão reconciliados

**Evidências.** As [notas do Claude](https://github.com/thiagodz/pertin-design/blob/15e53afc194d7e9337d5bf98b4f453955456295c/telas/NOTAS.md#L187) mandam limpar o pedido ao fechar o app e, após 15 minutos minimizado, pedir login e voltar ao pedido vazio. A linha 331 aplica o prazo à sessão. A [pesquisa de integração](research/technical-integracoes-v1-2026-12-01/research.md), linha 22, propõe expiração por inatividade com aviso/retomada e preservação de tentativa de pagamento pendente. [EXPERIENCE](ux-designs/ux-Pertin-2026-11-05/EXPERIENCE.md), linha 131, mantém validade e abandono em aberto.

[E6.1](epics.md), linha 351, cobre montagem e cancelamento; [E6.2](epics.md), linha 360, cobre Pix. Não especificam o resultado de fechar, minimizar, expirar sessão, voltar por outro processo ou receber confirmação financeira depois desses eventos.

**Impacto.** Duas implementações podem perder ou recuperar dados de maneiras diferentes e mostrar resultados diferentes para uma tentativa já criada.

**Decisão necessária.** Separar sessão de autenticação, rascunho, pedido e tentativa financeira. Definir a origem e o marco dos prazos, aviso, dados preservados, retomada e apresentação de confirmação tardia, antes de detalhar os critérios de E6.1/E6.2.

**Workflow de correção:** `bmad-architecture` e `bmad-ux`, seguido de critérios em `bmad-create-epics-and-stories`.

### RDY-05 — A política financeira ainda não sustenta todas as mensagens do handoff

**Evidências.** [E6.2](epics.md), linha 361, e o [PRD](prds/prd-Pertin-2026-10-28/prd.md), linha 330, registram pagamentos posteriores para conciliação. A [tela de duplicidade](https://github.com/thiagodz/pertin-design/blob/15e53afc194d7e9337d5bf98b4f453955456295c/telas/Compra.dc.html#L248) afirma que nenhum valor a mais foi cobrado. Falta distinguir a tentativa impedida antes da cobrança de duas confirmações financeiras efetivamente recebidas.

A [carteira](https://github.com/thiagodz/pertin-design/blob/15e53afc194d7e9337d5bf98b4f453955456295c/telas/Saldo.dc.html#L379) aplica R$ 10 a R$ 500. As [notas](https://github.com/thiagodz/pertin-design/blob/15e53afc194d7e9337d5bf98b4f453955456295c/telas/NOTAS.md#L211) dizem que esses limites precisam de confirmação. [E5](epics.md), linha 114, mantém limites, tokenização e estorno em aberto. A [FAQ](https://github.com/thiagodz/pertin-design/blob/15e53afc194d7e9337d5bf98b4f453955456295c/telas/Faq.dc.html#L111) afirma não devolução do saldo, e a [exclusão de conta](https://github.com/thiagodz/pertin-design/blob/15e53afc194d7e9337d5bf98b4f453955456295c/telas/Perfil.dc.html#L210) anuncia perda do valor. A [pesquisa](research/technical-integracoes-v1-2026-12-01/research.md), linha 28, ainda propõe fechar essa política.

**Impacto.** UI, ledger e atendimento podem assumir consequências financeiras diferentes. Limites do exemplo não são uma decisão comercial confirmada.

**Decisões necessárias.** Aprovar limites e escopo de uso da carteira, destino do saldo na exclusão e tratamento de cancelamento, duplicidade e conciliação. Definir quais estados permitem afirmar ausência de cobrança adicional e quais exigem outra mensagem. Completar os critérios de E1.7/E5/E6.2 com os resultados acordados.

**Workflow de correção:** `bmad-prd`, seguido de `bmad-architecture` e critérios financeiros de aceite.

### RDY-06 — As integrações precisam de decisões verificáveis para as histórias completas

**Evidências.** O [adendo](prds/prd-Pertin-2026-10-28/addendum.md), linhas 34 e 36, mantém fornecedor/interface do PDV e da porta em aberto; os eventos Pix permanecem em aberto; o identificador do morador foi definido em 13/12 como CPF informado no totem (RDY-03). Os [épicos](epics.md), linha 115, reconhecem a falta dos contratos. A [pesquisa](research/technical-integracoes-v1-2026-12-01/research.md), linha 14, distingue solicitação de destravamento de confirmação de abertura; a linha 36 exige confirmar capacidades do terminal instalado.

[E3.3](epics.md), linha 270, depende de evento de saída que encerre a visita. A [saída no PRD](prds/prd-Pertin-2026-10-28/prd.md), linha 239, funciona sem identificação adicional. Falta registrar como os eventos disponíveis serão relacionados às visitas nesse modelo. A [carteira do backend](https://github.com/EricksonMoura45/pertin-backend/blob/a32684dbc241940e8403c4141d23ee9d0cbd96bb/src/modules/wallet/README.md#L3) explicita `FakePaymentGateway` na revisão inspecionada.

**Impacto.** Existem contratos internos e partes implementadas, mas a documentação ainda não permite garantir as capacidades externas exigidas para concluir E3/E4/E5/E6. A disponibilidade de endpoints ou mocks não encerra essa decisão de integração.

**Decisões necessárias.** Documentar formato do QR, resultados da controladora, modelo de evento de saída, identidade da tentativa, estados/webhooks e capacidades do terminal/provedor selecionado. Distinguir tarefas de definição de contrato, implementação com adaptadores substitutos e homologação real. Preservar QR fixo, porta aberta sem prova de presença e saída livre pelo botão, conforme as decisões vigentes.

**Workflow de correção:** `bmad-architecture`; usar pesquisa técnica apenas para questões que dependam do equipamento ou provedor efetivamente escolhido.

## Achados de prioridade média

### RDY-07 — O comportamento de lembrar e-mail e biometria tem duas versões oficiais

**Evidências.** O [PRD](prds/prd-Pertin-2026-10-28/prd.md), linha 147, e [E1.2](epics.md), linha 176, tratam lembrar e-mail como opção. O [Claude](https://github.com/thiagodz/pertin-design/blob/15e53afc194d7e9337d5bf98b4f453955456295c/telas/Main.dc.html#L74) oferece checkbox “Lembrar e-mail”. [EXPERIENCE](ux-designs/ux-Pertin-2026-11-05/EXPERIENCE.md), linha 67, diz que lembrar é automático e que a opção do formulário serve para biometria. A linha 48 admite ação de exibir/ocultar senha quando disponível, enquanto as [notas do handoff](https://github.com/thiagodz/pertin-design/blob/15e53afc194d7e9337d5bf98b4f453955456295c/telas/NOTAS.md#L37) dizem que a senha nunca é exibida.

**Encaminhamento.** Reconciliar opção de lembrança, comportamento após cadastro/logout, elegibilidade da biometria e apresentação do PIN; explicitar uma única regra de aceite para E1.2. `bmad-ux`, com `bmad-prd` se houver mudança funcional.

### RDY-08 — Há cobertura nominal de requisitos, mas falta detalhamento de fluxos completos

**Evidências.** [E1.3](epics.md), linha 182, verifica solicitação/envio do link. O [fluxo NovaSenha](https://github.com/thiagodz/pertin-design/blob/15e53afc194d7e9337d5bf98b4f453955456295c/telas/NovaSenha.dc.html#L155) inclui criar, confirmar, salvar, expiração, divergência e senha fácil. As [notas](https://github.com/thiagodz/pertin-design/blob/15e53afc194d7e9337d5bf98b4f453955456295c/telas/NOTAS.md#L100) indicam 30 minutos para o link, ainda a confirmar.

[E7.4](epics.md), linha 397, e o [PRD](prds/prd-Pertin-2026-10-28/prd.md), linha 357, exigem envio/acompanhamento de relato. O [detalhe do histórico do handoff](https://github.com/thiagodz/pertin-design/blob/15e53afc194d7e9337d5bf98b4f453955456295c/telas/Historico.dc.html#L108) apresenta compra/itens e informação do totem, sem definir a composição do relato e seu acompanhamento. [E8.1](epics.md), linha 406, inclui aviso de falta; o [catálogo do Claude](https://github.com/thiagodz/pertin-design/blob/15e53afc194d7e9337d5bf98b4f453955456295c/telas/Catalogo.dc.html#L243) detalha sugestão, sem fluxo equivalente explícito de aviso de falta.

**Encaminhamento.** Completar E1.3 com o resultado da redefinição e os erros relevantes; decidir validade/uso do link. Detalhar composição e estados de relato e aviso de falta, aproveitando componentes existentes. Definir também critérios verificáveis para edição de perfil e preferências descritas em UX. A falta de uma tela no handoff não remove requisitos aprovados. `bmad-ux` e `bmad-create-epics-and-stories`.

### RDY-09 — Tutorial, notificações e manutenção precisam de uma sequência e um escopo comuns

**Evidências.** As [notas do tutorial](https://github.com/thiagodz/pertin-design/blob/15e53afc194d7e9337d5bf98b4f453955456295c/telas/NOTAS.md#L349) o colocam antes da Home, uma vez após login. A linha 345 diz que não está ligado ao protótipo. A [composição App](https://github.com/thiagodz/pertin-design/blob/15e53afc194d7e9337d5bf98b4f453955456295c/telas/App.dc.html#L79) vai do primeiro login/cadastro à permissão e depois à Home. A [pesquisa](research/technical-integracoes-v1-2026-12-01/research.md), linha 42, propõe Home primeiro, tutorial dispensável pela Ajuda e notificações em contexto. [EXPERIENCE](ux-designs/ux-Pertin-2026-11-05/EXPERIENCE.md), linha 133, deixa a sequência em aberto. [UX-09](epics.md), linha 108, condiciona o tutorial à priorização.

As [notificações](https://github.com/thiagodz/pertin-design/blob/15e53afc194d7e9337d5bf98b4f453955456295c/telas/Notificacoes.dc.html#L160) também incluem campanha e reposição; o [PRD](prds/prd-Pertin-2026-10-28/prd.md), linha 483, exclui campanhas por perfil. Essa amostra não autoriza criar personalização. A [tela de manutenção](https://github.com/thiagodz/pertin-design/blob/15e53afc194d7e9337d5bf98b4f453955456295c/telas/Erros.dc.html#L86) promete compra normal no totem, mas o [PRD](prds/prd-Pertin-2026-10-28/prd.md), linha 290, exige backend disponível para iniciar a cobrança.

**Encaminhamento.** Definir ordem, elegibilidade, marca de conclusão e reapresentação do tutorial; relacionar permissão às preferências. Delimitar tipos de notificação e origem das mensagens. Condicionar a orientação de manutenção ao componente indisponível e à capacidade real do PDV. Atualizar E2.4 e critérios transversais com `bmad-ux`/`bmad-create-epics-and-stories`.

### RDY-10 — A abrangência dos RNFs ainda não virou um plano verificável de entrega

**Evidências.** O [PRD](prds/prd-Pertin-2026-10-28/prd.md), linha 495, exige AA e AAA financeiro quando viável. [EXPERIENCE](ux-designs/ux-Pertin-2026-11-05/EXPERIENCE.md), linha 81, exige todos os critérios aplicáveis A/AA/AAA em cada release. Os próprios [épicos](epics.md), linha 116, registram essa diferença.

O [RNF-06](prds/prd-Pertin-2026-10-28/prd.md), linha 523, exige painel de saúde, e as linhas 524 e 525 exigem alertas e status externo. [Monitoramento](architecture/architecture-Pertin-2026-11-28/monitoramento.md), linha 12, detalha a superfície. No backlog, o tema aparece no resumo RNF-06, linha 86, sem história com critérios específicos para essa entrega. O ponto se refere ao planejamento de entrega; não afirma ausência de logs implementados no backend.

**Encaminhamento.** Definir a meta de acessibilidade vigente, sua matriz de validação e a cobertura das histórias. Alocar painel, alertas, status e preparação operacional a trabalho verificável, com responsável, dependências e aceite. `bmad-prd` e `bmad-create-epics-and-stories`.

### RDY-11 — O sequenciamento e a preparação das plataformas precisam ser explicitados

**Evidências.** [E2.4](epics.md), linha 245, depende de saldo e histórico, detalhados depois em E5.1 e E7.1. [E6.3](epics.md), linha 368, verifica histórico completo, cuja história E7.1 vem depois. A [sequência proposta](epics.md), linha 152, prioriza E1.4/E1.6/E3.1, sem ordenar todas essas dependências. A [stack](architecture/architecture-Pertin-2026-11-28/stack-tecnica.md), linha 8, ainda deixa framework/renderização web em aberto.

**Encaminhamento.** Ordenar histórias por dependências reais ou ajustar suas fronteiras de aceite, preservando os identificadores. Definir o alvo web antes da primeira história que dependa dele. Registrar quais entregas são de Android, backend, backoffice e PDV e quais dependem de homologação. A ordem atual dos títulos não deve ser interpretada como uma sequência automaticamente executável. `bmad-architecture` e `bmad-create-epics-and-stories`.

## Matriz dos fluxos do Claude

| Fluxo | Correspondência principal | Resultado da comparação |
| --- | --- | --- |
| Login | FR-4.0.5/6/7; E1.1/E1.2 | PIN de seis dígitos e avanço automático têm base; lembrança/biometria requer RDY-07. |
| Cadastro | FR-4.0.1/2/3; E1.1/E1.6 | Aprovação e acesso informativo são compatíveis. Complemento único tem ação Pular. Localização recusada permite busca; “Localização incompatível” permite continuar. Não foi inferida obrigação de presença física. |
| Recuperação/Nova senha | FR-4.0.8; E1.3 | Envio coberto; redefinição e validade precisam de aceite completo, RDY-08. |
| Scan de entrada | FR-4.2.1/2; E3.1/E3.2 | Direção de produto compatível; resultados e integração dependem de RDY-06. |
| Home | UX-06; E2.4 | Composição compatível; saldo/histórico, notificações e sequência dependem de RDY-09/RDY-11. |
| Catálogo e sugestão | FR-4.1.1; FR-4.7.1/2; E2.1/E8.1 | Consulta sem compra remota e exibição de estoque autorizadas (RDY-02 resolvido); aviso de falta precisa de detalhamento, RDY-08. |
| Compra | FR-4.3.7/8; E6 | Leitura, saldo/Pix e comprovante compatíveis; persistência e tratamento financeiro precisam de RDY-04/RDY-05. |
| Carteira | CAR-01/2/3/4; E5 | Capacidades autorizadas; limites, saldo residual e provedor permanecem em RDY-05/RDY-06. |
| Histórico | FR-4.4.1/5; E7.1/E7.4 | Canais compatíveis e CPF informado no totem definido (RDY-03 resolvido); relato de problema depende de RDY-08 e homologação do totem de RDY-06. |
| FAQ | FR-4.1.4; E2.3 | Regra de preço e CPF informado no totem alinhados (RDY-03 resolvido); política de saldo continua em RDY-05. |
| Perfil | FR-4.0.2/4; E1.1/E1.7 e UX-09 | Exclusão com carência compatível; saldo, preferências e edição requerem RDY-05/RDY-08. |
| Notificações/permissão | UX-06/08; E2.4 | Leitura e destino têm base; escopo, origem e momento da permissão requerem RDY-09. |
| Erros gerais | RNF-04; UX-08 | Recuperação e atualização têm base; sessão e promessa de disponibilidade do PDV exigem RDY-04/RDY-09. |
| Tutorial | UX-09 | Conteúdo e componentes documentados; prioridade, ordem e persistência precisam de RDY-09. |

## Pendências históricas e limites da interpretação

- O [adendo antigo do brief](briefs/brief-Pertin-2026-10-21/addendum.md), linha 51, ainda registra facial principal/QR fallback, mas o PRD e os [épicos](epics.md), linha 16, registram QR fixo. Essa nota antiga foi tratada como histórico superado, não como motivo para reabrir o meio de entrada.
- O [deferred-work migrado](platforms/android/implementation-artifacts/deferred-work.md), linha 2, menciona cartão em MVP 2. Os registros de plataforma são históricos e a inclusão posterior de recarga por cartão na V1 está explícita nos épicos. Recomenda-se indicar a substituição da nota antiga quando o planejamento for reconciliado.
- As notas Claude também contêm observações antigas sobre links que ainda não existiam. Foram conferidas contra os HTMLs. Por exemplo, cadastro e navegação já têm callbacks na composição App. O aviso de distância e o campo opcional foram conferidos antes de atribuir qualquer bloqueio.
- Os seis estados de erros gerais citados pelo índice existem em `telas/estados/`. Sua localização não foi tratada como ausência do fluxo.
- Os quatro componentes novos e as diferenças visuais já incorporadas não foram reclassificados como requisitos funcionais pendentes. A implementação desses componentes no app é trabalho posterior e não foi validada nesta auditoria.
- A ausência de `sprint-status.yaml` é esperada antes do planejamento de sprint; não foi usada como justificativa do FAIL. Tampouco a ausência de uma integração já construída, isoladamente, impede planejar: o problema são decisões e resultados ainda indefinidos para histórias que dependem deles.

## Próxima sequência BMAD recomendada

1. Prosseguir com RDY-04 e RDY-05: definir ciclo do pedido/sessão e política financeira, preservando as decisões já confirmadas de RDY-01 a RDY-03.
2. Fechar contratos ou registrar entregas explícitas de definição/homologação para RDY-06. O CPF informado no totem já é uma decisão de produto; o contrato deve implementá-la.
3. Reconciliar UX e detalhar aceite/dependências de RDY-07 a RDY-11, preservando os identificadores. A hospedagem continua pendente antes do provisionamento dos ambientes gerenciados.
4. Executar novamente **bmad-sprint-planning, intenção readiness** quando as decisões do escopo escolhido estiverem fechadas. Para PASS, as histórias selecionadas precisam de resultados decididos, dependências satisfeitas ou explícitas e critérios verificáveis.
5. Após PASS, executar o planejamento da plataforma escolhida e então usar **bmad-build** por história.

Podem avançar entregas delimitadas de documentação, contratos e componentes visuais já decididos. Este relatório não concede PASS a uma fatia específica: ela ainda precisa ser selecionada e passar pela mesma verificação com escopo explícito.

## Verificação da auditoria original — 2026-12-12

- Resolvidas configuração central e customizações da skill, sem hooks adicionais.
- Conferidas referências exatas de FR entre os cabeçalhos do PRD e as seções das histórias: 37 presentes, nenhum desconhecido; quatro referências CAR presentes.
- Conferida equivalência dos tokens JSON oficiais com os do handoff e existência das quatro novas especificações.
- Conferidos os fluxos por notas, presets, composição e trechos de lógica relevantes. Consultas textuais nos 17 HTMLs de fluxo não localizaram ações explícitas de relato de compra, aviso de falta ou biometria; os achados são de cobertura do handoff e do planejamento.
- Criado somente este relatório. Fontes oficiais, artefatos Claude, código e status de entrega foram preservados. Sem geração de acompanhamento de sprint e sem execução de testes de aplicação.

## Verificação da reconciliação — 2026-12-13

Revisão documental focada nas três decisões: base técnica confrontada com os arquivos citados do backend; regras de estoque e CPF alinhadas entre PRD, UX, histórias e andamento; IDs FR e de histórias preservados. Sem testes de aplicação, alterações no backend/design ou nova execução do gate global.
