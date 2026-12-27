---
name: Pertin
type: architecture-spine
purpose: build-substrate
altitude: initiative
paradigm: "Monólito modular com arquitetura hexagonal por módulo"
scope: "Reconciliação da base técnica e das invariantes compartilhadas entre backend, Android, PDV e backoffice"
status: draft
created: 2026-12-12
updated: 2026-12-21
binds: [RNF-01, RNF-03, RNF-04, RNF-06]
sources:
  - ../../prds/prd-Pertin-2026-10-28/prd.md
  - ../../epics.md
  - https://github.com/EricksonMoura45/pertin-backend/tree/a32684dbc241940e8403c4141d23ee9d0cbd96bb/docs/adr
companions: [stack-tecnica.md, acesso-backoffice.md, carrinho-pdv.md, hospedagem.md, monitoramento.md, integracoes-v1.md, compra-app.md]
---

# Arquitetura central do Pertin

Em 2026-12-13, o responsável pelo produto confirmou a arquitetura já implementada no backend como referência oficial, encerrando a escolha de stack de RDY-01 no [readiness](../../implementation-readiness.md). As decisões aceitas dos ADRs 0001, 0002 e 0003 do backend substituem as premissas anteriores de Express, Prisma e PostgreSQL/RLS. A seleção de hospedagem e a conformidade integral dos fluxos financeiros têm condições de conclusão próprias, registradas em Deferred.

## Design Paradigm

Backend em monólito modular, com domínio e aplicação internos e adaptadores HTTP e de infraestrutura externos. A composição manual liga os módulos e os recursos compartilhados. As aplicações clientes consomem a API REST versionada e mantêm suas próprias implementações e recursos de execução.

```mermaid
flowchart LR
    Clientes[Android e backoffice web] --> HTTP[Adaptadores HTTP]
    HTTP --> Aplicacao[Aplicação e portas]
    Infra[Adaptadores de infraestrutura] --> Aplicacao
    Aplicacao --> Dominio[Domínio]
    Infra --> Plataforma[Plataforma de banco e integrações]
    Composicao[Raiz de composição] --> HTTP
    Composicao --> Infra
```

## Invariants & Rules

### AD-1 — Fronteiras e propriedade dos dados [ADOPTED]

- **Binds:** todos os módulos do backend; RNF-01.
- **Prevents:** dependência de domínio em framework, acesso a repositórios privados de outro módulo e composição distribuída.
- **Rule:** `domain` contém regras independentes de HTTP e banco; `application` usa portas, domínio e primitivas neutras da plataforma. HTTP e infraestrutura dependem das camadas internas. Cada fato de negócio tem um proprietário canônico único; os demais módulos o consultam ou solicitam alterações pela API de negócio desse proprietário em `index.ts`. Tabelas reexportadas para declarar FKs não autorizam consultas ou gravações diretas por consumidores. Projeções e snapshots são explicitamente derivados e não substituem a autoridade do fato original. A plataforma não depende de módulos, e a composição global fica em `src/main/container.ts`.

### AD-2 — Escopo autorizado em cada operação [ADOPTED]

- **Binds:** consultas e mutações de identidade, catálogo, compras, carteira, suporte, CMS e visitas; RNF-03.
- **Prevents:** autorização baseada somente em claims antigas do token, acesso por identificador sem verificação e confusão entre grants de tabela e isolamento por tenant.
- **Rule:** o backend recompõe o `Principal` do banco por requisição e verifica situação, aprovação, loja e permissão vigente. A operação deriva seu escopo desse principal ou de autorização explícita sobre a loja; identificadores do cliente não concedem acesso. FKs compostas mantêm loja e condomínio coerentes. A API usa DML mínimo por tabela; auditoria aceita somente inserção e leitura. Operações globais da Equipe Pertin são explícitas e auditadas; o administrador do condomínio nunca as alcança, mesmo que a interface as esconda ([acesso ao backoffice](acesso-backoffice.md)). Testes no MySQL real verificam acesso autorizado, rejeição entre lojas/contas e privilégios da aplicação. Esta decisão substitui a premissa anterior de PostgreSQL/RLS.

### AD-3 — Atomicidade e efeitos externos [ADOPTED]

- **Binds:** gravações financeiras e administrativas atômicas; RNF-03.
- **Prevents:** atualização parcial de dados que pertencem à mesma operação e repetição de efeitos externos quando a transação é refeita.
- **Rule:** casos de uso recebem uma porta de unidade de trabalho; o adaptador coordena a transação MySQL. Gravações que devam ocorrer juntas usam a mesma transação e preservam as fronteiras de propriedade de AD-1. A composição do fluxo vincula as portas participantes ao mesmo contexto transacional; uma chamada interna não pode confirmar uma transação independente quando precisa participar da atomicidade do fluxo. O callback repetível da transação não envia e-mail nem chama provedor externo. Identidades de operação e confirmações repetidas preservam um único efeito de negócio. Implementações dos fluxos futuros precisam demonstrar essa coordenação antes do aceite.

### AD-4 — Contrato executável e compatibilidade [ADOPTED]

- **Binds:** backend, clientes Android e backoffice; RNF-04.
- **Prevents:** documentação manual divergente dos schemas, adaptação de cliente baseada em exemplos fictícios e alteração implícita de protocolo.
- **Rule:** schemas Fastify/Zod geram o OpenAPI por versão maior; JSON, HTML e demais saídas são derivados. Cada cliente deve fixar uma revisão do contrato para gerar e adaptar suas chamadas. Rotas usam a versão maior; o prefixo padrão observado é `/app/api/v1`. A evolução do CI deve publicar revisões identificáveis e verificar compatibilidade das versões suportadas. Cada cliente só ativa uma funcionalidade dependente de nova capacidade após o backend de produção anunciar suporte; a ausência desse anúncio mantém a funcionalidade desativada. A janela de um mês do contrato anterior começa quando o app compatível está disponível na loja, conforme o PRD. Qualquer divergência entre regra monetária planejada e DTO publicado exige reconciliação explícita, preservando compatibilidade. Clientes `web-*` acessam as contas do backoffice (Equipe Pertin e administrador do condomínio, que o backend trata como contas de equipe) e usam refresh em cookie HttpOnly, com verificação de Origin e CORS por allowlist; clientes móveis usam o transporte definido para eles no contrato. Cabeçalhos de cliente não substituem a autorização de AD-2.

### AD-5 — Ambientes e credenciais de execução [ADOPTED]

- **Binds:** backend e preparação operacional; RNF-03 e RNF-06.
- **Prevents:** DDL em cada inicialização da API, uso da credencial administrativa na execução comum e compartilhamento acidental de dados de ambientes.
- **Rule:** desenvolvimento, homologação e produção têm bancos e credenciais próprios. Migrações SQL e política de privilégios são aplicadas em uma etapa única com credencial administrativa; a API recebe somente sua credencial de execução. Segredos ficam fora do código e dos logs. Após restauração de produção, a conciliação financeira antecede a retomada de novas cobranças. Os logins do backoffice são separados por ambiente e por tipo de conta, e uma conta, convite, link de redefinição ou sessão de um ambiente não vale em outro. A escolha de provedor e os parâmetros operacionais seguem o registro de hospedagem.

### AD-6 — Autonomia das aplicações e documentação centralizada [ADOPTED]

- **Binds:** Android, PDV, backoffice e documentação oficial.
- **Prevents:** cópias divergentes do planejamento, builds dependentes de arquivos de documentação e novas bases Android independentes por público.
- **Rule:** a base Android compartilhada atende cliente, backoffice Android e PDV por product flavors e source sets específicos quando implementados, preservando código comum. A entrada permanece em uma única MainActivity, com telas como destinos Compose internos. Clientes e backend podem ser publicados independentemente dentro dos contratos suportados. Recursos de execução e código ficam em suas aplicações; diretrizes e tokens de referência ficam em `pertin-docs/design-system`. Os artefatos de `pertin-design`, incluindo seus guias, permanecem somente leitura. A UX do morador não define automaticamente a UX web do operador.

Nesta revisão, a implementação do usuário se limita ao app e ao backoffice. O backend permanece somente para consulta, sob responsabilidade de outro desenvolvedor; necessidades de mudança são registradas para alinhamento, sem alteração desse repositório.

### AD-7 — Persistência e recuperação da compra pelo app

- **Binds:** Android do morador e interfaces de `orders`, `payments` e `wallet` para E6.1/E6.2. A recuperação de tentativa financeira também se aplica às recargas de E5.2/E5.4.
- **Prevents:** perda do rascunho na recriação do processo, perda de resultado financeiro e duplicação de pedido, cobrança, débito ou crédito após reenvio.
- **Rule:** o Android persiste o rascunho local no escopo de conta, loja e visita. Ao voltar, usa o instante salvo da ida para segundo plano para verificar os 15 minutos, independentemente da validade da autenticação. Antes de enviar uma solicitação financeira, o app persiste sua identidade de operação para reenvio ou consulta. O backend define o estado oficial do pedido e das tentativas, conforme a propriedade de AD-1, e recupera a mesma operação quando recebe novamente o mesmo identificador, inclusive se a primeira resposta se perdeu. O backend verifica o resultado de tentativas iniciadas mesmo após o vencimento do código Pix, o fechamento do app, a perda da sessão ou o fim da visita. Consultas seguem AD-2 e cada confirmação aplica seu efeito uma única vez conforme AD-3. Uma nova tentativa equivalente exige resultado definitivo sem cobrança na tentativa anterior. A troca explícita de meio com Pix válido segue FR-4.3.8, com a primeira confirmação concluindo a compra e as posteriores indo para conciliação.

### AD-8 — Valores e conciliação financeira do MVP

- **Binds:** `wallet`, `orders`, `payments`, atendimento financeiro e clientes V1 de carteira e compra pelo app. Aplica RNF-03 e os critérios de E1.7, E5 e E6.2.
- **Prevents:** perda de precisão, trânsito de saldo entre lojas, dupla conclusão ou devolução e perda da obrigação financeira após exclusão de conta.
- **Rule:** os campos numéricos `*Cents` da API V1 representam centavos inteiros em BRL dentro da faixa segura de JavaScript. Adaptadores verificam limites antes de converter, persistir ou publicar valores, incluindo saldos acumulados. Cálculos que usam o helper de dinheiro mantêm `bigint` no domínio. O backend vincula a recarga à conta e à loja de origem e verifica esse escopo no débito de compra. Para cada pagamento ou devolução, verifica a referência da transação, valor, moeda, escopo e estado antes de registrar o efeito, conforme AD-1 a AD-3.

  O primeiro pagamento válido registrado atomicamente conclui a compra elegível. O identificador da transação distingue reenvio do mesmo efeito de um segundo pagamento real. Um pagamento adicional ou confirmado após cancelamento definitivo fica vinculado ao pedido em conciliação. O estorno usa registro próprio com referência à origem, valor, estado e responsável, incluindo quando o financeiro o inicia no painel do provedor. Cada devolução só produz efeito uma vez e as devoluções vinculadas respeitam o valor da transação original. A confirmação do provedor é a evidência de devolução externa. Movimentos na carteira usam lançamentos compensatórios, preservam o histórico e mantêm saldo disponível não negativo. Se uma reversão de recarga superar o saldo disponível, a carteira fica bloqueada para novas recargas e pagamentos com saldo, e a diferença permanece em conciliação assistida.

  A exclusão definitiva baixa o saldo residual uma única vez, com motivo e valor auditáveis, conforme a regra de produto e a validação do arranjo contratado. Solicitações em carência preservam o saldo. Tentativas pendentes e estornos independentes da exclusão têm protocolo financeiro separado do cadastro, com acesso restrito e retenção limitada à finalidade e ao prazo aplicáveis. Uma recarga só confirmada depois do encerramento segue para conciliação com a transação de origem.

### AD-9 — Evidência de entrada, saída e pagamento externo

- **Binds:** `visits`, `pos`, `payments` e `wallet`, interfaces de Android e backoffice e adaptadores da controladora, maquineta e provedor.
- **Prevents:** confundir autorização com abertura física, atribuir saída sem vínculo, duplicar comandos externos e associar pagamento ao pedido pela ordem temporal ou pelo CPF do Pix.
- **Rule:** o backend usa o QR fixo para autorizar a porta da loja e usa o retorno da controladora para qualificar o resultado do comando idempotente. A visita tem conta, loja, identificador e validade de 30 minutos no piloto. O botão de saída opera localmente e um evento genérico é registrado apenas no escopo da porta e da loja. Somente um vínculo verificável permite encerrar a visita pelo evento antes do prazo. O terminal e o provedor online usam tentativas internas e referências externas estáveis para recuperar comandos e validar confirmações. O identificador do pagamento vincula o Pix ao pedido do totem. O CPF informado no totem vincula a conta no escopo da loja. Cada integração exige as evidências específicas de bancada ou sandbox do contrato. [Integrações V1](integracoes-v1.md)

## Consistency Conventions

| Concern | Convention |
| --- | --- |
| Identidade e escopo | `Principal`, autorização por loja/ação e vínculo com a conta, conforme AD-2 e o contrato de acesso. |
| Erros e paginação | Consumir o envelope e os schemas da revisão fixa do OpenAPI; usar código estável de erro. O código observado usa `{ error: { code, message, requestId, details? } }` e paginação por cursor. |
| Valores monetários | Centavos inteiros em BRL. Campos `*Cents` numéricos da V1 seguem AD-8. O helper de domínio preserva `bigint` e os contratos que usam `MoneyDto` mantêm sua representação publicada. |
| Tempo e identidade persistida | O backend observado usa UUIDv7 em `BINARY(16)` e `DATETIME(3)` em UTC; os formatos REST vêm dos schemas. |
| Operação e auditoria | Logs sem segredos; eventos operacionais e auditoria seguem sua política de gravação e escopo. Metas de retenção e recuperação são fechadas antes da preparação de produção. |

## Stack

Retrato do `package-lock.json` do backend em `a32684d`; versões de runtime/banco observadas nos arquivos de build. A reprodução usa esses arquivos do repositório, sem interpretar esta tabela como uma solicitação de atualização. Em 2026-12-21, o HEAD do backend (`3d21b23`) mantém as mesmas versões, os mesmos ADRs e o mesmo Dockerfile; os dois commits posteriores a `a32684d` acrescentam ambientes locais dev/homolog/prod e o limiar padrão de 5 para estoque baixo.

| Name | Version |
| --- | --- |
| Fastify | 5.12.8 |
| Zod | 4.6.7 |
| fastify-type-provider-zod | 7.0.0 |
| Drizzle ORM | 0.45.4 |
| mysql2 | 3.26.1 |
| drizzle-kit | 0.31.11 |
| TypeScript | 7.0.2 |
| Node.js na imagem de build/runtime | 24-slim |
| MySQL no ambiente local | 8.4 |

## Structural Seed

Em 2026-12-27, o backend está em `0fc13c9` e mantém as versões da tabela acima. Desde `a32684d`, ele ganhou o módulo `analytics` (painel de Início e métricas) e os ADRs [0008](https://github.com/EricksonMoura45/pertin-backend/blob/0fc13c9548a126b4770d06f9d2a0a7e254da5a3d/docs/adr/0008-google-cloud.md) (Google Cloud), [0009](https://github.com/EricksonMoura45/pertin-backend/blob/0fc13c9548a126b4770d06f9d2a0a7e254da5a3d/docs/adr/0009-contas-backoffice-portais-desenvolvedor.md) (contas do backoffice), [0010](https://github.com/EricksonMoura45/pertin-backend/blob/0fc13c9548a126b4770d06f9d2a0a7e254da5a3d/docs/adr/0010-analytics-metricas.md) (métricas) e [0011](https://github.com/EricksonMoura45/pertin-backend/blob/0fc13c9548a126b4770d06f9d2a0a7e254da5a3d/docs/adr/0011-logs-grafana-loki.md) (logs).

Módulos e tabelas detalhados pertencem ao código. As fontes verificadas são os [ADRs](https://github.com/EricksonMoura45/pertin-backend/tree/a32684dbc241940e8403c4141d23ee9d0cbd96bb/docs/adr), as [regras de dependência](https://github.com/EricksonMoura45/pertin-backend/blob/a32684dbc241940e8403c4141d23ee9d0cbd96bb/.dependency-cruiser.cjs), a [composição](https://github.com/EricksonMoura45/pertin-backend/blob/a32684dbc241940e8403c4141d23ee9d0cbd96bb/src/main/container.ts), os [grants](https://github.com/EricksonMoura45/pertin-backend/blob/a32684dbc241940e8403c4141d23ee9d0cbd96bb/src/platform/db/grants.ts) e a [unidade de trabalho](https://github.com/EricksonMoura45/pertin-backend/blob/a32684dbc241940e8403c4141d23ee9d0cbd96bb/src/platform/db/unit-of-work.ts).

O Dockerfile permite executar a API em contêiner e o ambiente local usa MySQL. A hospedagem de produção é o Google Cloud (Cloud Run e Cloud SQL para MySQL), decidida em 2026-12-21; a proposta AWS do ADR 0006 do backend não foi adotada. Nada disso comprova implantação, e os arquivos do repositório não a indicam. Saúde e prontidão têm endpoints próprios, fora de `/v1`; a topologia final e os parâmetros do provedor seguem [hospedagem](hospedagem.md). Em 27/12, o responsável pelo produto adiou essa contratação: enquanto não houver clientes, o Pertin usa um servidor próprio, preparado pelo desenvolvedor do backend.

O app já tem flavors de ambiente (`dev`, `homolog` e `prod`), com `applicationId` e API próprios; eles não são os product flavors de AD-6. A diretriz Android de AD-6 herda as instruções do working tree da aplicação, já presentes antes desta revisão e registradas no [log de decisões](.memlog.md). Ela mantém as variantes futuras na mesma base; não acrescenta uma entrega dessas variantes à V1.

## Capability → Architecture Map

| Capability / Area | Lives in | Governed by |
| --- | --- | --- |
| Contas e aprovação | Módulo identity e aplicações clientes | AD-1, AD-2, AD-4 e [acesso ao backoffice](acesso-backoffice.md) |
| Catálogo e publicação | Módulos catalog/CMS e suas interfaces | AD-1, AD-2, AD-4 |
| Entrada e visita | Módulo visits e adaptador da controladora | AD-1, AD-2, AD-4 e AD-9 |
| Pedido, pagamento e carteira | Módulos orders/wallet e futuras integrações payments/pos | AD-1 a AD-4 e AD-7 a AD-9 |
| Atendimento e incidentes | Módulo support e backoffice | AD-1, AD-2, AD-3 |
| Ambientes e operação | Composição, migrações, jobs e observabilidade | AD-3, AD-5, [hospedagem](hospedagem.md) e [monitoramento](monitoramento.md) |
| Clientes e design system | Bases Android/web e documentação central | AD-4, AD-6 |

## Deferred

- **Hospedagem:** o provedor está decidido (Google Cloud). Faltam validar o serviço, a região e a versão do Cloud SQL para MySQL, desenhar a topologia e o pipeline e escolher o provedor de e-mail, que o ADR 0006 previa como Amazon SES. O backend registrou a decisão no ADR 0008, que supera o ADR 0006. Isso deve estar pronto antes de preparar os ambientes gerenciados; esta revisão não provisiona recursos.
- **Integração financeira:** AD-8 fixa a representação monetária da V1 e o fluxo de estorno. O contrato versionado, as garantias dos adaptadores, a operação de devoluções pelo provedor e a homologação financeira seguem em RDY-06.
- **Transações entre módulos financeiros:** explicitar os contratos públicos que permitam a única transação de AD-3, sem acesso direto aos repositórios privados. Resolver ao detalhar a primeira história que combine débito, pedido e confirmação.
- **Cobertura multicliente:** o ADR 0007 estabelece clientes web de equipe e transporte de refresh por plataforma; a comprovação de todas as rotas afetadas ainda depende de validação integrada. Tratar cabeçalhos como metadados e validar a autorização no servidor, conforme AD-2. Resolver a cobertura antes do aceite das histórias de autenticação web.
- **Entrega do contrato:** o CI observado executa validações e build, mas a publicação de revisões identificáveis, a comparação de compatibilidade e a geração/pinagem dos clientes ainda precisam de implementação e evidência. Resolver antes da primeira publicação coordenada que dependa desse mecanismo. Coexistência de versões e atualização obrigatória são requisitos de evolução, sem comprovação nesta revisão.
- **Porta, terminal e pagamentos reais:** executar as entregas de bancada e homologação de AD-9. Os modelos da controladora e da maquineta, o provedor contratado e a revisão integrada da API aguardam evidência. [Entregas de integração](integracoes-v1.md#entregas-de-integração-e-homologação)
- **Web e produtos Android futuros:** o backoffice usa React Router em modo framework como SPA, sem servidor próprio (decidido em 27/12, RDY-11). Falta preparar os product flavors antes das histórias das respectivas variantes. A base atual do Android continua sendo a interface do cliente.
- **Políticas de produto e UX:** o PRD registra estoque no catálogo, CPF informado no totem, ciclo do rascunho e da sessão e política financeira do MVP (RDY-02 a RDY-05). RDY-09 definiu o tutorial na ordem do design e as notificações por tipo, sem mensagem de manutenção por ora; lembrança de e-mail e biometria seguem em RDY-07.
- **Operação de produção:** fechar dimensionamento, versões/digests das imagens e do mecanismo gerenciado, retenção, RTO/RPO, política de backup e restauração e adaptador de e-mail antes do deploy operacional.
