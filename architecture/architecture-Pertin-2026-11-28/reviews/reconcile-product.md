# Reconciliação com o planejamento de produto

Data: 2026-12-12. Escopo: RDY-01, revisão documental da arquitetura e da stack. Resultado: **alinhamento técnico coerente, com ressalvas de redação e decisões ainda pendentes**. Esta revisão não concede prontidão à V1 nem confirma implantação ou homologação.

## Fontes e método

Foram comparados a [arquitetura central](../ARCHITECTURE-SPINE.md), a [stack técnica](../stack-tecnica.md), o [registro de decisões](../.memlog.md), o [PRD final](../../../prds/prd-Pertin-2026-10-28/prd.md) e os [épicos](../../../epics.md). Os documentos companheiros foram consultados para verificar se a síntese perdeu decisões. O diff de PRD/épicos foi comparado com o HEAD do repositório; esse HEAD inclui material anterior à centralização e não representa exclusivamente esta execução.

Os **37 identificadores FR** e as **34 histórias E** existentes no HEAD estão preservados. O diff do PRD altera o mecanismo técnico de isolamento em RNF-03, preservando as demais regras funcionais e os demais RNFs. Nenhuma regra funcional do Claude foi incorporada à arquitetura por esta reconciliação.

## Decisões preservadas

| Decisão do produto/planejamento | Evidência de preservação |
| --- | --- |
| Autorização vigente por operação, escopo por loja/conta e auditoria | AD-2 da [arquitetura central](../ARCHITECTURE-SPINE.md); [PRD](../../../prds/prd-Pertin-2026-10-28/prd.md), RNF-03; [stack](../stack-tecnica.md), Isolamento no MySQL. A troca do mecanismo não remove o requisito de isolamento. |
| Atomicidade financeira e aplicação única de eventos | AD-3; [PRD](../../../prds/prd-Pertin-2026-10-28/prd.md), RNF-03. A transação passa para MySQL e continua obrigatória quando as gravações devem ocorrer juntas. A conformidade dos fluxos futuros não é afirmada. |
| Publicações independentes, contratos paralelos e mês de transição contado da disponibilidade do app | AD-4/AD-6 e [stack](../stack-tecnica.md), Publicação e encerramento; [PRD](../../../prds/prd-Pertin-2026-10-28/prd.md), RNF-04. O registro antigo que contava do deploy foi corretamente superado pelo registro posterior. |
| Separação dos ambientes, anonimização prévia, PITR e conciliação antes de novas cobranças após restauração | AD-5 e [stack](../stack-tecnica.md), Ambientes e Backup; [registro de decisões](../.memlog.md), decisões de ambientes e recuperação. |
| Carrinho offline, revisão persistida, recuperação do Pix, ativação/revogação do tablet e separação de pagamento/atribuição | Preservados nos [épicos](../../../epics.md), Requisitos de arquitetura/E4, e no [contrato do PDV](../carrinho-pdv.md). Não precisam ser duplicados integralmente na arquitetura central. |
| Provisionamento, troca obrigatória de senha, revogação, administrador mínimo e recuperação auditada | Preservados nos [épicos](../../../epics.md), E1, e no [contrato do backoffice](../acesso-backoffice.md). AD-2 não os substitui. |
| Monitoramento Better Stack, status externo e infraestrutura como código | Preservados em [monitoramento](../monitoramento.md) e [hospedagem](../hospedagem.md). A síntese continua apontando para esses companheiros. |
| Documentação oficial central e artefatos do designer somente leitura | AD-6 e [instruções do repositório](../../../AGENTS.md). |

## Ressalvas para a edição final

### RP-01 — Distinguir política de ativação já aprovada do mecanismo ainda a definir

**Severidade: baixa.** A linha API da [stack](../stack-tecnica.md) inclui como aberta a “política de ativação das capacidades”. Porém o [registro de decisões](../.memlog.md), decisão sobre versões e capacidades, e o [PRD](../../../prds/prd-Pertin-2026-10-28/prd.md), RNF-04, já determinam ativar funcionalidades quando o backend em produção anuncia suporte. O requisito também permanece nos [épicos](../../../epics.md), RNF-04.

**Ajuste recomendado:** registrar como aberto apenas o contrato/mecanismo do anúncio de capacidades, preservando a condição de ativação confirmada. Não reabrir a política de produto durante a correção de stack.

### RP-02 — Deixar explícita a vigência do contrato monetário planejado

**Severidade: média; pendência técnica reconhecida, sem alteração indevida constatada.** O [registro de decisões](../.memlog.md) estabeleceu cálculos em `bigint` e DTO `amountMinor` string/`currency`. A seção Representação de dinheiro da [stack](../stack-tecnica.md) preserva o formato, mas o chama de “previsto anteriormente”; AD-4 e Deferred exigem reconciliação com os campos numéricos `*Cents` observados no backend.

**Ajuste recomendado:** declarar que a divergência observada não revoga o contrato planejado. Até a decisão explícita de compatibilidade, permanecem obrigatórias aritmética inteira, limites e serialização sem perda de precisão. Uma eventual mudança de DTO deve indicar contratos/clientes afetados e migração. A revisão já evita afirmar que o helper isolado comprova conformidade dos módulos financeiros.

### RP-03 — Não transformar a proposta cloud em decisão aceita

**Severidade: média enquanto a pergunta estiver pendente.** A [arquitetura central](../ARCHITECTURE-SPINE.md), a [stack](../stack-tecnica.md), os [épicos](../../../epics.md) e o novo registro no [.memlog](../.memlog.md) corretamente distinguem Google Cloud aprovado historicamente de AWS proposto pelo ADR 0006. O [documento de hospedagem](../hospedagem.md) tem aviso de reconciliação, mas seu corpo ainda diz “Escolha atual” e orienta executar API Express/Cloud SQL PostgreSQL.

**Ajuste recomendado:** enquanto não houver resposta, separar visualmente o conteúdo como histórico superado para framework/banco e manter o destino cloud pendente. Após a resposta, reconciliar o corpo e registrar a substituição ou continuidade. Não provisionar nem declarar AWS aprovado por derivação da stack local.

### RP-04 — Manter a origem e o caráter futuro das variantes Android

**Severidade: baixa; rastreabilidade.** A [arquitetura central](../ARCHITECTURE-SPINE.md), AD-6, e a linha Android da [stack](../stack-tecnica.md) incluem backoffice Android como variante futura. O [registro de decisões](../.memlog.md) anterior menciona explicitamente dois apps, morador e PDV; o [mapa de épicos](../../../epics.md) enumera três produtos integrados, sem definir o canal Android do backoffice.

**Ajuste recomendado:** se outra decisão vigente sustenta a variante de backoffice Android, citá-la no registro de reconciliação. Tratar a variante como direção futura da base técnica, sem criar entrega V1, tela ou critérios adicionais. Preservar a publicação independente e as identidades próprias dos produtos quando os flavors forem preparados. A revisão atual já informa que as variantes ainda não estão implementadas.

## Limites da conclusão

A substituição Express/Prisma/PostgreSQL/RLS por Fastify/Zod/Drizzle/MySQL está consistente entre os documentos revisados e tem supersessão explícita no registro de decisões. Não foi encontrada alteração de regra funcional necessária para satisfazer essa troca. Os documentos companheiros preservam decisões que não aparecem na síntese.

Os conflitos de catálogo, identificação no totem, ciclo de sessão/pedido, políticas financeiras, tutorial e integrações continuam fora da resolução de RDY-01, conforme Deferred e o [readiness](../../../implementation-readiness.md). A decisão cloud pendente e a divergência monetária continuam rastreadas; não justificam marcar esses itens como resolvidos ou a V1 como pronta.
