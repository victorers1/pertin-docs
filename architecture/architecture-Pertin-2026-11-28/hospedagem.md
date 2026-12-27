# Hospedagem e preparação de produção

Revisão de 2026-12-21. A [stack adotada](stack-tecnica.md) é Fastify/Drizzle/MySQL. A hospedagem de produção está **decidida: Google Cloud**. Esta decisão não comprova infraestrutura implantada: nenhum recurso foi provisionado e o backend ainda não tem pipeline de deploy.

**Atualização de 2026-12-27.** Enquanto não houver clientes, o Pertin usa um **servidor próprio**, preparado pelo desenvolvedor do backend, em vez de hospedagem de terceiros. O Google Cloud fica adiado e continua como referência para quando houver clientes. O domínio também está com o desenvolvedor do backend. As características do servidor ainda não foram informadas; os requisitos abaixo que não dependem do provedor continuam valendo.

## Decisão

| Registro | Situação |
| --- | --- |
| **Google Cloud: Cloud Run e Cloud SQL para MySQL, São Paulo** | **Adiada em 2026-12-27**, enquanto não houver clientes. Decisão confirmada pelo responsável pelo produto em 2026-12-21. Retoma a escolha aprovada no planejamento de 2026-11-28, trocando o banco: a premissa de PostgreSQL foi substituída pelos ADRs aceitos de MySQL, e o Cloud SQL passa a ser o do MySQL. O registro histórico está no [log de decisões](.memlog.md). |
| AWS ECS Fargate e Aurora/RDS MySQL, São Paulo | **Não adotada.** Era a proposta do [ADR 0006 do backend](https://github.com/EricksonMoura45/pertin-backend/blob/a32684dbc241940e8403c4141d23ee9d0cbd96bb/docs/adr/0006-aws.md), sem infraestrutura implementada. O backend o marcou como superado pelo [ADR 0008](https://github.com/EricksonMoura45/pertin-backend/blob/0fc13c9548a126b4770d06f9d2a0a7e254da5a3d/docs/adr/0008-google-cloud.md). |
| Recursos verificados no repositório | Dockerfile Node 24, ambiente local MySQL 8.4 e suporte à configuração de CA do banco. Esses recursos não equivalem a provisionamento, pipeline de deploy ou conta de nuvem. |

## Necessidades de integração com o backend

O backend é mantido por outro desenvolvedor e não é alterado por esta documentação. O responsável precisa alinhar:

- Definir o adaptador de e-mail da porta `Mailer`. O ADR previa o Amazon SES, que não faz parte do Google Cloud; o provedor de e-mail precisa ser escolhido.
- Conferir a configuração de TLS do banco (`DATABASE_SSL_CA_PATH`), hoje descrita para o bundle de CA do RDS, para o certificado do Cloud SQL.
- Manter o `HEALTHCHECK` e os endpoints de saúde e prontidão compatíveis com as sondas do Cloud Run.

## Requisitos que permanecem

- Produção, homologação e desenvolvimento têm bancos e credenciais próprios. O mecanismo gerenciado escolhido precisa atender aos contratos MySQL efetivamente usados e aos requisitos de isolamento, transação e migração da arquitetura.
- Execute migrações SQL e aplicação da política de privilégios em uma etapa única, com credencial administrativa. A API usa somente sua credencial de execução.
- Segredos ficam no gerenciador do provedor. A infraestrutura como código registra referências e configurações por ambiente, com estado separado. Ferramenta e pipeline devem ser definidos na preparação da infraestrutura.
- O CI produz um plano de mudanças por ambiente; a etapa de aplicação usa o plano revisado. Este é um requisito de implantação, sem comprovação de pipeline implementado nesta revisão.
- Backups automáticos, recuperação para um ponto no tempo e restauração testada são requisitos de produção. Retenção, RTO, RPO e configuração de disponibilidade precisam ser definidos antes da operação. Após restauração, concilie o Pix do período afetado antes de criar novas cobranças.
- O [monitoramento externo e a página de status](monitoramento.md) permanecem requisitos operacionais. Endereços, canais, limiares e configuração dependem da preparação de produção.
- O backoffice é uma SPA em React Router, publicada como arquivos estáticos (decisão de 2026-12-27). A hospedagem precisa responder `index.html` para as rotas da SPA e encaminhar `/app/api` ao backend na mesma origem. No servidor próprio, um proxy reverso pode cumprir os dois papéis.

## Detalhamento necessário antes do provisionamento

- Validar no Google Cloud o serviço, a região (São Paulo) e a versão exata do Cloud SQL para MySQL, que precisa atender ao MySQL 8.4 usado pela aplicação. Não trate o nome de uma versão como comprovação de disponibilidade.
- Dimensionar pool de conexões e limite de instâncias juntos, com base no banco e na carga representativa. Fechar capacidade, custo por ambiente, disponibilidade e testes de recuperação.
- Definir imagens e revisões reproduzíveis no pipeline. O Dockerfile atual usa `node:24-slim` e o ambiente local usa `mysql:8.4`; essas tags não definem o patch ou o digest de produção.
- Configurar as sondas conforme a implantação real. O backend permite alterar `API_PREFIX`, mas o HEALTHCHECK do Dockerfile inspecionado aponta para `/app/api/health`; uma mudança do prefixo exige compatibilizar a configuração do deploy e as sondas.
- Desenhar e validar a topologia no Google Cloud: execução da API no Cloud Run, migração como etapa única do pipeline (por exemplo, um job do Cloud Run), jobs agendados com bloqueio contra execução dupla, segredos no gerenciador do provedor, borda e e-mail. Infraestrutura como código, pipeline de deploy e backup e restauração seguem pendentes.

## Fontes verificadas

- [ADR 0006 e seu estado de proposta](https://github.com/EricksonMoura45/pertin-backend/blob/a32684dbc241940e8403c4141d23ee9d0cbd96bb/docs/adr/0006-aws.md), não adotado.
- [Dockerfile do backend](https://github.com/EricksonMoura45/pertin-backend/blob/a32684dbc241940e8403c4141d23ee9d0cbd96bb/Dockerfile) e [ambiente local](https://github.com/EricksonMoura45/pertin-backend/blob/a32684dbc241940e8403c4141d23ee9d0cbd96bb/docker-compose.yml).
