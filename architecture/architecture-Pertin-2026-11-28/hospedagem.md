# Hospedagem e preparação de produção

Revisão de 2026-12-12. A [stack adotada](stack-tecnica.md) é Fastify/Drizzle/MySQL. Os registros de hospedagem têm estados distintos; a revisão da aplicação não comprova uma infraestrutura de produção implantada.

## Decisão em reconciliação

| Registro | Situação |
| --- | --- |
| Google Cloud Run e Cloud SQL para PostgreSQL, São Paulo | Escolha aprovada no planejamento de 2026-11-28. A premissa de PostgreSQL foi substituída pelos ADRs aceitos de MySQL; o destino de nuvem precisa ser reconciliado com essa base e com a proposta posterior. O registro histórico permanece no [log de decisões](.memlog.md). |
| AWS ECS Fargate e Aurora/RDS MySQL, São Paulo | Proposta no [ADR 0006 do backend](https://github.com/EricksonMoura45/pertin-backend/blob/a32684dbc241940e8403c4141d23ee9d0cbd96bb/docs/adr/0006-aws.md), explicitamente sem infraestrutura implementada. Não foi promovida a decisão de produção nesta revisão. |
| Recursos verificados no repositório | Dockerfile Node 24, ambiente local MySQL 8.4 e suporte à configuração de CA do RDS. Esses recursos não equivalem a provisionamento, pipeline de deploy ou escolha de fornecedor. |

Foi solicitada a definição do estado da hospedagem: manter AWS como proposta com produção pendente, confirmar AWS ou manter Google Cloud. Até a resposta, nenhuma dessas opções recebe uma nova aprovação nesta revisão; o conflito de decisão fica explícito. A preparação de ambientes gerenciados depende de encerrá-lo.

## Requisitos que permanecem

- Produção, homologação e desenvolvimento têm bancos e credenciais próprios. O mecanismo gerenciado escolhido precisa atender aos contratos MySQL efetivamente usados e aos requisitos de isolamento, transação e migração da arquitetura.
- Execute migrações SQL e aplicação da política de privilégios em uma etapa única, com credencial administrativa. A API usa somente sua credencial de execução.
- Segredos ficam no gerenciador do provedor. A infraestrutura como código registra referências e configurações por ambiente, com estado separado. Ferramenta e pipeline devem ser definidos na preparação da infraestrutura.
- O CI produz um plano de mudanças por ambiente; a etapa de aplicação usa o plano revisado. Este é um requisito de implantação, sem comprovação de pipeline implementado nesta revisão.
- Backups automáticos, recuperação para um ponto no tempo e restauração testada são requisitos de produção. Retenção, RTO, RPO e configuração de disponibilidade precisam ser definidos antes da operação. Após restauração, concilie o Pix do período afetado antes de criar novas cobranças.
- O [monitoramento externo e a página de status](monitoramento.md) permanecem requisitos operacionais. Endereços, canais, limiares e configuração dependem da preparação de produção.
- A hospedagem do backoffice depende do framework web e do modo de renderização ainda não selecionados.

## Detalhamento necessário antes do provisionamento

- Encerrar a decisão de provedor e validar o serviço, a região e a versão exata do mecanismo escolhido. Aurora MySQL e RDS MySQL têm ciclos de versão próprios; não trate um nome de versão de um como comprovação do outro.
- Dimensionar pool de conexões e limite de instâncias juntos, com base no banco e na carga representativa. Fechar capacidade, custo por ambiente, disponibilidade e testes de recuperação.
- Definir imagens e revisões reproduzíveis no pipeline. O Dockerfile atual usa `node:24-slim` e o ambiente local usa `mysql:8.4`; essas tags não definem o patch ou o digest de produção.
- Configurar as sondas conforme a implantação real. O backend permite alterar `API_PREFIX`, mas o HEALTHCHECK do Dockerfile inspecionado aponta para `/app/api/health`; uma mudança do prefixo exige compatibilizar a configuração do deploy e as sondas.
- Na alternativa AWS, validar o desenho proposto de ALB, ECS, mecanismo MySQL, segredos, jobs e e-mail. O ADR registra Terraform/CDK, adaptador SES, pipeline e backup/restauração como pendentes.

## Fontes verificadas

- [ADR 0006 e seu estado de proposta](https://github.com/EricksonMoura45/pertin-backend/blob/a32684dbc241940e8403c4141d23ee9d0cbd96bb/docs/adr/0006-aws.md).
- [Dockerfile do backend](https://github.com/EricksonMoura45/pertin-backend/blob/a32684dbc241940e8403c4141d23ee9d0cbd96bb/Dockerfile) e [ambiente local](https://github.com/EricksonMoura45/pertin-backend/blob/a32684dbc241940e8403c4141d23ee9d0cbd96bb/docker-compose.yml).
- [Versões do MySQL no Amazon RDS](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/MySQL.Concepts.VersionMgmt.html). A consulta confirma o serviço e sua política própria de versões; disponibilidade regional e seleção comercial permanecem para a preparação do ambiente escolhido.
