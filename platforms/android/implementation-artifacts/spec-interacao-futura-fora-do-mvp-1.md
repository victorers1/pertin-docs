---
title: 'Denúncias entre moradores fora do MVP 1'
type: 'chore'
created: '2026-11-02'
status: 'done'
route: 'oneshot'
review_loop_iteration: 0
context:
  - '{project-root}/_bmad-output/planning-artifacts/prds/prd-Pertin-2026-10-28/prd.md'
  - '{project-root}/_bmad-output/planning-artifacts/prds/prd-Pertin-2026-10-28/addendum.md'
---

<frozen-after-approval reason="human-owned intent — do not modify unless human renegotiates">

## Intent

**Problem:** Os artefatos atuais representam o canal de denúncias entre moradores como parte do MVP 1, embora o produto tenha decidido deixá-lo para depois dessa primeira versão.

**Approach:** Atualizar o PRD, seus adendos e a matriz de escopo para preservar o desenho funcional do recurso como backlog, removendo-o do MVP 1 e deixando explícita sua exclusão até o MVP 2 ou versão posterior. Não alterar o backlog do cartão pré-cadastrado nesta execução.

</frozen-after-approval>

## Implementation Notes

- Atualizado o PRD para remover denúncias entre moradores do MVP 1 e marcar UJ-4, FR-4.6 e o item de escopo como recurso posterior.
- Atualizado o adendo do PRD para manter o programa de denúncias como backlog futuro.
- Corrigida a jornada geral do morador para não incluir denúncia como trabalho do MVP 1.
- O trabalho de pagamento por cartão pré-cadastrado foi registrado em `deferred-work.md` para uma execução futura.

## Spec Change Log

## Review Triage Log

- `low`/aceito como correção — Workload do morador ainda mencionava denúncia no MVP 1; corrigido removendo essa capacidade da lista principal.
- `low`/rejeitado — Divergência existente entre saída por QR no adendo e saída por botão no PRD não foi criada por esta mudança e não pertence ao objetivo atual.
- `low`/deferido — Critérios mensuráveis de funcionalidades existentes, requisitos não funcionais, retenção LGPD detalhada e concorrência de sessões são lacunas de planejamento já existentes, não causadas pelo ajuste de escopo.
