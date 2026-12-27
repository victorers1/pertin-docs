# Monitoramento e logs persistentes

## Registro de eventos

- O backend mantém uma tabela de logs operacionais persistentes no MySQL, conforme a [stack adotada](stack-tecnica.md). Os eventos incluem operações de negócio, mudanças de estado, falhas de serviço e integração e sinais de execução dos componentes monitorados. A verbosidade dos logs de diagnóstico é configurável por ambiente.
- As requisições da [API](https://pt.wikipedia.org/wiki/Interface_de_programação_de_aplicações) podem ser enviadas também ao Grafana e ao Loki, com retenção de 30 dias, conforme o [ADR 0011 do backend](https://github.com/EricksonMoura45/pertin-backend/blob/0fc13c9548a126b4770d06f9d2a0a7e254da5a3d/docs/adr/0011-logs-grafana-loki.md). O envio só ocorre quando `LOKI_URL` está configurada.
- Registre data e hora, ambiente, componente, tipo de evento, severidade e resultado. Inclua os identificadores de correlação, loja e recurso quando aplicável. Exclua senhas, tokens, credenciais, dados bancários e conteúdo sensível de requisições.
- As trilhas de auditoria de compras e de administração preservam os campos definidos para cada operação. Eventos de diagnóstico podem referenciar esses registros por identificador de correlação.
- A política de retenção e a capacidade da tabela serão dimensionadas antes da operação em produção.

## Saúde dos serviços e alertas

Os itens desta seção e das seções de monitoramento externo e página de status são requisitos de operação a implementar/configurar. Esta revisão não comprova que os painéis, monitores, alarmes ou a página já estejam publicados.

- O painel do backoffice mostra online, degradado, offline ou sem informação recente para servidores, serviços e integrações relevantes. Exiba o horário da última verificação para que o administrador do condomínio possa reconhecer uma leitura desatualizada.
- O administrador do condomínio vê a saúde dos serviços que afetam sua operação, o último contato dos [PDVs](https://en.wikipedia.org/wiki/Point_of_sale) das suas lojas e as compras que precisam de revisão. A Equipe Pertin tem visão geral dos componentes monitorados.
- A equipe do Pertin recebe alertas por indisponibilidade da [API](https://pt.wikipedia.org/wiki/Interface_de_programação_de_aplicações), falha de backup e atraso na confirmação de cobranças Pix. Defina limiares e canais na configuração operacional.

## Monitoramento externo

- Use Better Stack Uptime para verificar por [HTTPS](https://pt.wikipedia.org/wiki/Hyper_Text_Transfer_Protocol_Secure) a disponibilidade da [API](https://pt.wikipedia.org/wiki/Interface_de_programação_de_aplicações) e do backoffice de produção e avisar a equipe do Pertin por um canal independente da infraestrutura monitorada. O endpoint de saúde responde com um status resumido, sem identificar dependências internas nem expor dados de clientes. [Monitor HTTP](https://betterstack.com/docs/uptime/uptime-monitor/)
- Use heartbeats para verificar a conclusão de backups quando a hospedagem disponibilizar um sinal confiável de sucesso. A tarefa envia o sinal após a confirmação da conclusão, e a ausência no prazo gera um alerta. [Monitor de tarefas agendadas](https://betterstack.com/docs/uptime/cron-and-heartbeat-monitor/)
- A configuração dos monitores, destinatários e limiares faz parte da preparação de produção.

## Página externa de status

- O Better Stack hospeda a página de status em um endereço separado do backoffice. Os administradores do condomínio têm acesso ao endereço para consultar a disponibilidade da [API](https://pt.wikipedia.org/wiki/Interface_de_programação_de_aplicações) e do backoffice de produção durante uma indisponibilidade.
- A página exibe o estado geral dos serviços e avisos operacionais. Dados de clientes, lojas, [PDVs](https://en.wikipedia.org/wiki/Point_of_sale) e diagnóstico interno ficam restritos aos canais autorizados.
