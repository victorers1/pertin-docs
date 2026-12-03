---
title: "Product Brief: Pertin - Mini-Mercado Autônomo Residencial"
status: complete
created: 2026-10-21
updated: 2026-10-28
---

# Product Brief: Pertin — Mini-mercado autônomo residencial

## Resumo

SaaS B2B2C multi-tenant: acesso, consulta de catálogo/preço e self-checkout para mini-mercados em condomínio. Morador consulta o preço antes de sair, entra fisicamente, compra, paga, sai. Operador gera várias lojas num contrato.

Já existe concorrência. Quebra em porta, checkout e **preço só na gôndola**. V1 ganha no fluxo diário, não em hardware.

## Problema

Morador quer comprar rápido sem ir à rua. App atual não mostra preço — só na loja. Porta/checkout falham.

Operador: tickets de acesso, estoque sem trilha, síndico ameaça o ponto. Cada loja nova multiplica o mesmo software ruim. Produtos pequenos podem sair sem registro: o sistema não identifica claramente o morador, o carrinho, o pagamento e a saída como uma mesma visita, permitindo perdas recorrentes difíceis de investigar.

Dor: morador (confiança) e operador (churn/suporte/perdas). Síndico autoriza o contrato; não usa o app.

## Solução

App Android do morador:

1. Catálogo com preços atualizados para **consulta antes da visita** — não é checkout remoto
2. Porta: integração de acesso por QR ou outra opção disponível no ponto
3. Carrinho físico, leitura de códigos de barras, pagamento Pix e comprovante **dentro do mini-mercado**
4. Saída por botão físico na porta, sem QR ou reconhecimento adicional

Operador: publicar/atualizar preço; ver visitas, falhas e vendas. O sistema deve registrar o ciclo entrada → carrinho/pagamento → saída e sinalizar divergências para investigação, em vez de acusar automaticamente o morador. A prova de um incidente reúne dados mínimos da visita, do pagamento e de sensores/câmeras já existentes; a identificação dos itens e o fechamento do alerta podem evoluir por tecnologia de checkout.

Sem fabricar hardware — integra o que está no ponto. A detecção de roubo não deve depender de IA ou câmeras isoladas: deve usar o histórico completo da visita e evidência proporcionada, respeitando privacidade.

## Diferenciação

UX no que a concorrência quebrou: consulta de preço antes da visita, porta, carrinho, pagamento, saída. No controle de perdas, diferenciação nasce da trilha de visita ponta a ponta e de alertas auditáveis, não da promessa de impedir 100% das saídas.

Sem fosso técnico.

Fora: fabricar hardware ou ser a rede dona das lojas.

## Quem

- **Operador (paga o SaaS):** menos incidentes, perdas rastreáveis, menos disputas e tickets; 2ª loja no mesmo tenant; síndico renova.
- **Morador (usa):** consulta preço antes de sair; desce só se valer; entra-paga-sai na 1ª tentativa; sai apertando um botão físico, sem QR ou reconhecimento na saída, e recebe comprovante para evitar conflito.
- **Síndico (secundário):** menos reclamação no grupo e mais confiança no controle do ponto.

## Sucesso

Metas numéricas: PRD. Sinais agora:

- Morador: consulta o preço no app **antes de ir**, mas conclui carrinho, pagamento e saída no ponto físico.
- Operador: menos tickets; divergências de entrada, pagamento e saída investigáveis; menos perdas não explicadas; 2ª/3ª loja sem reescrever o app.
- Pertin: operador em produção com >1 loja; ponto sobrevive ao piloto.

Ignorar: downloads, screenshot, “IA” no facial, métricas de detecção sem baseline de perdas.

## Escopo

**V1 in**

- Android: catálogo/preço para consulta pré-visita, identidade, acesso à porta, leitura física de produtos, pagamento Pix e comprovante
- Checkout ocorre fisicamente no mini-mercado; não haverá compra ou pagamento no app antes da entrada
- Trilha de visita: entrada, itens/carrinho, pagamento e saída
- Alertas de divergência gerados para revisão humana do operador
- Evidência mínima por visita (dados, horário e, quando já disponível, mídia associada)
- Multi-tenant; operador publica preço
- Integração de porta (não construir fechadura)
- Painel mínimo: visitas, falhas, vendas, divergências

**V1 out**

- Fabricar/instalar móvel, câmera, fechadura
- Checkout, reserva ou compra remota pela pessoa antes de chegar ao mini-mercado
- Afirmar detecção perfeita ou bloqueio automático baseado apenas em IA
- Acusar morador sem revisão humana ou reter dados além do necessário
- iOS; white-label profundo; vários operadores no mesmo prédio
- ERP/fiscal do operador

## Visão

Em 2–3 anos: o morador pensa na compra, consulta o ponto sem sair de casa e conclui a compra no mercado; o operador copia o tenant para o próximo ponto e usa evidência auditável para reduzir perdas sem transformar o espaço em ambiente hostil.
