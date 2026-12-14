---
name: Pertin
type: architecture-spine
purpose: build-substrate
altitude: initiative
paradigm: "Monólito modular com arquitetura hexagonal por módulo"
scope: "Reconciliação da base técnica e das invariantes compartilhadas entre backend, Android, PDV e backoffice"
status: draft
created: 2026-12-12
updated: 2026-12-13
binds: [RNF-01, RNF-03, RNF-04, RNF-06]
sources:
  - ../../prds/prd-Pertin-2026-10-28/prd.md
  - ../../epics.md
  - https://github.com/EricksonMoura45/pertin-backend/tree/a32684dbc241940e8403c4141d23ee9d0cbd96bb/docs/adr
companions: [stack-tecnica.md, acesso-backoffice.md, carrinho-pdv.md, hospedagem.md, monitoramento.md]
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
- **Rule:** o backend recompõe o `Principal` do banco por requisição e verifica situação, aprovação, loja e permissão vigente. A operação deriva seu escopo desse principal ou de autorização explícita sobre a loja; identificadores do cliente não concedem acesso. FKs compostas mantêm loja e condomínio coerentes. A API usa DML mínimo por tabela; auditoria aceita somente inserção e leitura. Operações globais de administrador são explícitas e auditadas. Testes no MySQL real verificam acesso autorizado, rejeição entre lojas/contas e privilégios da aplicação. Esta decisão substitui a premissa anterior de PostgreSQL/RLS.

### AD-3 — Atomicidade e efeitos externos [ADOPTED]

- **Binds:** gravações financeiras e administrativas atômicas; RNF-03.
- **Prevents:** atualização parcial de dados que pertencem à mesma operação e repetição de efeitos externos quando a transação é refeita.
- **Rule:** casos de uso recebem uma porta de unidade de trabalho; o adaptador coordena a transação MySQL. Gravações que devam ocorrer juntas usam a mesma transação e preservam as fronteiras de propriedade de AD-1. A composição do fluxo vincula as portas participantes ao mesmo contexto transacional; uma chamada interna não pode confirmar uma transação independente quando precisa participar da atomicidade do fluxo. O callback repetível da transação não envia e-mail nem chama provedor externo. Identidades de operação e confirmações repetidas preservam um único efeito de negócio. Implementações dos fluxos futuros precisam demonstrar essa coordenação antes do aceite.

### AD-4 — Contrato executável e compatibilidade [ADOPTED]

- **Binds:** backend, clientes Android e backoffice; RNF-04.
- **Prevents:** documentação manual divergente dos schemas, adaptação de cliente baseada em exemplos fictícios e alteração implícita de protocolo.
- **Rule:** schemas Fastify/Zod geram o OpenAPI por versão maior; JSON, HTML e demais saídas são derivados. Cada cliente deve fixar uma revisão do contrato para gerar e adaptar suas chamadas. Rotas usam a versão maior; o prefixo padrão observado é `/app/api/v1`. A evolução do CI deve publicar revisões identificáveis e verificar compatibilidade das versões suportadas. Cada cliente só ativa uma funcionalidade dependente de nova capacidade após o backend de produção anunciar suporte; a ausência desse anúncio mantém a funcionalidade desativada. A janela de um mês do contrato anterior começa quando o app compatível está disponível na loja, conforme o PRD. Qualquer divergência entre regra monetária planejada e DTO publicado exige reconciliação explícita, preservando compatibilidade. Clientes `web-*` acessam contas de equipe e usam refresh em cookie HttpOnly, com verificação de Origin e CORS por allowlist; clientes móveis usam o transporte definido para eles no contrato. Cabeçalhos de cliente não substituem a autorização de AD-2.

### AD-5 — Ambientes e credenciais de execução [ADOPTED]

- **Binds:** backend e preparação operacional; RNF-03 e RNF-06.
- **Prevents:** DDL em cada inicialização da API, uso da credencial administrativa na execução comum e compartilhamento acidental de dados de ambientes.
- **Rule:** desenvolvimento, homologação e produção têm bancos e credenciais próprios. Migrações SQL e política de privilégios são aplicadas em uma etapa única com credencial administrativa; a API recebe somente sua credencial de execução. Segredos ficam fora do código e dos logs. Após restauração de produção, a conciliação financeira antecede a retomada de novas cobranças. A escolha de provedor e os parâmetros operacionais seguem o registro de hospedagem.

### AD-6 — Autonomia das aplicações e documentação centralizada [ADOPTED]

- **Binds:** Android, PDV, backoffice e documentação oficial.
- **Prevents:** cópias divergentes do planejamento, builds dependentes de arquivos de documentação e novas bases Android independentes por público.
- **Rule:** a base Android compartilhada atende cliente, backoffice Android e PDV por product flavors e source sets específicos quando implementados, preservando código comum. A entrada permanece em uma única MainActivity, com telas como destinos Compose internos. Clientes e backend podem ser publicados independentemente dentro dos contratos suportados. Recursos de execução e código ficam em suas aplicações; diretrizes e tokens de referência ficam em `pertin-docs/design-system`. Os artefatos de `pertin-design`, incluindo seus guias, permanecem somente leitura. A UX do morador não define automaticamente a UX web do operador.

Nesta revisão, a implementação do usuário se limita ao app e ao backoffice. O backend permanece somente para consulta, sob responsabilidade de outro desenvolvedor; necessidades de mudança são registradas para alinhamento, sem alteração desse repositório.

## Consistency Conventions

| Concern | Convention |
| --- | --- |
| Identidade e escopo | `Principal`, autorização por loja/ação e vínculo com a conta, conforme AD-2 e o contrato de acesso. |
| Erros e paginação | Consumir o envelope e os schemas da revisão fixa do OpenAPI; usar código estável de erro. O código observado usa `{ error: { code, message, requestId, details? } }` e paginação por cursor. |
| Valores monetários | Unidades monetárias inteiras. A convenção planejada de `bigint`/`MoneyDto` permanece vigente; a diferença para `*Cents` numérico é uma divergência de implementação a reconciliar, sem alterar o código ou adotar um formato global novo nesta revisão. |
| Tempo e identidade persistida | O backend observado usa UUIDv7 em `BINARY(16)` e `DATETIME(3)` em UTC; os formatos REST vêm dos schemas. |
| Operação e auditoria | Logs sem segredos; eventos operacionais e auditoria seguem sua política de gravação e escopo. Metas de retenção e recuperação são fechadas antes da preparação de produção. |

## Stack

Retrato do `package-lock.json` do backend em `a32684d`; versões de runtime/banco observadas nos arquivos de build. A reprodução usa esses arquivos do repositório, sem interpretar esta tabela como uma solicitação de atualização.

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

Módulos e tabelas detalhados pertencem ao código. As fontes verificadas são os [ADRs](https://github.com/EricksonMoura45/pertin-backend/tree/a32684dbc241940e8403c4141d23ee9d0cbd96bb/docs/adr), as [regras de dependência](https://github.com/EricksonMoura45/pertin-backend/blob/a32684dbc241940e8403c4141d23ee9d0cbd96bb/.dependency-cruiser.cjs), a [composição](https://github.com/EricksonMoura45/pertin-backend/blob/a32684dbc241940e8403c4141d23ee9d0cbd96bb/src/main/container.ts), os [grants](https://github.com/EricksonMoura45/pertin-backend/blob/a32684dbc241940e8403c4141d23ee9d0cbd96bb/src/platform/db/grants.ts) e a [unidade de trabalho](https://github.com/EricksonMoura45/pertin-backend/blob/a32684dbc241940e8403c4141d23ee9d0cbd96bb/src/platform/db/unit-of-work.ts).

O Dockerfile permite executar a API em contêiner e o ambiente local usa MySQL. O desenho de produção precisa ser reconciliado entre a decisão anterior de Google Cloud e a proposta AWS, sem inferir implantação a partir desses arquivos. Saúde e prontidão têm endpoints próprios, fora de `/v1`; a topologia final e os parâmetros do provedor seguem [hospedagem](hospedagem.md).

A diretriz Android de AD-6 herda as instruções do working tree da aplicação, já presentes antes desta revisão e registradas no [log de decisões](.memlog.md). Ela mantém as variantes futuras na mesma base; não acrescenta uma entrega dessas variantes à V1.

## Capability → Architecture Map

| Capability / Area | Lives in | Governed by |
| --- | --- | --- |
| Contas e aprovação | Módulo identity e aplicações clientes | AD-1, AD-2, AD-4 |
| Catálogo e publicação | Módulos catalog/CMS e suas interfaces | AD-1, AD-2, AD-4 |
| Entrada e visita | Módulo visits e adaptador da controladora | AD-1, AD-2, AD-4 |
| Pedido, pagamento e carteira | Módulos orders/wallet e futuras integrações payments/pos | AD-1, AD-2, AD-3, AD-4 |
| Atendimento e incidentes | Módulo support e backoffice | AD-1, AD-2, AD-3 |
| Ambientes e operação | Composição, migrações, jobs e observabilidade | AD-3, AD-5 |
| Clientes e design system | Bases Android/web e documentação central | AD-4, AD-6 |

## Deferred

- **Hospedagem:** reconciliar a escolha anterior de Google Cloud com o ADR 0006, que propõe AWS sem infraestrutura implantada. A situação deve estar decidida antes de preparar os ambientes gerenciados; esta revisão não provisiona recursos.
- **Conformidade monetária:** o helper de domínio usa `bigint`/`MoneyDto`, mas rotas e repositórios de carteira usam `*Cents` numérico. Resolver representação, limites, serialização e compatibilidade antes de concluir as histórias financeiras afetadas; o relatório de readiness continua aplicável.
- **Transações entre módulos financeiros:** explicitar os contratos públicos que permitam a única transação de AD-3, sem acesso direto aos repositórios privados. Resolver ao detalhar a primeira história que combine débito, pedido e confirmação.
- **Cobertura multicliente:** o ADR 0007 estabelece clientes web de equipe e transporte de refresh por plataforma; a comprovação de todas as rotas afetadas ainda depende de validação integrada. Tratar cabeçalhos como metadados e validar a autorização no servidor, conforme AD-2. Resolver a cobertura antes do aceite das histórias de autenticação web.
- **Entrega do contrato:** o CI observado executa validações e build, mas a publicação de revisões identificáveis, a comparação de compatibilidade e a geração/pinagem dos clientes ainda precisam de implementação e evidência. Resolver antes da primeira publicação coordenada que dependa desse mecanismo. Coexistência de versões e atualização obrigatória são requisitos de evolução, sem comprovação nesta revisão.
- **Porta, terminal e pagamentos reais:** selecionar capacidades externas, estados e homologação antes de aceitar histórias que dependam delas. `FakePaymentGateway` e fixtures não comprovam operação integrada.
- **Web e produtos Android futuros:** selecionar framework/renderização web e preparar os flavors antes das histórias das respectivas variantes. A base atual do Android continua sendo a interface do cliente.
- **Políticas de produto e UX:** estoque no catálogo e CPF informado no totem foram confirmados em 2026-12-13 e incorporados ao PRD (RDY-02/RDY-03). Prazos do pedido/sessão, limites de carteira e ordem do tutorial permanecem nos respectivos achados abertos de readiness.
- **Operação de produção:** fechar dimensionamento, versões/digests das imagens e do mecanismo gerenciado, retenção, RTO/RPO, política de backup e restauração e adaptador de e-mail antes do deploy operacional.
