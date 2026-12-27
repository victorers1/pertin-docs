# Stack técnica do Pertin

As escolhas abaixo orientam o MVP. Os requisitos de qualidade e os critérios de validação estão nos [requisitos não funcionais do PRD](../../prds/prd-Pertin-2026-10-28/prd.md#7-requisitos-não-funcionais).

Revisão de 2026-12-12: os ADRs aceitos do [backend a32684d](https://github.com/EricksonMoura45/pertin-backend/tree/a32684dbc241940e8403c4141d23ee9d0cbd96bb/docs/adr) e o código existente substituem as referências anteriores a Express, Prisma e PostgreSQL/RLS. As invariantes compartilhadas estão na [arquitetura central](ARCHITECTURE-SPINE.md); o lockfile e os schemas do backend mantêm as versões e o contrato executável.

| Área | Direção técnica | Decisões em aberto |
| --- | --- | --- |
| Android | Kotlin e Jetpack Compose, com Clean Architecture, MVVM e portas e adaptadores. Uma base Android para cliente, backoffice Android e PDV; a diferenciação usa flavors quando essas variantes forem implementadas. A interface atual é a do cliente. | Configuração dos futuros flavors e integrações por produto. |
| Web e backoffice | React, TypeScript, Redux Toolkit e React Router em modo framework como SPA, publicada como arquivos estáticos. | Serviço de hospedagem dos arquivos e encaminhamento de `/app/api`. |
| Backend | Monólito modular TypeScript com Fastify, Zod e `fastify-type-provider-zod` no HTTP; Drizzle ORM e mysql2 na persistência. Módulos hexagonais e composição manual de dependências. | Contratos das integrações externas ainda não homologadas. |
| API | REST compartilhada por Android e web. O checkout existente usa `API_PREFIX=/app/api` e acrescenta `/v1`; saúde e prontidão ficam fora da versão. | Implementação do anúncio de capacidades e das transições previstas pela política de compatibilidade. |
| Persistência | MySQL 8.4, transações ACID, migrações SQL geradas por drizzle-kit e aplicadas pelo migrator Drizzle. Isolamento por autorização, filtros por loja, FKs compostas, privilégios mínimos e testes. | Dimensionamento, mecanismo gerenciado e preparação dos ambientes de produção. |
| Autenticação | JWT e refresh rotativo. O backend recompõe a identidade e as permissões atuais em cada requisição. O desenho existente está no ADR 0004. | Integração final dos clientes e reconciliação das decisões de UX da autenticação. |
| Pagamentos | Contrato interno de pagamento e adaptadores para provedores. O PDV pode usar um adaptador simulado durante o desenvolvimento. | Provedor Pix e confirmação das capacidades reais de conciliação. |

## Organização interna do backend

- O backend é um monólito modular Fastify, publicado como uma unidade. Cada módulo separa `domain`, `application`, `infrastructure` e `http`. O domínio não depende de framework ou banco; a aplicação usa portas; os adaptadores implementam essas portas. A composição fica em `src/main/container.ts`, e as dependências são verificadas pelo dependency-cruiser.
- Cada módulo controla as gravações dos dados sob sua responsabilidade. Um fluxo entre módulos chama suas interfaces internas. Para a integração de produção, pagamentos deve validar e registrar a confirmação Pix e compras deve atualizar o pedido com a atomicidade exigida.
- Na revisão inspecionada, `payments` e `pos` são módulos a implementar, `orders` oferece consultas e `wallet` usa `FakePaymentGateway`. Os contratos de produção desta seção não comprovam esses fluxos implementados nem homologados.
- Módulos se comunicam pela API pública de `index.ts`, preservando o encapsulamento dos repositórios. A plataforma não depende dos módulos.
- Cada fato de negócio tem um proprietário canônico único. Tabelas reexportadas para FKs não podem ser usadas por outro módulo para consultar ou gravar esses fatos; use os serviços públicos do proprietário. Projeções e snapshots permanecem derivados, inclusive os itens congelados de um pedido.
- Quando alterações de negócio precisarem ser atômicas, o fluxo deve coordená-las em uma única transação MySQL. A porta `UnitOfWork` mantém a aplicação independente de Drizzle. Repetições de transações não podem repetir efeitos externos; chamadas a provedores ficam nos adaptadores, fora da função repetível. A implementação dos fluxos financeiros futuros continua sujeita aos contratos e às políticas de produto pendentes.

## Contrato oficial da API

- Os schemas Fastify/Zod das rotas são a fonte do contrato executável. O backend gera `openapi/v1.json` com OpenAPI 3.1, além dos derivados de documentação. Edite os schemas e regenere os arquivos; não mantenha uma segunda definição manual das rotas.
- O prefixo padrão verificado é `/app/api/v1`. `X-Client-Type` e `X-Client-Version` identificam o cliente; erros seguem `{ error: { code, message, requestId, details? } }`. Os consumidores interpretam `code`, sem depender do texto da mensagem.
- O CI deve publicar cada revisão do contrato como artefato identificável. Android e backoffice devem fixar uma revisão no próprio pipeline, conforme a versão maior usada.
- O CI deve comparar a proposta de alteração com o último contrato publicado de cada versão maior suportada e verificar se a implementação entrega as respostas documentadas nos fluxos cobertos. A revisão inspecionada ainda não publica esse artefato nem compara revisões publicadas; essa entrega precisa de implementação e evidência.

## Clientes HTTP gerados

As regras desta seção são requisitos da integração dos clientes. A existência do OpenAPI não comprova que a geração e a pinagem já estejam configuradas em cada aplicação.

- Android e backoffice geram tipos e chamadas HTTP em Kotlin e TypeScript, respectivamente, a partir de uma revisão fixa do OpenAPI publicado pelo backend.
- No Android, o código gerado fica no adaptador de rede. No backoffice, fica na camada de acesso à API. Essas camadas convertem dados do contrato para os modelos usados pelos casos de uso e pela interface.
- Cada repositório versiona a referência ao artefato OpenAPI e a configuração da geração. As versões das ferramentas ficam para a preparação dos respectivos repositórios.

## Publicação e encerramento de versões da API

Esta é a política de evolução aprovada. O backend inspecionado registra `/v1`; coexistência, anúncio de capacidades e retirada coordenada de versões precisam de implementação e validação antes da transição correspondente.

- Primeiro, publique o backend que atende simultaneamente o contrato vigente e o novo. Depois, publique o app compatível com o novo contrato. Durante a convivência, cada cliente declara o contrato que utiliza.
- A versão anterior permanece disponível após o deploy do backend. A janela de um mês para atualização começa quando o app compatível com a nova versão está disponível na loja.
- Ao fim da janela, desative as operações da versão anterior. O roteamento continua reconhecendo a versão encerrada e retorna o código estável de atualização obrigatória. O app do morador reconhece esse código desde a V1 e oferece uma ação para abrir a loja. Falhas de rede e erros genéricos seguem o fluxo habitual de erro.
- Após a desativação, remova a implementação específica do contrato encerrado quando ela deixar de ser necessária para rollback. Mantenha o tratamento genérico para rotas encerradas enquanto os clientes antigos precisarem receber o aviso de atualização.

- O PDV é um equipamento gerenciado. O fluxo operacional prevê atualizar os tablets para o app compatível com a nova API após o deploy do backend e antes do encerramento do contrato anterior. A tela de atualização obrigatória descrita acima é requisito do app do morador.
- As atualizações do backoffice ocorrem de madrugada, fora do horário de uso. Se uma aba aberta receber o código de atualização obrigatória, exibe **Atualizar página** para carregar a versão vigente e avisa sobre alterações de formulário ainda pendentes antes de recarregar.

## Isolamento no MySQL

- Conforme o [ADR 0002 aceito](https://github.com/EricksonMoura45/pertin-backend/blob/a32684dbc241940e8403c4141d23ee9d0cbd96bb/docs/adr/0002-mysql-sem-rls.md), o isolamento não depende de RLS. O backend recompõe o `Principal` a cada requisição e verifica papel, situação da conta, aprovação e permissões vigentes.
- Toda consulta ou mutação aplica o escopo autorizado da conta e da loja. Um identificador fornecido pelo cliente nunca concede autorização por si só. Operações globais da Equipe Pertin exigem caso de uso autorizado e auditoria; não tornam globais as consultas comuns dos administradores do condomínio ou moradores.
- FKs compostas preservam a coerência de loja e condomínio. A credencial `pertin_app` recebe DML mínimo por tabela, sem DDL; a auditoria permite somente inserção e leitura. Esses privilégios protegem operações por tabela e não filtram linhas por tenant.
- Migrações e CLIs administrativas usam `pertin_migrator` com privilégios próprios. Toda tabela entra na política central de privilégios, e os testes verificam a rejeição de acesso cruzado por loja/conta com a credencial da aplicação no MySQL real.

## Hospedagem de produção

- A hospedagem de produção é o Google Cloud (Cloud Run e Cloud SQL para MySQL, São Paulo), decidida em 2026-12-21. A adoção de MySQL substitui a premissa do PostgreSQL do registro anterior, e a proposta AWS do ADR 0006 do backend não foi adotada. A decisão não comprova implantação. Consulte o [registro de hospedagem](hospedagem.md) antes de preparar os ambientes. Em 27/12, o responsável pelo produto adiou essa contratação: enquanto não houver clientes, o Pertin usa um servidor próprio, preparado pelo desenvolvedor do backend.

## Ambientes e dados de homologação

- Desenvolvimento, homologação e produção têm bancos e credenciais próprios. Homologação usa o ambiente de testes do provedor Pix quando disponível.
- O banco de homologação é resetado periodicamente e reabastecido principalmente com dados fictícios. Uma amostra limitada de produção pode complementar os testes quando a estrutura real dos dados for relevante.
- A amostra é anonimizada antes de entrar em homologação. O processo remove identificadores diretos, trata combinações de atributos que possam identificar pessoas e preserva somente os campos necessários para os testes. Credenciais, tokens, dados bancários e textos livres de produção ficam fora da amostra.
- Use identidades e referências fictícias para preservar os relacionamentos necessários aos testes. O processo de reabastecimento valida a amostra antes de importá-la. A frequência dos resets será definida na operação.

## Backup e recuperação de produção

- O banco de produção tem backups automáticos e recuperação para um ponto no tempo. A equipe testa periodicamente a restauração em ambiente isolado e valida a integridade dos dados restaurados.
- Após restaurar o banco, mantenha a criação de cobranças suspensa até conciliar com o provedor Pix o período afetado. A conciliação recupera confirmações ausentes, aplica cada evento uma única vez e sinaliza divergências para análise antes da retomada.
- Defina com a preparação da hospedagem o tempo máximo para recuperar o serviço e o intervalo de perda de dados tolerável. Use essas metas para definir a retenção e a frequência dos testes de restauração.

## Migrações compatíveis

- Mudanças incompatíveis de esquema MySQL são publicadas em etapas: expansão, migração dos dados e remoção da estrutura antiga. Use migrações SQL revisáveis geradas por drizzle-kit e o migrator Drizzle em uma etapa única do pipeline, com a credencial administrativa. As instâncias da API não executam DDL na inicialização.
- Durante a coexistência de versões do backend, preserve a consistência das gravações e a compatibilidade com os contratos de API suportados. Valide a migração de dados antes de depender exclusivamente da nova estrutura.
- Remova a estrutura anterior em uma migração posterior, somente quando nenhuma versão do backend em execução ou elegível para rollback depender dela.

## Representação de dinheiro

- O contrato V1 de carteira, catálogo e histórico preserva os campos numéricos `*Cents` em centavos inteiros de BRL. A persistência usa colunas `BIGINT`. O helper `platform/kernel/money.ts` continua disponível para aritmética em `bigint` e contratos que usam `MoneyDto` mantêm `{"amountMinor":"1299","currency":"BRL"}`.
- Para um campo numérico, valide o valor em cada fronteira de persistência e serialização antes de converter para `number`. O intervalo seguro é de `-(2^53 - 1)` a `2^53 - 1` centavos, sujeito aos limites de cada operação. No Android, use um tipo inteiro com capacidade compatível, como `Long`, e formate reais apenas para exibição. [ECMAScript, inteiros seguros](https://tc39.es/ecma262/multipage/numbers-and-dates.html#sec-number.issafeinteger) · [AD-8](ARCHITECTURE-SPINE.md#ad-8--valores-e-conciliação-financeira-do-mvp)
- Para Pix e cartão, valide a faixa inclusiva de 500 a 100.000 centavos por recarga. A homologação verifica os limites, a exatidão do saldo acumulado e a compatibilidade com a revisão fixa do OpenAPI.

## Configuração de diagnóstico

O controle de verbosidade é específico de cada ambiente. No desenvolvimento local do backend, pode ser alimentado por `.env`. Nas aplicações distribuídas, use a configuração de build ou execução adequada à plataforma. A configuração de verbosidade preserva os registros obrigatórios de segurança e auditoria.
