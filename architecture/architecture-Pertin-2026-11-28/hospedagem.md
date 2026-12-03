# Hospedagem gerenciada

Pesquisa consultada em 28 de novembro de 2026. Escolha atual para produção: Cloud Run e Cloud SQL para PostgreSQL em São Paulo (`southamerica-east1`). A escolha pode ser revista durante o dimensionamento.

| Opção | Avaliação para o Pertin |
| --- | --- |
| Google Cloud Run e Cloud SQL para PostgreSQL | Escolha atual. API e banco na região de São Paulo, conexão privada e recuperação para um ponto no tempo. [Regiões do Cloud Run](https://docs.cloud.google.com/run/docs/locations) · [Regiões do Cloud SQL](https://docs.cloud.google.com/sql/docs/postgres/locations) · [Recuperação do Cloud SQL](https://docs.cloud.google.com/sql/docs/postgres/backup-recovery/pitr) |
| AWS ECS com Fargate e RDS para PostgreSQL | Alternativa se a equipe já operar na AWS. A opção está disponível em São Paulo, com backups automatizados e recuperação para um ponto no tempo no RDS. [AWS Fargate em São Paulo](https://aws.amazon.com/about-aws/whats-new/2019/11/aws-fargate-now-available-in-south-america-sao-paulo-region/) · [Backups do RDS](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_ManagingAutomatedBackups.html) |
| Render e Render Postgres | Alternativa com deploy gerenciado e recuperação para um ponto no tempo em banco pago. A lista de regiões consultada inclui Virgínia e nenhuma região no Brasil. [Regiões do Render](https://render.com/docs/regions) · [Backups do Render](https://render.com/docs/postgresql-backups) |

## Implantação proposta no Google Cloud

- Execute a API Express em contêiner no Cloud Run e mantenha o banco de produção no Cloud SQL, na mesma região. Use conexão privada e dimensione o pool de conexões junto com o limite de instâncias da API. [Conexão do Cloud Run com Cloud SQL](https://docs.cloud.google.com/sql/docs/postgres/connect-run)
- Mantenha produção, homologação e desenvolvimento isolados conforme as regras de ambientes da stack técnica. Execute migrações em uma etapa do pipeline com credencial própria.
- Mantenha o Better Stack como monitor externo. Confirme a retenção dos backups, a configuração de alta disponibilidade e as metas de recuperação durante o dimensionamento. Estime o custo por ambiente com base no tamanho do banco, no tráfego e na disponibilidade necessária. [Preços do Cloud SQL](https://cloud.google.com/sql/pricing)
- Defina a hospedagem do backoffice após escolher o framework web e o modo de renderização.

## Infraestrutura como código

- O repositório do backend versiona a infraestrutura como código, com configurações e estado separados para desenvolvimento, homologação e produção.
- Os segredos ficam no gerenciador do provedor. O código versionado guarda as referências usadas pelos serviços.
- O CI gera um plano com as mudanças propostas. A aplicação em produção é uma etapa explícita do pipeline e usa o plano revisado para o ambiente de produção.
- A ferramenta de infraestrutura como código será definida na preparação do repositório do backend.
