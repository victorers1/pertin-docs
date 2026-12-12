# Reconciliação independente — clientes e operação

Data: 2026-12-12. Escopo: RDY-01, fronteiras de clientes, publicação independente, recursos locais e estado da infraestrutura. Esta revisão inspecionou os arquivos locais; não executou nem provisionou aplicações e não escolheu provedor de hospedagem.

**Resultado: ajustes documentais necessários.** A arquitetura central já substitui Express/Prisma/PostgreSQL por Fastify/Drizzle/MySQL e registra corretamente que os clientes possuem suas implementações e recursos. Persistem ambiguidades entre regras arquiteturais adotadas, capacidades verificadas no código e operação ainda não preparada.

Entradas: [arquitetura central](../ARCHITECTURE-SPINE.md), [stack](../stack-tecnica.md), [hospedagem](../hospedagem.md), [acesso](../acesso-backoffice.md), [carrinho PDV](../carrinho-pdv.md), [monitoramento](../monitoramento.md), regras locais de `app/AGENTS.md` e `backoffice/AGENTS.md`, e código/ADRs do backend em `a32684dbc241940e8403c4141d23ee9d0cbd96bb`. As regras dos dois arquivos de agentes foram lidas no checkout com alterações locais; os links de código abaixo identificam revisões publicadas e não representam essas alterações locais dos agentes.

## Pontos a reconciliar

### CO-01 — Hospedagem ainda tem duas direções com linguagem de decisão vigente

**Prioridade:** alta. **Destino:** [hospedagem](../hospedagem.md), com reflexo em AD-5 e Deferred.

O aviso de revisão diz que o destino de produção está em reconciliação, mas o corpo ainda apresenta Cloud Run/Cloud SQL PostgreSQL como “Escolha atual”, orienta executar API Express e usa “O repositório do backend versiona a infraestrutura como código”. Isso não combina com o backend adotado nem com a ausência de escolha de hospedagem nesta sessão.

O [ADR 0006](https://github.com/EricksonMoura45/pertin-backend/blob/a32684dbc241940e8403c4141d23ee9d0cbd96bb/docs/adr/0006-aws.md#L1) é explicitamente uma proposta AWS, com Terraform/CDK, SES, pipeline e backup/restauração pendentes. O [README](https://github.com/EricksonMoura45/pertin-backend/blob/a32684dbc241940e8403c4141d23ee9d0cbd96bb/README.md#L26) também apresenta AWS como previsto. Nenhuma dessas fontes comprova infraestrutura implantada ou revoga uma decisão de hospedagem do usuário.

**Correção:** declarar uma única situação atual: hospedagem pendente de decisão. Manter o registro histórico explicitamente superado/suspenso; retirar instruções operacionais de Express/PostgreSQL do caminho vigente. Requisitos de IaC, ambientes, credenciais, backups e recuperação podem permanecer como obrigações para preparar a operação, com implementação pendente. Não selecionar provedor nesta revisão.

### CO-02 — Pipeline, geração de clientes e encerramento de versões aparecem como capacidades existentes

**Prioridade:** alta. **Destino:** AD-4 e seções de contrato/clientes/publicação da [stack](../stack-tecnica.md).

A stack afirma que o CI publica cada revisão do contrato, compara com o último contrato de cada versão suportada e que Android/backoffice geram clientes de uma revisão fixa. O spine diz que a compatibilidade é verificada no CI. Essas são regras válidas como direção adotada, mas a verificação atual não demonstra sua implementação:

- O [CI do backend](https://github.com/EricksonMoura45/pertin-backend/blob/a32684dbc241940e8403c4141d23ee9d0cbd96bb/.github/workflows/ci.yml#L16) executa instalação, typecheck, regras de dependência, testes, verificação de migração, build e audit. Não contém publicação de artefato do OpenAPI nem comparação entre revisões de contratos suportados.
- O [teste OpenAPI](https://github.com/EricksonMoura45/pertin-backend/blob/a32684dbc241940e8403c4141d23ee9d0cbd96bb/tests/unit/openapi.test.ts#L6) verifica igualdade do arquivo versionado com as rotas atuais. Isso demonstra prevenção de deriva da documentação, não compatibilidade com um contrato anteriormente publicado.
- O [build Android](https://github.com/victorers1/pertin-android/blob/4b8be61e755ac963d25cea8fc543ccb35385cb84/app/build.gradle.kts#L54) não configura geração de cliente HTTP; os arquivos de aplicação inspecionados descrevem portas para esse adaptador. O [backoffice](https://github.com/victorers1/pertin-backoffice/blob/d107c4e2b0f3d2f3dfa5674b82d837ca910aa33c/package.json#L2) é um conjunto de POCs, cuja [documentação](https://github.com/victorers1/pertin-backoffice/blob/d107c4e2b0f3d2f3dfa5674b82d837ca910aa33c/pocs/README.md#L101) identifica a API local como simulador e exclui OpenAPI gerado.
- O [registro de rotas](https://github.com/EricksonMoura45/pertin-backend/blob/a32684dbc241940e8403c4141d23ee9d0cbd96bb/src/platform/http/app.ts#L116) expõe `/v1`. A fábrica de erro [426 CLIENT_UPGRADE_REQUIRED](https://github.com/EricksonMoura45/pertin-backend/blob/a32684dbc241940e8403c4141d23ee9d0cbd96bb/src/platform/kernel/errors.ts#L26) existe, mas a busca por seus usos em `src/` encontrou somente a definição. A coleta de `X-Client-Version` não constitui bloqueio de versão.

**Correção:** preservar publicação independente, revisão fixa, convivência de contratos e janela de atualização como requisitos. Registrar geração, publicação/comparação de contratos, matriz de versões e resposta para versões encerradas como implementação pendente; não apresentá-las como validações já entregues. A janela de um mês e os fluxos distintos de atualização do morador, PDV e backoffice permanecem inalterados.

### CO-03 — Modos de autenticação por cliente do ADR 0007 não estão representados integralmente

**Prioridade:** alta. **Destino:** AD-4/Consistency Conventions e contrato de acesso da [stack](../stack-tecnica.md).

O [ADR 0007](https://github.com/EricksonMoura45/pertin-backend/blob/a32684dbc241940e8403c4141d23ee9d0cbd96bb/docs/adr/0007-api-multicliente.md#L3) define API única, os tipos `android-resident`, `android-pos` e `web-backoffice`, clientes `web-*` exclusivos da equipe, refresh HttpOnly e CORS explícito. O spine preserva prefixo/envelope, mas omite essas diferenças no contrato compartilhado.

Há evidência parcial de execução: o [login](https://github.com/EricksonMoura45/pertin-backend/blob/a32684dbc241940e8403c4141d23ee9d0cbd96bb/src/modules/identity/application/auth-service.ts#L125) rejeita morador em cliente web; a [resposta HTTP](https://github.com/EricksonMoura45/pertin-backend/blob/a32684dbc241940e8403c4141d23ee9d0cbd96bb/src/modules/identity/http/auth-routes.ts#L30) envia refresh em cookie HttpOnly/SameSite Strict para web e no corpo para mobile; [CORS](https://github.com/EricksonMoura45/pertin-backend/blob/a32684dbc241940e8403c4141d23ee9d0cbd96bb/src/platform/http/app.ts#L70) usa lista explícita e [uso do cookie](https://github.com/EricksonMoura45/pertin-backend/blob/a32684dbc241940e8403c4141d23ee9d0cbd96bb/src/modules/identity/http/auth-routes.ts#L48) verifica Origin.

A implementação integral da exclusividade web não foi demonstrada: a rota de [cadastro](https://github.com/EricksonMoura45/pertin-backend/blob/a32684dbc241940e8403c4141d23ee9d0cbd96bb/src/modules/identity/http/auth-routes.ts#L80) repassa o contexto do cliente ao cadastro de morador; a [renovação](https://github.com/EricksonMoura45/pertin-backend/blob/a32684dbc241940e8403c4141d23ee9d0cbd96bb/src/modules/identity/application/auth-service.ts#L163) não repete a restrição de papel por cliente visível no login. O [hook](https://github.com/EricksonMoura45/pertin-backend/blob/a32684dbc241940e8403c4141d23ee9d0cbd96bb/src/platform/http/app.ts#L83) coleta strings de headers e identifica web pelo prefixo; não valida uma enumeração fechada. Esses headers descrevem o consumidor e não substituem autorização pelo principal.

**Correção:** incorporar os modos do ADR como regra; distinguir os controles comprovados da conformidade ainda a validar no conjunto de cadastro/renovação/troca de credencial. Não ampliar a alegação de conformidade para todo fluxo de identidade sem testes correspondentes. Isso é alinhamento técnico, não uma nova decisão de produto.

### CO-04 — A fronteira Android está correta, mas faltam regras concretas já confirmadas

**Prioridade:** média. **Destino:** AD-6 ou detalhamento Android da [stack](../stack-tecnica.md).

AD-6 já exige uma base Android e diferenciação por produto, preservando a autonomia de publicação e o design system central. As regras locais de `app/AGENTS.md`, linhas 9–11, especificam os mecanismos: product flavors; código comum em `app/src/main`; entradas, recursos e integrações específicos nos source sets dos flavors; uma única `MainActivity` de entrada e destinos Compose internos. O spine não expressa esses mecanismos; a stack só explicita flavors.

**Correção:** acrescentar esse detalhamento, incluindo que os flavors de backoffice e PDV serão configurados quando suas variantes forem implementadas. O [build atual](https://github.com/victorers1/pertin-android/blob/4b8be61e755ac963d25cea8fc543ccb35385cb84/app/build.gradle.kts#L8) não define product flavors, portanto não apresentá-los como entregues. Manter framework/renderização web em aberto, como determinam as regras locais do backoffice.

### CO-05 — Monitoramento e recuperação de produção precisam ser identificados como operação planejada

**Prioridade:** média. **Destino:** [monitoramento](../monitoramento.md), [stack](../stack-tecnica.md) e [hospedagem](../hospedagem.md).

As obrigações de backup, PITR, restauração testada, alertas e monitor externo podem permanecer normativas. A linguagem “O banco de produção tem backups automáticos” e “O Better Stack hospeda a página de status” admite leitura como implantação existente. O [ADR 0006](https://github.com/EricksonMoura45/pertin-backend/blob/a32684dbc241940e8403c4141d23ee9d0cbd96bb/docs/adr/0006-aws.md#L16) lista backup/restauração, IaC e deploy como pendentes; os arquivos inspecionados não comprovam monitores, página externa ou infraestrutura de produção configurados.

**Correção:** deixar explícito o caráter de requisitos para preparação da produção, com evidência operacional exigida no aceite. Isso preserva a decisão existente de usar Better Stack sem alegar conta, página ou monitores configurados. Não é necessário escolher provedor nem reabrir políticas de produto para esse ajuste.

### CO-06 — Prefixo configurável tem condição operacional no healthcheck do contêiner

**Prioridade:** média, antes do primeiro deploy. **Destino:** registro de hospedagem/preparação de produção.

A [configuração](https://github.com/EricksonMoura45/pertin-backend/blob/a32684dbc241940e8403c4141d23ee9d0cbd96bb/src/platform/config/env.ts#L23) aceita `API_PREFIX`; as [sondas HTTP](https://github.com/EricksonMoura45/pertin-backend/blob/a32684dbc241940e8403c4141d23ee9d0cbd96bb/src/platform/http/app.ts#L109) derivam health e ready desse valor. O [HEALTHCHECK do Dockerfile](https://github.com/EricksonMoura45/pertin-backend/blob/a32684dbc241940e8403c4141d23ee9d0cbd96bb/Dockerfile#L22) fixa `/app/api/health`.

**Correção:** documentar o padrão observado `/app/api` sem prometer que todo o empacotamento acompanha uma troca de prefixo. Se a preparação do deploy alterar o prefixo, deve alinhar e validar as sondas do contêiner e do balanceador. Nenhuma troca de prefixo ou aplicação foi feita nesta revisão.

## Alinhamentos já sustentados

- A publicação independente dos clientes e do backend dentro dos contratos suportados está registrada em AD-6 e não conflita com o backend publicado como monólito. Autonomia dos repositórios não significa um backend por cliente.
- AD-6 preserva recursos locais e o design system oficial como documentação. O [empacotamento Android](https://github.com/victorers1/pertin-android/blob/4b8be61e755ac963d25cea8fc543ccb35385cb84/app/build.gradle.kts#L100) lê o pacote local `Pertin - Design System`; não exige o clone da documentação para empacotar esses assets. Nenhuma mudança desse caminho é necessária nesta revisão.
- AD-6 mantém os artefatos do designer somente leitura e diferencia UX web da UX do morador, em acordo com as instruções locais.
- O [Dockerfile](https://github.com/EricksonMoura45/pertin-backend/blob/a32684dbc241940e8403c4141d23ee9d0cbd96bb/Dockerfile#L10) e o [Compose local](https://github.com/EricksonMoura45/pertin-backend/blob/a32684dbc241940e8403c4141d23ee9d0cbd96bb/docker-compose.yml#L2) comprovam empacotamento da API e MySQL local. O bundle de CA RDS na imagem mostra preparação específica existente; não comprova escolha final nem implantação AWS.
- Saúde e prontidão estão corretamente fora de `/v1`. Health responde resumidamente; ready verifica o banco e retorna 200/503. Não é necessário inferir estado das integrações externas a partir dessas sondas.

## Condição para fechar esta parte de RDY-01

Incorporar CO-01 a CO-05 na documentação, registrando CO-06 para preparação do deploy; manter hospedagem explicitamente pendente até a resposta do usuário. Registrar os requisitos técnicos ainda não implementados separadamente da reconciliação documental. A substituição da stack anterior pode ficar resolvida documentalmente sem declarar a V1 integrada pronta, sem executar migração e sem alterar requisitos funcionais ou artefatos do designer.
