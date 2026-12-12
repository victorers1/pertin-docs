# Reviewer Gate — rubric walker

Data: 2026-12-12. Objeto: [arquitetura central](../ARCHITECTURE-SPINE.md) e os cinco documentos companheiros, após a reconciliação dos inputs. O lint foi informado como aprovado pelo autor; este gate avalia o conteúdo, não repete o lint nem certifica a execução das aplicações.

**Veredito: PASS, sem achados abertos para esta revisão documental em draft.** A substituição da stack anterior está fundamentada; as lacunas de implementação e a hospedagem pendente permanecem explícitas. Este resultado não promove a arquitetura a decisão final de hospedagem, não certifica a integração da V1 e não encerra os demais achados de readiness.

## Good-spine checklist

| Critério | Resultado | Evidência e julgamento |
| --- | --- | --- |
| Divergências reais do nível abaixo estão cobertas | PASS | AD-1/AD-2 corrigem fronteiras e isolamento para o backend existente; AD-3 exige contexto transacional comum; AD-4 separa contrato gerado de sua entrega ainda pendente; AD-6 preserva base Android, flavors/source sets, única MainActivity, recursos locais e independência de publicação. A divergência monetária, os módulos financeiros ainda incompletos e a cobertura web não são ocultados. |
| Regras são verificáveis | PASS | Cada AD declara Binds, o comportamento proibido e uma regra. Dependências e API pública de módulos são verificáveis por imports; isolamento, grants e revogação por testes no MySQL; atomicidade por transação compartilhada e repetição sem efeito externo; contrato por schemas/exportação e comparação prevista; recursos locais por configuração dos builds. As regras não dependem de o leitor adivinhar o mecanismo de RLS removido. |
| Deferred permite retomada segura | PASS | Hospedagem antecede ambientes gerenciados; dinheiro antecede aceite financeiro; transação pública antecede a primeira história que reúna os efeitos; cobertura web antecede aceite de autenticação; entrega do contrato antecede publicação que dela dependa; integrações exigem capacidades/estados/homologação antes do aceite. O [readiness](../../../implementation-readiness.md) continua sendo a referência para decisões funcionais, sem resolução implícita. |
| Tecnologias foram checadas | PASS | Os ADRs aceitos 0001–0003 e o código fixado sustentam monólito Fastify/Zod/Drizzle/mysql2/MySQL. As sete versões do lockfile foram reconferidas neste gate e coincidem com a tabela da spine. Node `24-slim` e MySQL `8.4` são tratados como imagens/linha local, com patch/digest de produção pendentes. Fontes oficiais consultadas pelo autor estão registradas no [.memlog](../.memlog.md); a seleção regional/comercial do banco gerenciado não é presumida. |
| Brownfield é respeitado | PASS | O documento orienta novos módulos para a base existente e não propõe reescrever a aplicação. Consultas de orders, stubs payments/pos e FakePaymentGateway são distinguidos do fluxo de produção na [stack](../stack-tecnica.md). A aritmética e o DTO planejados não são revogados pelos campos numéricos encontrados. Nenhum artefato do designer é tratado como alvo de escrita. |
| Requisitos e decisões confirmadas são preservados | PASS | Mantêm-se autorização por operação, atomicidade, contratos suportados, janela após disponibilidade do app, recuperação financeira, publicação independente e documentação centralizada. AD-4 exige anúncio de suporte pelo backend de produção antes de ativar funções novas e preserva sua desativação na ausência do anúncio. Os companheiros conservam regras de acesso e carrinho que não precisam ser duplicadas na síntese. |
| Dimensões operacionais são explícitas | PASS | AD-5 e [hospedagem](../hospedagem.md) cobrem ambientes, credenciais, migrações, segredos, IaC, deploy, dimensionamento, RTO/RPO, backups, restauração, imagens e sondas. [Monitoramento](../monitoramento.md) distingue obrigações de operação de painéis/monitores/status já configurados. Provedor, mecanismo gerenciado e infraestrutura implantada não são inferidos do Dockerfile. |
| Situação e altitude permanecem corretas | PASS | A spine governa invariantes entre implementações e remete detalhes aos companheiros/código. O estado draft é coerente com a pergunta de hospedagem ainda aberta. ADOPTED nas regras técnicas não é interpretado como aceite de cloud, entrega do CI ou homologação dos fluxos futuros. |

## Ajuste confirmado durante o gate

### RBR-01 — Condição de ativação por capacidade incorporada

**Situação:** resolvido na versão atual. **Local:** AD-4 da [arquitetura central](../ARCHITECTURE-SPINE.md).

O [PRD](../../../prds/prd-Pertin-2026-10-28/prd.md), RNF-04, e os [épicos](../../../epics.md) exigem anúncio de suporte pelo backend de produção antes de ativar funções novas. A primeira leitura da síntese mencionava publicação independente sem reproduzir a condição. O autor a incorporou explicitamente a AD-4 durante o gate, e a regra foi relida.

A ausência do anúncio mantém a função desativada. A [stack](../stack-tecnica.md) registra que o mecanismo do anúncio ainda requer implementação e validação. Não foi inventado formato de endpoint nem alegada entrega do mecanismo. O ponto deixa de ser uma observação aberta.

## Pendências que não são falhas deste gate

- A hospedagem precisa de resposta do usuário; o texto atual registra o histórico Google Cloud, a proposta AWS e a ausência de nova aprovação. Não há base para escolher uma delas neste gate.
- Publicação/comparação de contratos, geração/pinagem de clientes, coexistência de versões e bloqueio de versão encerrada são requisitos de evolução. O CI observado, o registro de `/v1` e a definição do erro 426 não são apresentados como comprovação de todos esses mecanismos.
- A divergência `MoneyDto`/`*Cents`, a composição transacional financeira e a integração real com porta/terminal/provedor exigem implementação e evidências posteriores. A regra arquitetural pode ser adotada sem certificar esses fluxos agora.
- Catálogo, CPF no totem, ciclo de sessão/pedido, limites financeiros e tutorial continuam no readiness. Este gate não reabre nem decide essas regras de produto.

## Limites da verificação

Foram lidos spine, companheiros, registro de decisões, PRD/épicos, reconciliações independentes e os trechos técnicos necessários. Os valores Fastify 5.12.8, Zod 4.6.7, provider 7.0.0, Drizzle 0.45.4, mysql2 3.26.1, drizzle-kit 0.31.11 e TypeScript 7.0.2 foram extraídos do lockfile do backend em `a32684dbc241940e8403c4141d23ee9d0cbd96bb`. Não foram executados builds, testes, banco, monitores, provisionamento ou deploy. Nenhuma auditoria genérica de segurança foi acrescentada ao escopo. Somente este parecer foi escrito neste gate.
