# Hospedagem e preparação de produção

**Situação em 2026-12-27.** Enquanto não houver clientes, o Pertin usa um **servidor próprio**, preparado pelo desenvolvedor do backend, que também cuida do domínio. As características do servidor ainda não foram informadas. O **Google Cloud** é a escolha para quando houver clientes. Nenhum recurso foi provisionado nele, e o backend ainda não tem pipeline de deploy.

## Decisão

| Registro | Situação |
| --- | --- |
| **Google Cloud: Cloud Run e Cloud SQL para MySQL, São Paulo** | **Adiada em 2026-12-27**, enquanto não houver clientes. Decisão confirmada pelo responsável pelo produto em 2026-12-21. O histórico está no [log de decisões](.memlog.md). |
| [AWS](https://pt.wikipedia.org/wiki/Amazon_Web_Services) ECS Fargate e Aurora/RDS MySQL, São Paulo | **Não adotada.** Era a proposta do [ADR 0006 do backend](https://github.com/EricksonMoura45/pertin-backend/blob/a32684dbc241940e8403c4141d23ee9d0cbd96bb/docs/adr/0006-aws.md), sem infraestrutura implementada. O backend o marcou como superado pelo [ADR 0008](https://github.com/EricksonMoura45/pertin-backend/blob/0fc13c9548a126b4770d06f9d2a0a7e254da5a3d/docs/adr/0008-google-cloud.md). |
| Recursos verificados no repositório | Dockerfile Node 24, ambiente local MySQL 8.4 e suporte à configuração de CA do banco. Esses recursos não equivalem a provisionamento, pipeline de deploy ou conta de nuvem. |

## Requisitos para qualquer hospedagem

- Produção, homologação e desenvolvimento têm bancos e credenciais próprios. O mecanismo gerenciado escolhido precisa atender aos contratos MySQL efetivamente usados e aos requisitos de isolamento, transação e migração da arquitetura.
- Execute migrações [SQL](https://pt.wikipedia.org/wiki/SQL) e aplicação da política de privilégios em uma etapa única, com credencial administrativa. A [API](https://pt.wikipedia.org/wiki/Interface_de_programação_de_aplicações) usa somente sua credencial de execução.
- Segredos ficam no gerenciador do provedor. A infraestrutura como código registra referências e configurações por ambiente, com estado separado. Ferramenta e pipeline devem ser definidos na preparação da infraestrutura.
- O [CI](https://pt.wikipedia.org/wiki/Integração_contínua) produz um plano de mudanças por ambiente; a etapa de aplicação usa o plano revisado. Este é um requisito de implantação, sem comprovação de pipeline implementado nesta revisão.
- Backups, recuperação para um ponto no tempo e restauração testada seguem a [política de backup](stack-tecnica.md#backup-e-recuperação-de-produção). Retenção, [RTO](https://en.wikipedia.org/wiki/IT_disaster_recovery), RPO e disponibilidade precisam ser definidos antes da operação.
- O [monitoramento externo e a página de status](monitoramento.md) permanecem requisitos operacionais. Endereços, canais, limiares e configuração dependem da preparação de produção.
- O backoffice é uma [SPA](https://pt.wikipedia.org/wiki/Aplicativo_de_página_única) em React Router, publicada como arquivos estáticos (decisão de 2026-12-27). A hospedagem precisa responder `index.html` para as rotas da SPA e encaminhar `/app/api` ao backend na mesma origem. No servidor próprio, um proxy reverso pode cumprir os dois papéis.
- O provedor de e-mail da porta `Mailer` precisa ser escolhido. O [ADR](https://en.wikipedia.org/wiki/Architectural_decision) 0006 previa o Amazon SES, que não faz parte do Google Cloud.
- As sondas usam os endpoints de saúde e prontidão. O `HEALTHCHECK` do Dockerfile aponta para `/app/api/health`; mudar o `API_PREFIX` exige ajustar a configuração do deploy.
- As imagens precisam de versões reproduzíveis. As tags atuais, `node:24-slim` e `mysql:8.4`, não fixam patch nem digest.

## Antes de provisionar o Google Cloud

Vale para quando o Google Cloud for retomado:

- Validar o serviço, a região (São Paulo) e a versão exata do Cloud SQL, que precisa atender ao MySQL 8.4 usado pela aplicação.
- Dimensionar pool de conexões e limite de instâncias juntos, com carga representativa. Fechar capacidade, custo por ambiente, disponibilidade e testes de recuperação.
- Desenhar a topologia: [API](https://pt.wikipedia.org/wiki/Interface_de_programação_de_aplicações) no Cloud Run, migração como etapa única do pipeline (por exemplo, um job), jobs agendados com bloqueio contra execução dupla, segredos no gerenciador do provedor, borda e e-mail.
- Trocar a configuração de [TLS](https://pt.wikipedia.org/wiki/Transport_Layer_Security) do banco (`DATABASE_SSL_CA_PATH`), hoje descrita para o certificado do [RDS](https://en.wikipedia.org/wiki/Amazon_Relational_Database_Service), pela do Cloud SQL, e manter as sondas compatíveis com o Cloud Run.

## Fontes verificadas

- [ADR 0006 e seu estado de proposta](https://github.com/EricksonMoura45/pertin-backend/blob/a32684dbc241940e8403c4141d23ee9d0cbd96bb/docs/adr/0006-aws.md), não adotado.
- [Dockerfile do backend](https://github.com/EricksonMoura45/pertin-backend/blob/a32684dbc241940e8403c4141d23ee9d0cbd96bb/Dockerfile) e [ambiente local](https://github.com/EricksonMoura45/pertin-backend/blob/a32684dbc241940e8403c4141d23ee9d0cbd96bb/docker-compose.yml).
