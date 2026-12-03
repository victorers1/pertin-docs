# Stack técnica do Pertin

As escolhas abaixo orientam o MVP. Os requisitos de qualidade e os critérios de validação estão nos [requisitos não funcionais do PRD](../../prds/prd-Pertin-2026-10-28/prd.md#7-requisitos-não-funcionais).

| Área | Direção técnica | Decisões em aberto |
| --- | --- | --- |
| Android | Kotlin e Jetpack Compose, com Clean Architecture, MVVM e portas e adaptadores. Uma base para os flavors de morador e PDV, com publicação independente. Android nativo é a plataforma móvel do MVP. | Estratégia de estado e injeção de dependências. |
| Web e backoffice | React, TypeScript e Redux Toolkit. | Framework web e estratégia de renderização. |
| Backend | Monólito modular em TypeScript, Express para HTTP, Axios nas integrações HTTP de saída e Prisma para acesso a dados e migrações. | Organização de módulos e adaptadores no repositório do backend. |
| API | REST compartilhada pelos apps e pelo backoffice. O prefixo `/app/api` da referência é uma proposta. Com ele, uma rota versionada ficaria `/app/api/v1/pedidos`. | Confirmar o prefixo público. |
| Persistência | PostgreSQL com transações ACID, políticas RLS para isolamento e migrações com Prisma Migrate. | Versão do banco, capacidade e regras detalhadas das políticas RLS. |
| Autenticação | JWT para web e Android. O backend valida a identidade e autoriza a operação sobre cada recurso. A identificação do cliente nos cabeçalhos serve para diagnóstico. | Provedor, biblioteca, renovação, revogação e armazenamento de credenciais por plataforma. |
| Pagamentos | Contrato interno de pagamento e adaptadores para provedores. O PDV pode usar um adaptador simulado durante o desenvolvimento. | Provedor Pix e confirmação das capacidades reais de conciliação. |

## Organização interna do backend

- O backend é um monólito modular em Express, publicado como uma unidade. Identidade e acesso, catálogo, compras, pagamentos e atendimento têm regras e interfaces internas próprias.
- Cada módulo controla as gravações dos dados sob sua responsabilidade. Um fluxo entre módulos chama suas interfaces internas. O módulo de pagamentos valida e registra a confirmação Pix. O módulo de compras atualiza o estado do pedido.
- Quando as alterações precisarem ocorrer juntas, o fluxo coordena as operações dos módulos em uma transação PostgreSQL compartilhada. Chamadas a provedores externos passam por adaptadores.

## Contrato oficial da API

- O repositório do backend mantém uma especificação OpenAPI por versão maior da API. Ela define rotas, cabeçalhos, formatos de dados, respostas e erros compartilhados com Android e backoffice.
- O CI do backend publica cada revisão do contrato como artefato identificável. Android e backoffice podem fixar uma revisão no próprio pipeline, conforme a versão maior usada.
- O CI do backend compara a proposta de alteração com o último contrato publicado de cada versão maior suportada e verifica se a implementação entrega as respostas documentadas nos fluxos cobertos.

## Clientes HTTP gerados

- Android e backoffice geram tipos e chamadas HTTP em Kotlin e TypeScript, respectivamente, a partir de uma revisão fixa do OpenAPI publicado pelo backend.
- No Android, o código gerado fica no adaptador de rede. No backoffice, fica na camada de acesso à API. Essas camadas convertem dados do contrato para os modelos usados pelos casos de uso e pela interface.
- Cada repositório versiona a referência ao artefato OpenAPI e a configuração da geração. As versões das ferramentas ficam para a preparação dos respectivos repositórios.

## Publicação e encerramento de versões da API

- Primeiro, publique o backend que atende simultaneamente o contrato vigente e o novo. Depois, publique o app compatível com o novo contrato. Durante a convivência, cada cliente declara o contrato que utiliza.
- A versão anterior permanece disponível após o deploy do backend. A janela de um mês para atualização começa quando o app compatível com a nova versão está disponível na loja.
- Ao fim da janela, desative as operações da versão anterior. O roteamento continua reconhecendo a versão encerrada e retorna o código estável de atualização obrigatória. O app do morador reconhece esse código desde a V1 e oferece uma ação para abrir a loja. Falhas de rede e erros genéricos seguem o fluxo habitual de erro.
- Após a desativação, remova a implementação específica do contrato encerrado quando ela deixar de ser necessária para rollback. Mantenha o tratamento genérico para rotas encerradas enquanto os clientes antigos precisarem receber o aviso de atualização.

- O PDV é um equipamento gerenciado. O fluxo operacional prevê atualizar os tablets para o app compatível com a nova API após o deploy do backend e antes do encerramento do contrato anterior. A tela de atualização obrigatória descrita acima é requisito do app do morador.
- As atualizações do backoffice ocorrem de madrugada, fora do horário de uso. Se uma aba aberta receber o código de atualização obrigatória, exibe **Atualizar página** para carregar a versão vigente e avisa sobre alterações de formulário ainda pendentes antes de recarregar.

## Isolamento no PostgreSQL

- A API usa uma credencial sujeita às políticas de RLS, sem propriedade das tabelas nem privilégio de contornar as políticas. Migrações e recuperação administrativa usam credenciais próprias, com privilégios adequados a cada procedimento.
- O backend verifica a identidade, a loja e a permissão vigente da ação. As políticas no banco reforçam o isolamento por loja, condomínio e vínculo com a conta onde se aplicam. O acesso global de administradores é autorizado pelas regras da aplicação e auditado.
- Os testes de isolamento usam os privilégios da aplicação e verificam o acesso autorizado, a rejeição de acesso entre lojas e contas e o acesso global previsto para administradores.

## Hospedagem de produção

- A escolha atual é Cloud Run para a API e Cloud SQL para PostgreSQL na região de São Paulo. Consulte a [decisão de hospedagem](hospedagem.md) para o escopo e os pontos de dimensionamento.

## Ambientes e dados de homologação

- Desenvolvimento, homologação e produção têm bancos e credenciais próprios. Homologação usa o ambiente de testes do provedor Pix quando disponível.
- O banco de homologação é resetado periodicamente e reabastecido principalmente com dados fictícios. Uma amostra limitada de produção pode complementar os testes quando a estrutura real dos dados for relevante.
- A amostra é anonimizada antes de entrar em homologação. O processo remove identificadores diretos, trata combinações de atributos que possam identificar pessoas e preserva somente os campos necessários para os testes. Credenciais, tokens, dados bancários e textos livres de produção ficam fora da amostra.
- Use identidades e referências fictícias para preservar os relacionamentos necessários aos testes. O processo de reabastecimento valida a amostra antes de importá-la. A frequência dos resets será definida na operação.

## Backup e recuperação de produção

- O banco de produção tem backups automáticos e recuperação para um ponto no tempo. A equipe testa periodicamente a restauração em ambiente isolado e valida a integridade dos dados restaurados.
- Após restaurar o banco, mantenha a criação de cobranças suspensa até conciliar com o provedor Pix o período afetado. A conciliação recupera confirmações ausentes, aplica cada evento uma única vez e sinaliza divergências para análise antes da retomada.
- Defina com a escolha da hospedagem o tempo máximo para recuperar o serviço e o intervalo de perda de dados tolerável. Use essas metas para definir a retenção e a frequência dos testes de restauração.

## Migrações compatíveis

- Mudanças incompatíveis de esquema são publicadas em etapas com Prisma Migrate. Primeiro, adicione a nova estrutura mantendo a anterior. Depois, migre os dados e publique o backend compatível com a transição.
- Durante a coexistência de versões do backend, preserve a consistência das gravações e a compatibilidade com os contratos de API suportados. Valide a migração de dados antes de depender exclusivamente da nova estrutura.
- Remova a estrutura anterior em uma migração posterior, somente quando nenhuma versão do backend em execução ou elegível para rollback depender dela.

## Representação de dinheiro

- O PostgreSQL armazena valores em unidades monetárias inteiras, em centavos para BRL. O backend usa `bigint` no TypeScript para cálculos monetários.
- A API REST transporta o valor em JSON no formato `{"amountMinor":"1299","currency":"BRL"}` para R$ 12,99. `amountMinor` é uma string decimal de unidades monetárias inteiras, e `currency` identifica a moeda.
- Os clientes preservam a precisão ao interpretar, calcular e formatar os valores. Os limites aceitos e o tipo correspondente no Android ficam para o detalhamento do contrato.

## Configuração de diagnóstico

O controle de verbosidade é específico de cada ambiente. No desenvolvimento local do backend, pode ser alimentado por `.env`. Nas aplicações distribuídas, use a configuração de build ou execução adequada à plataforma. A configuração de verbosidade preserva os registros obrigatórios de segurança e auditoria.
