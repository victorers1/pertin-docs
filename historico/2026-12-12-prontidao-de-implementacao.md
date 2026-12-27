---
title: "Prontidão de implementação — Pertin"
date: 2026-12-12
updated: 2026-12-14
workflow: bmad-sprint-planning
intent: readiness
verdict: FAIL
scope: "Planejamento integrado da V1: morador, PDV, backoffice e backend"
---

# Prontidão de implementação do Pertin

**Veredito da auditoria integrada da V1 — FAIL.** RDY-01 a RDY-05 foram reconciliados documentalmente. RDY-09 foi definido em 19/12, e a parte de framework web da RDY-11, em 27/12. O restante de RDY-06 e RDY-11 e RDY-07, RDY-08 e RDY-10 permanecem abertos. A atualização visual está incorporada. A implementação integrada ainda depende de decisões funcionais, contratos de integração e critérios de aceite.

> **Como ler este relatório.** A auditoria é de 12/12/2026. As contagens (34 histórias e 37 requisitos FR) e os números de linha citados se referem aos arquivos daquela data. Em 27/12/2026 são 36 histórias e 39 requisitos FR. Este relatório não é mais atualizado: o estado atual está em [andamento das tasks](../andamento.md) e em [decisões e bloqueios](../decisoes.md).

Esta auditoria entrega o diagnóstico de prontidão. Preserva requisitos, histórias, decisões e status existentes. O acompanhamento de sprint permanece sem geração.

## Decisões confirmadas — 2026-12-13

| Achado | Estado | Decisão incorporada |
| --- | --- | --- |
| RDY-01 | **Concluída** | A arquitetura oficial é a base existente do backend: monólito modular TypeScript, Fastify/Zod, Drizzle/mysql2 e MySQL. O PRD registra o que já existe e distingue integrações e infraestrutura pendentes. |
| RDY-02 | **Concluída** | Removidas as proibições de disponibilidade, falta, quantidade e nível de estoque no catálogo. PRD, EXPERIENCE e E2.1 passam a permitir esses dados da loja, mantendo o catálogo informativo. |
| RDY-03 | **Concluída** | O morador informa CPF no totem para vincular o pedido à sua conta, conforme a FAQ do Claude. Pix confirma o pagamento do pedido; o vínculo não depende do CPF retornado pelo provedor. |

Fontes atualizadas: [PRD](../prds/prd-Pertin-2026-10-28/prd.md), [adendo](2026-10-28-adendo-prd.md), [EXPERIENCE](../ux-designs/ux-Pertin-2026-11-05/EXPERIENCE.md), [épicos e andamento](../andamento.md) e [contrato do PDV](../architecture/architecture-Pertin-2026-11-28/carrinho-pdv.md).

As três decisões acima resolvem conflitos de planejamento. A hospedagem de produção foi decidida em 21/12 (Google Cloud); a preparação da infraestrutura continua pendente. [Hospedagem](../architecture/architecture-Pertin-2026-11-28/hospedagem.md)

## Critério para as próximas decisões

Para as próximas escolhas deste relatório, o responsável pelo produto orientou adotar **o que for mais fácil de implementar tecnicamente para um MVP**. Reaproveite os fluxos, componentes e contratos disponíveis que atendam aos requisitos aprovados. Priorize o tempo até o lançamento.

## Registro histórico de bmad-architecture — 2026-12-12

A execução posterior de `bmad-architecture` encontrou os ADRs 0001–0003 aceitos no backend e incorporou Fastify/Zod/Drizzle/MySQL e o isolamento sem RLS à [arquitetura central](../architecture/architecture-Pertin-2026-11-28/ARCHITECTURE-SPINE.md), à [stack](../architecture/architecture-Pertin-2026-11-28/stack-tecnica.md), ao RNF-03 do PRD e às referências dos épicos. O corpo dos achados abaixo preserva o diagnóstico original; as antigas referências a PostgreSQL/RLS, Express e Prisma foram substituídas nos documentos normativos afetados.

**Situação em 12/12, superada pela decisão de stack em 13/12: RDY-01 estava parcialmente reconciliado.** A [hospedagem](../architecture/architecture-Pertin-2026-11-28/hospedagem.md) ainda registra a decisão histórica de Google Cloud e a proposta AWS, aguardando a escolha solicitada ao usuário. A arquitetura permanece em revisão, sem presumir aprovação ou implantação de AWS.

A revisão também distinguiu requisitos planejados de CI/clientes/versões das capacidades já verificadas e registrou a divergência entre a convenção monetária `bigint`/`MoneyDto` e os campos numéricos de carteira observados. Essa divergência exige reconciliação antes das histórias financeiras e não foi corrigida no código. Naquela revisão, os demais achados do readiness continuavam abertos; não houve nova execução do gate global nem geração de sprint.

## Método e fontes

- Aplicada a intenção `readiness` da [skill instalada](../.agents/skills/bmad-sprint-planning/SKILL.md) e seu [critério de prontidão](../.agents/skills/bmad-sprint-planning/references/readiness-gate.md): seria possível implementar os épicos sem inventar decisões não registradas?
- Configuração resolvida pelos scripts locais: planejamento na raiz de `pertin-docs`, conhecimento em `architecture/`, implementação padrão em `platforms/android/implementation-artifacts/`. Hooks de ativação, fatos persistentes e ação de conclusão estão vazios.
- Planejamento inspecionado: [PRD](../prds/prd-Pertin-2026-10-28/prd.md), [adendo](2026-10-28-adendo-prd.md), [épicos](../epics.md), cinco documentos de arquitetura, [EXPERIENCE](../ux-designs/ux-Pertin-2026-11-05/EXPERIENCE.md), [contrato visual](../design-system/DESIGN.md), [changelog do design system](../design-system/CHANGELOG.md), [pesquisa de integrações](../research/technical-integracoes-v1-2026-12-01/research.md) e registros Android migrados.
- Handoff inspecionado: [índice](https://github.com/thiagodz/pertin-design/blob/15e53afc194d7e9337d5bf98b4f453955456295c/telas/INDICE.md), [notas](https://github.com/thiagodz/pertin-design/blob/15e53afc194d7e9337d5bf98b4f453955456295c/telas/NOTAS.md), fluxos e presets dos HTMLs, composição do protótipo e tokens da revisão `15e53afc194d7e9337d5bf98b4f453955456295c`.
- Verificação adicional limitada ao backend existente: stack declarada, criação do servidor HTTP, conexão com o banco e limites de implementação descritos nos módulos. Revisão `a32684dbc241940e8403c4141d23ee9d0cbd96bb`, sem alterações locais nos arquivos citados.
- O planejamento foi avaliado no working tree, incluindo a centralização e as alterações documentais locais posteriores ao commit `0e06c652fc02653e5c02469d625d4983beaa2423`. Os números de linha citados correspondem a esta leitura de 2026-12-12.

O diagnóstico se baseia em leitura de fontes e conferências de rastreabilidade. Não executa os protótipos no ambiente Claude, testes de aplicação, pagamentos reais ou homologação de hardware; também não reavalia a conclusão dos épicos a partir do código inteiro.

## Evidências positivas

- Existem **9 épicos e 34 histórias**. Os **37 requisitos FR** do PRD aparecem explicitamente nas histórias; não foram encontrados IDs FR desconhecidos. As quatro capacidades de carteira `CAR-01` a `CAR-04` também são referenciadas. A presença da referência não demonstra cobertura integral dos critérios.
- A carteira tem decisão de inclusão na V1 registrada nos [épicos](../epics.md), linha 18, e capacidades próprias, linhas 68 em diante. Sua ausência como capítulo próprio do PRD não foi tratada como funcionalidade sem autorização.
- Os [tokens oficiais](../design-system/tokens.json) correspondem ao export do Claude. CardBrand, CategoryItem, CalloutCard e PageIndicator têm especificações oficiais. Seleção em 500/700, lixeira `danger`, truncamento e compartilhamento de comprovante já foram incorporados documentalmente.
- Entrada por QR fixo, opção **A porta está aberta**, checkout presencial com saldo/Pix, compartilhamento e saída pelo botão físico têm direção funcional registrada no PRD e nos épicos.
- O carrinho do **PDV** já tem especificação de persistência, revisão, reenvio, finalização e recuperação em [carrinho-pdv](../architecture/architecture-Pertin-2026-11-28/carrinho-pdv.md). Essa política não pode ser aplicada automaticamente ao pedido do app do morador.
- O handoff cobre o app do morador. Ausência de telas Claude de PDV ou backoffice não foi classificada, isoladamente, como bloqueio: decisões já registradas podem sustentar implementação, e lacunas relevantes devem ser detalhadas por história.

## Achados de prioridade alta

### RDY-01 — Arquitetura do backend adotada

**Estado: Concluída em 2026-12-13, no escopo de reconciliação documental.** O responsável pelo produto confirmou a arquitetura já implementada no backend como referência oficial. As antigas premissas de Express/Prisma/PostgreSQL/RLS foram substituídas; a base adotada é monólito modular TypeScript, Fastify 5, Zod, Drizzle ORM, mysql2 e MySQL 8.4, com autorização e isolamento por loja sem RLS.

**Evidência atual.** Conferidos os ADRs aceitos 0001–0003, o [servidor HTTP](https://github.com/EricksonMoura45/pertin-backend/blob/a32684dbc241940e8403c4141d23ee9d0cbd96bb/src/platform/http/app.ts), a [persistência MySQL](https://github.com/EricksonMoura45/pertin-backend/blob/a32684dbc241940e8403c4141d23ee9d0cbd96bb/src/platform/db/database.ts) e a [composição dos módulos](https://github.com/EricksonMoura45/pertin-backend/blob/a32684dbc241940e8403c4141d23ee9d0cbd96bb/src/main/container.ts). O [PRD](../prds/prd-Pertin-2026-10-28/prd.md#base-técnica-adotada-e-estado-da-implementação) registra a base existente e seus limites; a [arquitetura central](../architecture/architecture-Pertin-2026-11-28/ARCHITECTURE-SPINE.md) permanece a referência técnica.

**Limites preservados.** `payments` e `pos` ainda estão a implementar e a carteira usa `FakePaymentGateway`. A hospedagem foi decidida em 21/12 (Google Cloud), mas a preparação de produção permanece em aberto, sem reabrir a stack adotada nem presumir implantação. A divergência de representação monetária continua em RDY-05.

### RDY-02 — Estoque permitido no catálogo

**Estado: Concluída em 2026-12-13, no escopo de decisão e alinhamento do planejamento.** O responsável pelo produto determinou remover as proibições de disponibilidade, indicação de falta, quantidade e nível de estoque. O EXPERIENCE também continha a restrição e foi atualizado para refletir essa decisão explícita.

**Regra vigente.** PRD, EXPERIENCE e E2.1 permitem exibir os dados de estoque da loja, incluindo disponível, últimas unidades e esgotado. A fonte é o catálogo do backend, cujo [schema de resposta](https://github.com/EricksonMoura45/pertin-backend/blob/a32684dbc241940e8403c4141d23ee9d0cbd96bb/src/modules/catalog/http/schemas.ts) já expõe `stockQty`. O catálogo permanece informativo, sem compra remota ou reserva; avisos enviados por moradores não alteram o estoque automaticamente.

### RDY-03 — CPF informado no totem identifica a compra

**Estado: Concluída em 2026-12-13, no escopo de decisão e alinhamento do planejamento.** Adotado o fluxo da [FAQ do Claude](https://github.com/thiagodz/pertin-design/blob/15e53afc194d7e9337d5bf98b4f453955456295c/telas/Faq.dc.html#L107): o morador informa CPF no totem e paga com Pix na maquineta. Após a confirmação, a compra vinculada à conta aparece no histórico **No totem**.

**Regra vigente.** A primeira leitura de produto inicia o pedido. O CPF informado durante a finalização identifica a conta do morador; a tentativa Pix se vincula ao pedido e comprova seu pagamento. A identificação do morador não depende dos dados pessoais retornados pelo Pix. PRD, adendo, EXPERIENCE, E3.2, E4.4, E7.1 e o contrato do carrinho físico foram alinhados.

**Limite preservado.** Compra paga sem vínculo seguro com uma conta segue para revisão operacional e fica fora do histórico até atribuição, sem associação por proximidade ou ordem temporal. A definição de produto está encerrada; contrato técnico e homologação do terminal permanecem em RDY-06.

### RDY-04 — Ciclo do rascunho, sessão e recuperação de pagamento

**Estado — Concluída no planejamento.** O fluxo e os critérios de aceite foram registrados em E6.1/E6.2. RDY-05 define a política financeira de duplicidade e RDY-06 acompanha a integração com o provedor. [Histórias](../epics.md#e6--compra-presencial-pelo-app)

**Conflito original.** O handoff propunha limpar o pedido ao fechar o app e pedir novo login após 15 minutos minimizado. A pesquisa propunha medir inatividade e preservar a tentativa de pagamento em andamento. [Notas do Claude](https://github.com/thiagodz/pertin-design/blob/15e53afc194d7e9337d5bf98b4f453955456295c/telas/NOTAS.md#L187) · [Pesquisa de integração](../research/technical-integracoes-v1-2026-12-01/research.md#2-compra-virtual--e32-e-e6)

**Decisões confirmadas.** Antes de iniciar o pagamento, o rascunho pode ser retomado dentro de 15 minutos em segundo plano, inclusive após remover o app dos recentes ou após o Android recriar o processo. O app informa que o rascunho expirou ao tentar retomá-lo. Novo login só é necessário se a sessão estiver inválida. [PRD](../prds/prd-Pertin-2026-10-28/prd.md#fr-437-leitura-de-produtos-e-pedido-pelo-app)

**Escolhas para o MVP.** A Home usa **Ver pagamento** para retomar a mesma compra e consultar seu estado no backend. Se a tela de pagamento continuar aberta ao voltar, o app atualiza o estado nela. As confirmações tardias aparecem no histórico **Pelo app**, com comprovante. A recuperação preserva a identidade da tentativa e evita uma nova cobrança equivalente enquanto o resultado anterior estiver incerto. [Experiência](../ux-designs/ux-Pertin-2026-11-05/EXPERIENCE.md#scan-de-entrada-e-compra-virtual-de-ana) · [AD-7](../architecture/architecture-Pertin-2026-11-28/ARCHITECTURE-SPINE.md#ad-7--persistência-e-recuperação-da-compra-pelo-app)

**Workflow aplicado.** `bmad-architecture` definiu a persistência e a recuperação, `bmad-ux` alinhou a retomada e os resultados e `bmad-create-epics-and-stories` detalhou os critérios nas histórias existentes.

### RDY-05 — Política financeira da carteira e do checkout

**Estado — Concluída no planejamento.** O PRD registra a política da carteira, a exclusão com saldo residual e a duplicidade. A arquitetura define representação monetária e conciliação. E1.7, E5 e E6.2 têm critérios de aceite atualizados. [PRD](../prds/prd-Pertin-2026-10-28/prd.md#política-da-carteira-no-mvp) · [AD-8](../architecture/architecture-Pertin-2026-11-28/ARCHITECTURE-SPINE.md#ad-8--valores-e-conciliação-financeira-do-mvp) · [Épicos](../epics.md#histórias-de-usuário)

**Conflito original.** O handoff usava R$ 10 a R$ 500, anunciava perda do saldo na exclusão e mostrava mensagem de ausência de cobrança adicional mesmo no exemplo de duas confirmações. O backend validava outra faixa, e o PRD previa conciliação de pagamentos posteriores. [Carteira no handoff](https://github.com/thiagodz/pertin-design/blob/15e53afc194d7e9337d5bf98b4f453955456295c/telas/Saldo.dc.html#L379) · [Exclusão no handoff](https://github.com/thiagodz/pertin-design/blob/15e53afc194d7e9337d5bf98b4f453955456295c/telas/Perfil.dc.html#L210) · [Duplicidade no handoff](https://github.com/thiagodz/pertin-design/blob/15e53afc194d7e9337d5bf98b4f453955456295c/telas/Compra.dc.html#L248)

**Escolhas para o MVP.**

- **Recarga e uso.** Adotada a faixa inclusiva já validada no backend, de **R$ 5,00 a R$ 1.000,00 por recarga** por Pix ou cartão em uma parcela. O saldo é usado no checkout presencial pelo app na loja vinculada. [Validação de valores no backend](https://github.com/EricksonMoura45/pertin-backend/blob/a32684dbc241940e8403c4141d23ee9d0cbd96bb/src/modules/wallet/domain/card.ts#L33-L34)
- **Saldo residual.** A política confirmada pelo responsável pelo produto é a perda do saldo residual na exclusão definitiva, ao fim da carência de 15 dias. O app mostra o saldo e o aviso antes da confirmação. Estornos e pagamentos pendentes seguem em conciliação própria. Aplicar a regra a valores reais depende de validar o enquadramento e os termos da carteira em RDY-06. [FR-4.0.4](../prds/prd-Pertin-2026-10-28/prd.md#fr-404-exclusão-de-conta-lgpd) · [Resolução BCB nº 96](https://www.bcb.gov.br/estabilidadefinanceira/exibenormativo?numero=96&tipo=Resolu%C3%A7%C3%A3o+BCB)
- **Conciliação.** A primeira confirmação válida conclui a compra. Repetições da mesma transação preservam efeito único. O app distingue tentativa encerrada sem cobrança, resultado incerto, segundo pagamento confirmado e devolução concluída. A equipe financeira conduz a devolução pelo meio original quando elegível e registra ajustes compensatórios na carteira. [Estados do app](../ux-designs/ux-Pertin-2026-11-05/EXPERIENCE.md#recargas-devoluções-e-exclusão) · [Banco Central, devolução de Pix](https://www.bcb.gov.br/meubc/faqs/p/devolucao-de-dinheiro-com-pix)
- **Representação monetária.** Os campos `*Cents` da API V1 seguem numéricos em centavos inteiros de BRL. O cálculo que usa `bigint` no domínio preserva sua precisão. O adaptador verifica a faixa segura antes de converter para o formato do contrato. [Representação de dinheiro](../architecture/architecture-Pertin-2026-11-28/stack-tecnica.md#representação-de-dinheiro)

**Workflow aplicado.** `bmad-prd` definiu a política do MVP, `bmad-architecture` fixou os contratos e a integridade dos efeitos, e os critérios de aceite registram os resultados esperados. A integração real, as regras do provedor e a validação de titularidade, liquidação e retenção permanecem em RDY-06. [Pesquisa de integração](../research/technical-integracoes-v1-2026-12-01/research.md#3-pix-e-cartões-no-app--e5-e-e6)

### RDY-06 — Contratos de integração e homologação

**Estado — Contratos internos definidos, homologação pendente.** O contrato registra resultados, identidades de operação, tratamento de falhas e evidências de aceite para QR, controladora, saída, PDV e provedor. [Contratos de integração da V1](../architecture/architecture-Pertin-2026-11-28/integracoes-v1.md) · [AD-9](../architecture/architecture-Pertin-2026-11-28/ARCHITECTURE-SPINE.md#ad-9--evidência-de-entrada-saída-e-pagamento-externo)

**Escolhas para o MVP.** Reaproveitar o formato e a rota de entrada do backend. Mostrar **Liberação solicitada** quando a controladora só confirmar o aceite. O botão físico continua independente da API e do pagamento. Eventos de saída sem vínculo ficam na porta e na loja. No piloto, visitas encerram por vínculo verificável ou após 30 minutos do registro. No PDV, o CPF informado no totem vincula a conta e a referência externa vincula o pagamento ao pedido. O PSP online é escolhido pelo menor custo efetivo entre os candidatos que comprovarem as capacidades do piloto. [PRD](../prds/prd-Pertin-2026-10-28/prd.md#42-acesso-físico-e-identidade) · [Contratos](../architecture/architecture-Pertin-2026-11-28/integracoes-v1.md)

**Evidência do backend.** A rota de entrada valida o QR e registra tentativas. `pos` e `payments` ainda aguardam implementação, `orders` oferece consulta e `wallet` usa `FakePaymentGateway` na revisão inspecionada. [Entrada](https://github.com/EricksonMoura45/pertin-backend/blob/a32684dbc241940e8403c4141d23ee9d0cbd96bb/src/modules/visits/application/visits-service.ts#L17-L38) · [Limites observados dos módulos](../architecture/architecture-Pertin-2026-11-28/integracoes-v1.md#pagamentos-recargas-e-devoluções)

**Pendências para o piloto.** Identificar modelo e interface da controladora e da maquineta, provar o acionamento e a recuperação de pedidos em bancada, obter cotação e homologar o PSP online, publicar a revisão integrada do OpenAPI e validar a carteira real, incluindo o tratamento do saldo residual na exclusão. Cada entrega tem dependência e evidência de aceite próprias. [Entregas de integração](../architecture/architecture-Pertin-2026-11-28/integracoes-v1.md#entregas-de-integração-e-homologação)

**Workflow aplicado.** `bmad-architecture` registrou as escolhas do MVP e os contratos de aplicação. O inventário e os termos comerciais determinam a interface de cada adaptador e a homologação correspondente.

## Achados de prioridade média

### RDY-07 — O comportamento de lembrar e-mail e biometria tem duas versões oficiais

**Evidências.** O [PRD](../prds/prd-Pertin-2026-10-28/prd.md), linha 147, e [E1.2](../epics.md), linha 176, tratam lembrar e-mail como opção. O [Claude](https://github.com/thiagodz/pertin-design/blob/15e53afc194d7e9337d5bf98b4f453955456295c/telas/Main.dc.html#L74) oferece checkbox “Lembrar e-mail”. [EXPERIENCE](../ux-designs/ux-Pertin-2026-11-05/EXPERIENCE.md), linha 67, diz que lembrar é automático e que a opção do formulário serve para biometria. A linha 48 admite ação de exibir/ocultar senha quando disponível, enquanto as [notas do handoff](https://github.com/thiagodz/pertin-design/blob/15e53afc194d7e9337d5bf98b4f453955456295c/telas/NOTAS.md#L37) dizem que a senha nunca é exibida.

**Encaminhamento.** Reconciliar opção de lembrança, comportamento após cadastro/logout, elegibilidade da biometria e apresentação do PIN; explicitar uma única regra de aceite para E1.2. `bmad-ux`, com `bmad-prd` se houver mudança funcional.

### RDY-08 — Há cobertura nominal de requisitos, mas falta detalhamento de fluxos completos

**Evidências.** [E1.3](../epics.md), linha 182, verifica solicitação/envio do link. O [fluxo NovaSenha](https://github.com/thiagodz/pertin-design/blob/15e53afc194d7e9337d5bf98b4f453955456295c/telas/NovaSenha.dc.html#L155) inclui criar, confirmar, salvar, expiração, divergência e senha fácil. As [notas](https://github.com/thiagodz/pertin-design/blob/15e53afc194d7e9337d5bf98b4f453955456295c/telas/NOTAS.md#L100) indicam 30 minutos para o link, ainda a confirmar.

[E7.4](../epics.md), linha 397, e o [PRD](../prds/prd-Pertin-2026-10-28/prd.md), linha 357, exigem envio/acompanhamento de relato. O [detalhe do histórico do handoff](https://github.com/thiagodz/pertin-design/blob/15e53afc194d7e9337d5bf98b4f453955456295c/telas/Historico.dc.html#L108) apresenta compra/itens e informação do totem, sem definir a composição do relato e seu acompanhamento. [E8.1](../epics.md), linha 406, inclui aviso de falta; o [catálogo do Claude](https://github.com/thiagodz/pertin-design/blob/15e53afc194d7e9337d5bf98b4f453955456295c/telas/Catalogo.dc.html#L243) detalha sugestão, sem fluxo equivalente explícito de aviso de falta.

**Encaminhamento.** Completar E1.3 com o resultado da redefinição e os erros relevantes; decidir validade/uso do link. Detalhar composição e estados de relato e aviso de falta, aproveitando componentes existentes. Definir também critérios verificáveis para edição de perfil e preferências descritas em UX. A falta de uma tela no handoff não remove requisitos aprovados. `bmad-ux` e `bmad-create-epics-and-stories`.

### RDY-09 — Tutorial, notificações e manutenção precisam de uma sequência e um escopo comuns

**Evidências.** As [notas do tutorial](https://github.com/thiagodz/pertin-design/blob/15e53afc194d7e9337d5bf98b4f453955456295c/telas/NOTAS.md#L349) o colocam antes da Home, uma vez após login. A linha 345 diz que não está ligado ao protótipo. A [composição App](https://github.com/thiagodz/pertin-design/blob/15e53afc194d7e9337d5bf98b4f453955456295c/telas/App.dc.html#L79) vai do primeiro login/cadastro à permissão e depois à Home. A [pesquisa](../research/technical-integracoes-v1-2026-12-01/research.md), linha 42, propõe Home primeiro, tutorial dispensável pela Ajuda e notificações em contexto. [EXPERIENCE](../ux-designs/ux-Pertin-2026-11-05/EXPERIENCE.md), linha 133, deixa a sequência em aberto. [UX-09](../epics.md), linha 108, condiciona o tutorial à priorização.

As [notificações](https://github.com/thiagodz/pertin-design/blob/15e53afc194d7e9337d5bf98b4f453955456295c/telas/Notificacoes.dc.html#L160) também incluem campanha e reposição; o [PRD](../prds/prd-Pertin-2026-10-28/prd.md), linha 483, exclui campanhas por perfil. Essa amostra não autoriza criar personalização. A [tela de manutenção](https://github.com/thiagodz/pertin-design/blob/15e53afc194d7e9337d5bf98b4f453955456295c/telas/Erros.dc.html#L86) promete compra normal no totem, mas o [PRD](../prds/prd-Pertin-2026-10-28/prd.md), linha 290, exige backend disponível para iniciar a cobrança.

**Decisão do responsável pelo produto (19/12/2026).** O tutorial segue a ordem do design: uma vez, depois do primeiro login ou cadastro e antes da Home, com a permissão de notificações no fluxo da composição App. As notificações têm tipos (`PURCHASE`, `CATALOG`, `STORE`), e o app os mostra, por exemplo, pelo ícone do cartão. Elas nascem automaticamente de gatilhos definidos no backend; por exemplo, quando uma sugestão passa para Adicionada, o backend avisa os moradores relacionados a ela. Campanhas por perfil continuam fora do escopo.

Também ficou decidido que, por ora, o backend é considerado sempre disponível: não há tela nem mensagem de manutenção. Se isso mudar, a mensagem deve depender do componente indisponível e da capacidade real do PDV, e não prometer compra no totem.

**Encaminhamento.** Atualizar E2.4 e critérios transversais com `bmad-ux`/`bmad-create-epics-and-stories`.

### RDY-10 — A abrangência dos RNFs ainda não virou um plano verificável de entrega

**Evidências.** O [PRD](../prds/prd-Pertin-2026-10-28/prd.md), linha 495, exige AA e AAA financeiro quando viável. [EXPERIENCE](../ux-designs/ux-Pertin-2026-11-05/EXPERIENCE.md), linha 81, exige todos os critérios aplicáveis A/AA/AAA em cada release. Os próprios [épicos](../epics.md), linha 116, registram essa diferença.

O [RNF-06](../prds/prd-Pertin-2026-10-28/prd.md), linha 523, exige painel de saúde, e as linhas 524 e 525 exigem alertas e status externo. [Monitoramento](../architecture/architecture-Pertin-2026-11-28/monitoramento.md), linha 12, detalha a superfície. No backlog, o tema aparece no resumo RNF-06, linha 86, sem história com critérios específicos para essa entrega. O ponto se refere ao planejamento de entrega; não afirma ausência de logs implementados no backend.

**Encaminhamento.** Definir a meta de acessibilidade vigente, sua matriz de validação e a cobertura das histórias. Alocar painel, alertas, status e preparação operacional a trabalho verificável, com responsável, dependências e aceite. `bmad-prd` e `bmad-create-epics-and-stories`.

### RDY-11 — O sequenciamento e a preparação das plataformas precisam ser explicitados

**Evidências.** [E2.4](../epics.md), linha 245, depende de saldo e histórico, detalhados depois em E5.1 e E7.1. [E6.3](../epics.md), linha 368, verifica histórico completo, cuja história E7.1 vem depois. A [sequência proposta](../epics.md), linha 152, prioriza E1.4/E1.6/E3.1, sem ordenar todas essas dependências. A [stack](../architecture/architecture-Pertin-2026-11-28/stack-tecnica.md), na data da auditoria, ainda deixava framework/renderização web em aberto.

**Decisão de 2026-12-27.** O backoffice usa React Router em modo framework como SPA. [Registro](../platforms/backoffice/implementation-artifacts/2026-12-27-react-router-definitivo.md). O sequenciamento das histórias continua pendente.

**Encaminhamento.** Ordenar histórias por dependências reais ou ajustar suas fronteiras de aceite, preservando os identificadores. Registrar quais entregas são de Android, backend, backoffice e PDV e quais dependem de homologação. A ordem atual dos títulos não deve ser interpretada como uma sequência automaticamente executável. `bmad-architecture` e `bmad-create-epics-and-stories`.

## Matriz dos fluxos do Claude

| Fluxo | Correspondência principal | Resultado da comparação |
| --- | --- | --- |
| Login | FR-4.0.5/6/7; E1.1/E1.2 | PIN de seis dígitos e avanço automático têm base; lembrança/biometria requer RDY-07. |
| Cadastro | FR-4.0.1/2/3; E1.1/E1.6 | Aprovação e acesso informativo são compatíveis. Complemento único tem ação Pular. Localização recusada permite busca; “Localização incompatível” permite continuar. Não foi inferida obrigação de presença física. |
| Recuperação/Nova senha | FR-4.0.8; E1.3 | Envio coberto; redefinição e validade precisam de aceite completo, RDY-08. |
| Scan de entrada | FR-4.2.1/2; E3.1/E3.2 | Direção de produto compatível; resultados e integração dependem de RDY-06. |
| Home | UX-06; E2.4 | Composição compatível; saldo/histórico, notificações e sequência dependem de RDY-09/RDY-11. |
| Catálogo e sugestão | FR-4.1.1; FR-4.7.1/2; E2.1/E8.1 | Consulta sem compra remota e exibição de estoque autorizadas (RDY-02 resolvido); aviso de falta precisa de detalhamento, RDY-08. |
| Compra | FR-4.3.7/8; E6 | Persistência, retomada e comprovante tardio definidos em RDY-04. Duplicidade e devolução definidas em RDY-05. Integração externa em RDY-06. |
| Carteira | CAR-01/2/3/4; E5 | Limites, uso do saldo e devolução definidos em RDY-05. Provedor e homologação em RDY-06. |
| Histórico | FR-4.4.1/5; E7.1/E7.4 | Canais compatíveis e CPF informado no totem definido (RDY-03 resolvido); relato de problema depende de RDY-08 e homologação do totem de RDY-06. |
| FAQ | FR-4.1.4; E2.3 | Regra de preço, CPF informado no totem e política de saldo alinhados (RDY-03/RDY-05). |
| Perfil | FR-4.0.2/4; E1.1/E1.7 e UX-09 | Exclusão com carência e tratamento de saldo definidos em RDY-05. Preferências e edição seguem em RDY-08. |
| Notificações/permissão | UX-06/08; E2.4 | Leitura e destino têm base; escopo, origem e momento da permissão requerem RDY-09. |
| Erros gerais | RNF-04; UX-08 | Reautenticação ao voltar à compra definida em RDY-04. Mensagens de disponibilidade do PDV seguem em RDY-09. |
| Tutorial | UX-09 | Conteúdo e componentes documentados; prioridade, ordem e persistência precisam de RDY-09. |

## Pendências históricas e limites da interpretação

- O adendo do brief antigo (removido da árvore; está no histórico git, commit `b0d8af5`) registrava facial principal/QR fallback, mas o PRD e os [épicos](../epics.md), linha 16, registram QR fixo. Essa nota foi tratada como histórico superado, não como motivo para reabrir o meio de entrada.
- O `deferred-work.md` migrado (removido da árvore; está no histórico git, commit `8438691`) mencionava cartão em MVP 2. A inclusão posterior de recarga por cartão na V1 está explícita nos épicos e substitui essa nota.
- As notas Claude também contêm observações antigas sobre links que ainda não existiam. Foram conferidas contra os HTMLs. Por exemplo, cadastro e navegação já têm callbacks na composição App. O aviso de distância e o campo opcional foram conferidos antes de atribuir qualquer bloqueio.
- Os seis estados de erros gerais citados pelo índice existem em `telas/estados/`. Sua localização não foi tratada como ausência do fluxo.
- Os quatro componentes novos e as diferenças visuais já incorporadas não foram reclassificados como requisitos funcionais pendentes. A implementação desses componentes no app é trabalho posterior e não foi validada nesta auditoria.
- A ausência de `sprint-status.yaml` é esperada antes do planejamento de sprint; não foi usada como justificativa do FAIL. Tampouco a ausência de uma integração já construída, isoladamente, impede planejar: o problema são decisões e resultados ainda indefinidos para histórias que dependem deles.

## Próxima sequência BMAD recomendada

1. Executar as entregas externas de RDY-06 a partir do inventário do piloto, da cotação do provedor e da revisão integrada do OpenAPI. [Entregas de integração](../architecture/architecture-Pertin-2026-11-28/integracoes-v1.md#entregas-de-integração-e-homologação)
2. Reconciliar UX e detalhar aceite/dependências de RDY-07 a RDY-11, preservando os identificadores. A preparação da hospedagem (Google Cloud, decidida em 21/12) continua pendente antes do provisionamento dos ambientes gerenciados.
3. Executar novamente **bmad-sprint-planning, intenção readiness** quando as decisões do escopo escolhido estiverem fechadas. Para PASS, as histórias selecionadas precisam de resultados decididos, dependências satisfeitas ou explícitas e critérios verificáveis.
4. Após PASS, executar o planejamento da plataforma escolhida e então usar **bmad-build** por história.

Podem avançar entregas delimitadas de documentação, contratos e componentes visuais já decididos. Este relatório não concede PASS a uma fatia específica: ela ainda precisa ser selecionada e passar pela mesma verificação com escopo explícito.

## Verificação da auditoria original — 2026-12-12

- Resolvidas configuração central e customizações da skill, sem hooks adicionais.
- Conferidas referências exatas de FR entre os cabeçalhos do PRD e as seções das histórias: 37 presentes, nenhum desconhecido; quatro referências CAR presentes.
- Conferida equivalência dos tokens JSON oficiais com os do handoff e existência das quatro novas especificações.
- Conferidos os fluxos por notas, presets, composição e trechos de lógica relevantes. Consultas textuais nos 17 HTMLs de fluxo não localizaram ações explícitas de relato de compra, aviso de falta ou biometria; os achados são de cobertura do handoff e do planejamento.
- Criado somente este relatório. Fontes oficiais, artefatos Claude, código e status de entrega foram preservados. Sem geração de acompanhamento de sprint e sem execução de testes de aplicação.

## Verificação da reconciliação — 2026-12-13

Revisão documental focada nas três decisões: base técnica confrontada com os arquivos citados do backend; regras de estoque e CPF alinhadas entre PRD, UX, histórias e andamento; IDs FR e de histórias preservados. Sem testes de aplicação, alterações no backend/design ou nova execução do gate global.
