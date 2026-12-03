---
title: "Addendum: Pertin brief"
status: complete
created: 2026-10-28
updated: 2026-10-28
---

# Addendum

## Assunções

Brief 2026-10-28 saiu de uma vez a partir do memlog. Abaixo não é decisão explícita anterior:

- Geografia: Brasil, condomínio vertical
- V1: Android (repo já é Compose skeleton)
- Preço no app é **só para consulta antes da visita**; não existe checkout, reserva ou pagamento remoto
- Pertin vende SaaS; não opera estoque
- Porta: integração, não fabricação; vendor facial/QR aberto
- Concorrência existe e é ruim; **sem nome nem evidência de campo** — PRD não inventa o nome do app rival
- Pagamento na V1 por Pix na maquineta acoplada ao Ponto de Venda; identificação pela transação permitida de forma segura.
- O app não processa pagamento remoto; o checkout permanece físico.
- O Ponto de Venda não exige QR próprio nem reconhecimento facial; inicia pelo primeiro código de barras e finaliza por botão.
- Decisão: saída por botão físico instalado na porta ou próximo a ela; não haverá QR code, aplicativo ou reconhecimento facial na saída.
- Checkout e pagamento podem ocorrer no mercadinho, durante ou após a entrada física
- SLAs numéricos: só depois de baseline/piloto

## Personas

**Operador — Ana, 8 pontos:** paga o SaaS; copia loja 1 → 8; quer trilha (quem entrou, o que cobrou, o que falhou).

**Morador — Carlos, 23h, leite:** sem onboarding; se a porta não abre, desiste. QR uma vez ok; recadastrar o rosto toda semana não.

**Síndico — Paula:** autoriza o espaço. Mede reclamação, não GMV.

## Perdas por produtos não registrados

Produto é um problema operacional da V1: moradores podem retirar produtos pequenos sem que o sistema correlacione carrinho, pagamento, identidade e saída.

Hipótese de solução: criar uma trilha de visita ponta a ponta — entrada, carrinho/itens, pagamento, saída — e registrar divergências para investigação humana. O Pertin não deve acusar automaticamente nem depender apenas de câmera/IA.

Premissas explícitas:

- A redução de perdas depende de baseline e pilotos; não há meta numérica ainda.
- O PRD deve definir o que conta como carrinho confirmado: catálogo, leitor, seleção manual, integração de sensores ou combinação.
- Sensores/câmeras já existentes podem ser integrados; o hardware não será fabricado pela V1.
- Evidência, retenção e LGPD precisam ser minimizadas; câmera não pode virar vigilância indiscriminada.
- Bloqueio na saída, revisão humana e tratativa de falso positivo exigem regras e UX próprias.

## Hardware / acesso

Decisão: facial principal, QR fallback.

Aberto no PRD/arquitetura: matching (device / gateway / nuvem); LGPD (base, retenção, exclusão); falha de câmera/rede/fechadura no meio da visita; visitante/entrega/zelador na v1 ou fora.

## Rejeitado

- Só QR: pior com as mãos ocupadas
- Pertin dona da loja (B2C): vira varejo; memlog fixou SaaS

## PRD precisa fechar

- Concorrência nomeada (ou `bmad-deep-recon`)
- Trilho de pagamento usado dentro da loja
- Preço do SaaS (loja / GMV / setup)
- Telas do operador além do mínimo
- Identidade/biometria e incidentes de porta
- Metas do piloto
- Baseline e métricas de perdas por produtos não registrados
- Como carrinho e itens são confirmados antes da saída
- Fluxo de divergência, evidência, revisão humana, falso positivo e recurso do morador
- Retenção de eventos, imagens e dados biométricos; LGPD e atendimento a incidentes
- Integração com a infraestrutura existente de sensores/câmeras
- Preço no app: fonte da verdade, cadência de update, disponibilidade/estoque e consulta pré-visita. Preço errado no sofá > preço invisível.
