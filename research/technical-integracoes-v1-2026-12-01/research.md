---
status: proposed
date: 2026-12-01
---

# Decisões de integração para a V1 do Pertin

O backlog foi aprovado. As decisões abaixo são propostas para homologação. A compra virtual acontece durante a visita, por saldo ou Pix. No [PDV](https://en.wikipedia.org/wiki/Point_of_sale), o Pix da maquineta continua sendo um canal independente. Cartão entra nas recargas.

## 1. QR de entrada e controle da porta — E3.1

**Decisão aprovada.** A porta terá um [QR](https://pt.wikipedia.org/wiki/Código_QR) fixo, impresso na frente da entrada. O código identifica a porta e a loja. O backend verifica a conta, a aprovação do morador e o vínculo com a loja antes de autorizar. Se for necessário trocar o adesivo, o código anterior pode ser desativado. O mesmo QR ativo pode ser usado em visitas distintas. O piloto será planejado para condomínios, com base na confiança nos moradores e nas câmeras do ambiente. A leitura do QR não verifica a presença física.

**O que é a controladora.** É a central ou o módulo que envia o sinal elétrico para a fechadura destravar. Na prática, o morador escaneia o QR, o sistema verifica a conta e pede à central que libere a entrada. Ainda precisamos descobrir se a fechadura instalada já tem uma central com integração disponível. Se houver sensor de abertura, o app pode confirmar quando a porta abriu. Se a central informar apenas que recebeu o pedido, o app comunica que a liberação foi solicitada. Novas tentativas de comunicação para a mesma solicitação devem evitar comandos e registros duplicados. O botão físico de saída permanece independente.

**Teste de bancada.** Confirmar abertura, conta pendente, QR inválido ou desativado, QR de outra loja, reenvio da mesma solicitação, equipamento indisponível e saída pelo botão.

## 2. Compra virtual — E3.2 e E6

**Decisão aprovada.** Após a entrada registrada ou ao selecionar **A porta está aberta**, o app abre o pedido vazio da loja associada. O fluxo confia na declaração do morador. Não exige foto, selfie, reconhecimento facial, geolocalização ou outra prova de presença. As câmeras do ambiente ficam disponíveis para revisão humana de incidentes, sem participação na autorização da compra. O catálogo segue informativo.

A proposta original de expiração do rascunho previa 15 minutos sem atividade, com aviso e retomada. O Pix do checkout virtual segue os 10 minutos previstos no [PRD](https://en.wikipedia.org/wiki/Product_requirements_document). Com pagamento ainda pendente, preservar a tentativa para consulta. Separar sessão, pedido, tentativa de pagamento e lançamento na carteira. Associar cada confirmação ao pedido e ao valor devidos. O primeiro pagamento confirmado encerra o pedido. Os demais ficam em conciliação, com comunicação explícita ao morador. [Banco Central, Pix Cobrança](https://www.bcb.gov.br/estabilidadefinanceira/pix-cobranca)

O planejamento aprovado para o [MVP](https://pt.wikipedia.org/wiki/Produto_viável_mínimo) conta os 15 minutos de validade do rascunho a partir da ida do app para segundo plano. Na retomada, o app informa se o rascunho expirou. Pagamentos iniciados continuam disponíveis para consulta pela ação **Ver pagamento** na Home e confirmações tardias aparecem no histórico. [RDY-04](../../decisoes.md#rdy-04--ciclo-do-rascunho-sessão-e-recuperação-de-pagamento)

## 3. Pix e cartões no app — E5 e E6

**Critério aprovado.** Escolher o provedor de menor custo efetivo que suporte Pix integrado, cartão salvo e recarga da carteira nas condições do Pertin. Candidatos iniciais para cotação, sem ordem de preferência: Mercado Pago e Asaas. Comparar os mesmos valores e volumes previstos, incluindo percentual e tarifa fixa por cobrança, recebimento no mesmo prazo, estorno, contestação e eventuais mensalidades. Calcular com a tarifa após o período promocional. As condições publicadas pelo Mercado Pago variam com o prazo de recebimento e as do Asaas podem depender da promoção e do contrato. O fornecedor ainda não foi selecionado. [Mercado Pago Checkout](https://www.mercadopago.com.br/ferramentas-para-vender/check-out) · [Asaas, preços e taxas](https://www.asaas.com/precos-e-taxas)

**Política do [MVP](https://pt.wikipedia.org/wiki/Produto_viável_mínimo).** Recarga em uma parcela ou por Pix, de R$ 5,00 a R$ 1.000,00 por operação, com validação no servidor. Capturar cartão pelo componente do provedor e guardar referência e dados mascarados. Usar o saldo na loja vinculada. A decisão de produto é perder o saldo residual na exclusão definitiva. Estornos de transações seguem em atendimento, com lançamentos compensatórios e referência à origem. [RDY-05](../../decisoes.md#rdy-05--política-financeira-da-carteira-e-do-checkout) · [PCI SSC, retenção de código de segurança](https://www.pcisecuritystandards.org/faqs/1280/)

**Verificações para ativar recargas reais.** Confirmar com o provedor e a assessoria jurídica a titularidade dos recursos, a liquidação, o escopo por loja, o tratamento de saldo residual, devoluções e contestações e a retenção aplicável. Para Pix elegível, verificar a devolução vinculada à transação original. O enquadramento do Pertin depende do arranjo efetivamente contratado. [Entregas de integração](../../architecture/architecture-Pertin-2026-11-28/integracoes-v1.md#entregas-de-integração-e-homologação) · [Banco Central, arranjos de pagamento](https://www.bcb.gov.br/meubc/faqs/s/arranjo-de-pagamentos) · [Banco Central, devolução de Pix](https://www.bcb.gov.br/meubc/faqs/p/devolucao-de-dinheiro-com-pix)

**Teste em sandbox.** Criar Pix e testar expiração e reconciliação. Pagar com cartão novo e salvo e remover o cartão. Confirmar que webhook autenticado e repetido, consulta após perda de resposta e contestação preservam o saldo e o extrato. Confrontar valor, moeda, identificador e status verificados pelo backend antes de creditar saldo ou mostrar uma compra concluída. [Mercado Pago, Webhooks](https://www.mercadopago.com.br/developers/en/docs/checkout-pro-orders/resources/notifications/webhooks) · [Asaas Sandbox](https://docs.asaas.com/docs/sandbox)

## 4. Maquineta existente e atribuição — E4 e E7

**Sequência confirmada.** A primeira leitura de um produto abre o pedido no [PDV](https://en.wikipedia.org/wiki/Point_of_sale). As leituras seguintes atualizam o carrinho. Ao finalizar no PDV, o cliente paga o total pela maquineta. A integração usa o identificador que a maquineta ou o provedor devolver para ligar o Pix ao pedido físico já existente. A identificação do morador é uma etapa separada. Só atribuir automaticamente a uma conta se houver identificador permitido, suficiente e verificável. Nos demais casos, manter a compra paga e sem atribuição até revisão. [Banco Central, Pix Cobrança](https://www.bcb.gov.br/estabilidadefinanceira/pix-cobranca)

**O que confirmar no terminal.** Modelo e adquirente, vínculo PDV–cobrança, consulta de estado, confirmação e cancelamento, callbacks e política de retry, dados do pagador disponíveis no ambiente contratado e opção de simular duas compras concorrentes. O suporte do provedor online não confirma compatibilidade com a maquineta instalada.

## 5. Decisões que podem avançar em paralelo

- **Backoffice.** Começar com administrador interno do Pertin e permissões por ação e loja para operadores. Separar publicar preço, publicar visual/FAQ, tratar incidentes e atribuir compras. Para a primeira versão, propor prévia, auditoria e publicação por uma pessoa com a permissão correspondente. Reservar aprovação dupla para quando houver exigência contratual. Definir limites de mídia e conteúdo com amostras reais.
- **Câmeras de incidentes.** Integrar o gravador existente para consulta humana por loja e intervalo. Auditar a consulta e guardar no incidente o vínculo necessário à evidência. Definir prazo, exceção para investigação ativa, acesso e descarte antes de copiar gravações para o Pertin. [ANPD, Perguntas frequentes](https://www.gov.br/anpd/pt-br/acesso-a-informacao/perguntas-frequentes)
- **Tutorial e notificações.** Abrir a Home após login e oferecer tutorial dispensável, acessível depois pela Ajuda. Pedir notificações no contexto em que o morador escolhe receber avisos.

## Sequência recomendada

1. Fechar contrato de autorização e resultados da porta e criar testes do adaptador simulado.
2. Identificar a fechadura e a central instaladas, imprimir o [QR](https://pt.wikipedia.org/wiki/Código_QR) da porta e testar a integração em bancada.
3. Em paralelo, cotar Pix e cartão e homologar o candidato de menor custo entre os compatíveis. Testar na maquineta instalada o pagamento de pedidos já criados no [PDV](https://en.wikipedia.org/wiki/Point_of_sale).
4. Fechar a operação comercial da carteira antes da liberação de recargas em produção.

Fontes públicas consultadas em 1º de dezembro de 2026. Compatibilidade com os equipamentos instalados, termos comerciais e capacidade de atribuição do pagador ainda requerem confirmação.
