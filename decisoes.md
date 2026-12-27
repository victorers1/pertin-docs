# Decisões e bloqueios

Lista única das decisões que afetam o planejamento da V1. Cada item `RDY` diz o que está valendo e o que falta. O diagnóstico original, com as evidências de cada achado, está no [relatório de prontidão de 12/12](historico/2026-12-12-prontidao-de-implementacao.md). Os requisitos ficam no [PRD](prds/prd-Pertin-2026-10-28/prd.md) e prevalecem sobre este resumo.

O veredito daquela auditoria foi **FAIL** e continua valendo para a V1 integrada: o gate de prontidão não foi executado de novo.

## Situação

| ID | Estado | O que falta |
| --- | --- | --- |
| RDY-01 | **Concluída** | Arquitetura existente do backend adotada em 13/12 e registrada no PRD: monólito modular TypeScript, Fastify/Zod, Drizzle/mysql2 e MySQL. Por ora, o Pertin usa servidor próprio (27/12), com o Google Cloud adiado; a preparação da infraestrutura continua como pendência própria. |
| RDY-02 | **Concluída** | Exibição de disponibilidade, falta, quantidade e nível de estoque autorizada em 13/12. PRD, EXPERIENCE e E2.1 alinhados; catálogo segue sem compra remota ou reserva. |
| RDY-03 | **Concluída** | CPF informado no totem identifica o morador; Pix confirma o pagamento do pedido. PRD, adendo, UX e histórias alinhados à FAQ do Claude. Contrato técnico e homologação permanecem em RDY-06. |
| RDY-04 | **Concluída** | Rascunho, validade da sessão e recuperação da tentativa reconciliados no planejamento de Android e API. Critérios de E6.1/E6.2 atualizados. Homologação em RDY-06. |
| RDY-05 | **Concluída** | Política de carteira, limites, saldo residual, tratamento de duplicidade e representação monetária definidos para Android, API e atendimento financeiro. Critérios de E1.7/E5/E6.2 atualizados. Contratos e homologação em RDY-06. |
| RDY-06 | **Em andamento** | Contratos internos de Android, API, PDV e backoffice definidos. Pendentes a identificação e a bancada da controladora e da maquineta, cotação e homologação do PSP, revisão integrada do OpenAPI e validação da carteira real. [Entregas de integração](architecture/architecture-Pertin-2026-11-28/integracoes-v1.md#entregas-de-integração-e-homologação) |
| RDY-07 | **Pendente definição** | Unificar lembrança de e-mail, biometria e apresentação do PIN. |
| RDY-08 | **Pendente definição** | Completar aceite da redefinição, relatos, avisos de falta, perfil e preferências. Código de UI existente não resolve sozinho o detalhamento. |
| RDY-09 | **Definido** | 19/12: tutorial na ordem do design; notificações com tipos (compra, catálogo e loja), disparadas por gatilhos do backend; backend considerado sempre disponível, sem mensagem de manutenção por ora. |
| RDY-10 | **Pendente definição** | Definir matriz de acessibilidade e entregas verificáveis de monitoramento, alertas e status externo. |
| RDY-11 | **Em andamento** | Framework web definido em 27/12: React Router em modo SPA ([registro](platforms/backoffice/implementation-artifacts/2026-12-27-react-router-definitivo.md)). Falta ordenar histórias por dependências e plataforma e depois reavaliar a prontidão da fatia selecionada. |

## Critério para as próximas decisões

O responsável pelo produto orientou adotar **o que for mais fácil de implementar tecnicamente para um MVP**: reaproveitar fluxos, componentes e contratos que atendam aos requisitos aprovados e priorizar o tempo até o lançamento.

## O que está decidido

### RDY-01 — Arquitetura do backend adotada

- **Vale:** a arquitetura já implementada no backend é a referência oficial, sem RLS e com autorização e isolamento por loja na aplicação. [Base técnica no PRD](prds/prd-Pertin-2026-10-28/prd.md#base-técnica-adotada-e-estado-da-implementação) · [Arquitetura central](architecture/architecture-Pertin-2026-11-28/ARCHITECTURE-SPINE.md)
- **Falta:** `payments` e `pos` no backend, o provedor de pagamento real e a preparação de produção. [Hospedagem](architecture/architecture-Pertin-2026-11-28/hospedagem.md)

### RDY-02 — Estoque permitido no catálogo

- **Vale:** o catálogo pode mostrar disponibilidade, falta, quantidade e nível de estoque da loja. Continua informativo, sem compra remota nem reserva, e um aviso de falta não altera o estoque. [FR-4.1.1](prds/prd-Pertin-2026-10-28/prd.md#fr-411-consulta-ao-catálogo)

### RDY-03 — CPF informado no totem identifica a compra

- **Vale:** a primeira leitura inicia o pedido, o CPF informado no totem identifica o morador e o Pix confirma o pagamento. Uma compra paga sem vínculo seguro fica fora do histórico até a revisão operacional. [FR-4.3.5](prds/prd-Pertin-2026-10-28/prd.md#fr-435-identificação-da-compra-pelo-cpf-informado-no-totem)
- **Alternativas rejeitadas:** QR code para iniciar o pedido no totem, reconhecimento facial, iniciar a compra pela entrada ou pelo pagamento, atribuir por ordem temporal ou proximidade, e bloquear a saída ou punir por transação não atribuída.
- **Falta:** o contrato técnico e a homologação do terminal, em RDY-06.

### RDY-04 — Ciclo do rascunho, sessão e recuperação de pagamento

- **Vale:** antes do pagamento, o rascunho pode ser retomado por 15 minutos em segundo plano. Novo login só é pedido se a sessão estiver inválida. A Home mostra **Ver pagamento** para retomar a mesma compra, e a confirmação tardia aparece no histórico **Pelo app**. A recuperação não cria outra cobrança enquanto o resultado anterior for incerto. [FR-4.3.7](prds/prd-Pertin-2026-10-28/prd.md#fr-437-leitura-de-produtos-e-pedido-pelo-app) · [AD-7](architecture/architecture-Pertin-2026-11-28/ARCHITECTURE-SPINE.md#ad-7--persistência-e-recuperação-da-compra-pelo-app) · [E6](epics.md#e6--compra-presencial-pelo-app)

### RDY-05 — Política financeira da carteira e do checkout

- **Recarga:** de R$ 5,00 a R$ 1.000,00 por operação, por Pix ou cartão em uma parcela. O saldo vale na loja vinculada.
- **Saldo residual:** é perdido na exclusão definitiva, ao fim dos 15 dias, com aviso antes da confirmação. Aplicar a regra a valores reais depende de RDY-06.
- **Conciliação:** a primeira confirmação válida conclui a compra, e repetições têm efeito único. A equipe financeira conduz as devoluções pelo meio original, quando elegível.
- **Dinheiro na API:** os campos `*Cents` são centavos inteiros de BRL. [Representação de dinheiro](architecture/architecture-Pertin-2026-11-28/stack-tecnica.md#representação-de-dinheiro)
- **Fontes:** [política da carteira](prds/prd-Pertin-2026-10-28/prd.md#política-da-carteira-no-mvp) · [AD-8](architecture/architecture-Pertin-2026-11-28/ARCHITECTURE-SPINE.md#ad-8--valores-e-conciliação-financeira-do-mvp)

### RDY-09 — Tutorial, notificações e manutenção precisam de uma sequência e um escopo comuns

- **Tutorial:** aparece uma vez, depois do primeiro login ou cadastro e antes da Home, com a permissão de notificações no fluxo.
- **Notificações:** têm tipos (`PURCHASE`, `CATALOG`, `STORE`) e nascem de gatilhos do backend. Campanhas por perfil continuam fora do escopo.
- **Manutenção:** por ora o backend é considerado sempre disponível, sem tela nem mensagem de manutenção. Se isso mudar, a mensagem deve refletir a capacidade real do PDV.

### Outras decisões registradas

- **Acesso e contas do backoffice (19/12):** [registro de decisões](platforms/backoffice/implementation-artifacts/2026-12-19-decisoes-acesso-contas.md) e [regras vigentes](architecture/architecture-Pertin-2026-11-28/acesso-backoffice.md).
- **Framework do backoffice (27/12):** [React Router em modo SPA](platforms/backoffice/implementation-artifacts/2026-12-27-react-router-definitivo.md).
- **Hospedagem (27/12):** [servidor próprio enquanto não houver clientes](architecture/architecture-Pertin-2026-11-28/hospedagem.md).
- **Compra pelo app (27/12):** [contrato proposto e venda com estoque registrado em zero](architecture/architecture-Pertin-2026-11-28/compra-app.md).

## O que está em aberto

### RDY-06 — Contratos de integração e homologação

- **Vale:** os contratos internos de QR, controladora, saída, PDV e provedor estão em [integrações da V1](architecture/architecture-Pertin-2026-11-28/integracoes-v1.md).
- **Falta:** identificar o modelo e a interface da controladora e da maquineta, provar o acionamento e a recuperação de pedidos em bancada, cotar e homologar o provedor de Pix e cartão de menor custo efetivo, publicar a revisão integrada do OpenAPI e validar a carteira real, incluindo o saldo residual. [Entregas de integração](architecture/architecture-Pertin-2026-11-28/integracoes-v1.md#entregas-de-integração-e-homologação)

### RDY-07 — O comportamento de lembrar e-mail e biometria tem duas versões oficiais

- **Falta:** escolher uma regra única. O PRD e E1.2 tratam lembrar o e-mail como opção do morador; o EXPERIENCE diz que é automático e que a opção do formulário serve para a biometria. Também falta definir se o PIN pode ser exibido.

### RDY-08 — Há cobertura nominal de requisitos, mas falta detalhamento de fluxos completos

- **Falta:** validade e uso do link de redefinição e seus erros (E1.3), composição e acompanhamento do relato de compra (E7.4), aviso de falta (E8.1) e critérios para edição de perfil e preferências.

### RDY-10 — A abrangência dos RNFs ainda não virou um plano verificável de entrega

- **Falta:** definir a meta de acessibilidade. O PRD pede AA, com AAA nos fluxos financeiros quando viável; o EXPERIENCE pede todos os critérios A, AA e AAA aplicáveis. Falta também transformar painel de saúde, alertas e status externo em trabalho com responsável e aceite.

### RDY-11 — O sequenciamento e a preparação das plataformas precisam ser explicitados

- **Vale:** o backoffice usa React Router em modo SPA.
- **Falta:** ordenar as histórias por dependência e por plataforma. A ordem dos títulos em `epics.md` não é uma sequência de execução.

### Outras questões de produto

- **Permissões do administrador do condomínio:** o PRD e as histórias permitem que ele publique catálogo e trate sugestões; o [perfil padrão](architecture/architecture-Pertin-2026-11-28/acesso-backoffice.md#perfil-padrão-do-administrador-do-condomínio) só permite consultar e solicitar.
- **FAQ:** o PRD prevê uma por condomínio; o backend tem uma única para todos.
- **Imagens das câmeras:** o PRD guarda de 6 meses a 1 ano, e a justificativa do prazo precisa de validação jurídica. O fornecedor da câmera também não está definido.
- **CMS:** faltam os limites de arquivos, textos e versões por condomínio e a forma de pré-visualizar antes de publicar.
- **Acesso e contas:** há [pontos a confirmar](platforms/backoffice/implementation-artifacts/2026-12-19-decisoes-acesso-contas.md#decisões-ainda-abertas) sobre a exclusão feita pela equipe, os endereços dos logins e os indicadores do painel.

## Próximos passos no BMAD

1. Fazer as entregas externas de RDY-06, a partir do inventário do piloto e da cotação do provedor.
2. Fechar RDY-07, RDY-08, RDY-10 e o restante de RDY-11, preservando os identificadores.
3. Executar de novo **bmad-sprint-planning, intenção readiness**, para a fatia escolhida. Um novo relatório substitui o de 12/12 como referência.
4. Após PASS, planejar a plataforma escolhida e usar **bmad-build** por história.
