---
title: "Adendo: PRD Pertin"
status: archived
created: 2026-10-28
updated: 2026-12-27
---

# Adendo do PRD

> Registro histórico, arquivado em 27/12/2026. As regras vigentes estão no [PRD](../prds/prd-Pertin-2026-10-28/prd.md), e as questões em aberto, em [decisões](../decisoes.md).

## Entradas confirmadas do produto

- Catálogo, preços e informações de estoque são informativos fora do mercado, sem compra remota nem reserva. A exibição de disponibilidade, falta, quantidade e nível de estoque foi autorizada em 2026-12-13 (RDY-02).
- A arquitetura adotada é a base já implementada no backend: monólito modular TypeScript, Fastify/Zod, Drizzle/mysql2 e MySQL, conforme o [PRD](../prds/prd-Pertin-2026-10-28/prd.md#base-técnica-adotada-e-estado-da-implementação).
- O morador é criado já associado ao condomínio e à loja correspondente, sem seleção manual na consulta inicial.
- O morador escaneia os produtos em um Ponto de Venda físico já instalado.
- O Ponto de Venda existente escaneia produtos e a maquineta acoplada processa o pagamento por Pix.
- O app Android apresenta o histórico de compras do morador.
- A V1 também oferece compra virtual pelo app durante a visita à quitanda, com leitura de produtos e pagamento por saldo ou Pix. O [PRD final](../prds/prd-Pertin-2026-10-28/prd.md) prevalece em caso de divergência.
- Administradores do condomínio comparam manualmente registros de compras e imagens das câmeras ao investigar suspeitas de furto.
- O morador pode sugerir novos produtos ou informar produtos em falta na loja associada à sua conta.

## Funcionalidades futuras

Funcionalidades de interação social entre moradores serão avaliadas em uma versão posterior ao MVP 1.

## Sugestões e avisos de falta

- Uma sugestão pode conter nome, marca, apresentação, categoria e comentário opcional.
- Um aviso de falta deve se referir ao produto conhecido ou permitir descrição livre quando não houver correspondência exata.
- O administrador do condomínio recebe os dados agrupados por loja e pode atualizar status ou registrar ação manual.
- O relatório não deve afirmar automaticamente que o produto está ou não está disponível.
- Um aviso não altera o catálogo nem estoque sem uma ação explícita de uma conta autorizada.
- A V1 não inclui votação pública nem ranking de sugestões entre moradores.

## Detalhes técnicos e decisões em aberto

- Identificar modelo, adquirente e interface autorizada do Ponto de Venda instalado e homologar a correlação de cobrança e pedido.
- Fornecedor da câmera e API usada apenas para investigação humana de incidentes.
- QR de entrada fixo, impresso na frente da porta, sem prova de presença. Falta identificar o equipamento instalado que recebe o comando de destravar e sua interface de integração.
- Selecionar o provedor de Pix e cartão de menor custo efetivo entre os que suportam recargas e cartões salvos.
- Mapear os estados e eventos do provedor escolhido ao contrato interno de pagamentos e homologar criação, consulta, confirmação, conciliação e devolução. O contrato do totem separa o CPF informado, o pedido e a tentativa Pix. [Integrações V1](../architecture/architecture-Pertin-2026-11-28/integracoes-v1.md)
- Classificação e retenção de imagens e históricos de compras.

## Identificação da compra pelo CPF informado no totem

No Ponto de Venda, a compra começa pela primeira leitura de código de barras no Ponto de Venda. Não há QR code próprio do Ponto de Venda nem reconhecimento facial nesse fluxo.

Decisões confirmadas:

- A primeira leitura inicia uma Sessão de compra física associada ao equipamento e ao pedido físico.
- O morador passa os produtos, informa seu CPF no totem, pressiona o botão de finalizar pedido e inicia o pagamento na maquineta acoplada.
- A maquineta apresenta o QR code Pix da transação e processa o pagamento como uma maquineta convencional.
- O CPF informado no totem identifica a conta do morador para atribuir o pedido. Esse vínculo não depende dos dados pessoais retornados pelo Pix.
- A tentativa Pix identifica o pedido e sua confirmação financeira. Uma compra confirmada e atribuída aparece no histórico **No totem**, conforme a FAQ do Claude (RDY-03).
- A transação é vinculada uma única vez à compra correspondente e ao histórico seguro do morador.
- Pagamentos sem correlação segura permanecem não atribuídos para revisão operacional.
- A saída ocorre por um botão físico instalado na porta ou próximo a ela; não há QR code, aplicativo ou reconhecimento facial na saída.

Riscos que precisam ser decididos:

- Detalhes do contrato técnico que transmite o vínculo CPF/conta/pedido e identifica a tentativa de pagamento, sem reabrir a escolha do CPF como identificador do morador.
- Regras de privacidade, tokenização, retenção mínima e LGPD para os dados usados na atribuição.
- Comportamento para Pix recusado, cancelado, expirado ou incompleto.
- Tratamento de falha de rede entre app, Ponto de Venda, maquineta e serviço.
- Proteção contra duplicidade, cobrança, reprocessamento ou transações simultâneas em equipamentos próximos.
- Correção manual, por uma conta autorizada, de uma transação não atribuída.

Alternativas rejeitadas:

- Exigir QR code impresso ou escaneado pelo app para iniciar o pedido.
- Usar reconhecimento facial no Ponto de Venda.
- Iniciar a compra pela entrada ou pelo momento do pagamento.
- Atribuir pela ordem temporal ou pela proximidade do morador ao equipamento.
- Bloquear a saída ou aplicar sanções por uma transação não atribuída.

## Compra no Ponto de Venda

- O morador entra no mercado por qualquer meio disponível, inclusive porta aberta ou QR de entrada.
- O morador pega os produtos e passa cada código de barras no Ponto de Venda.
- O Ponto de Venda inicia o pedido com a primeira leitura e aguarda o botão de finalização.
- A maquineta acoplada apresenta o QR Pix para pagamento.
- O morador informa seu CPF no totem para vincular o pedido à conta. Após a confirmação do Pix, a compra atribuída aparece no histórico do app.
- O morador sai apertando o botão físico de saída.
- O Ponto de Venda físico já instalado escaneia os produtos; a maquineta existente processa Pix.

## White-label e CMS

- A plataforma vende o mesmo app Android como uma solução white-label para clientes e condomínios diferentes.
- Cada cliente é representado por um condomínio com identidade visual, usuários, loja, catálogo e conteúdo próprios.
- O CMS controla cores, logotipo, imagens, textos, catálogo, nomes de produtos, preços e perguntas frequentes.
- Publicações são separadas por condomínio; uma alteração não é propagada para outros clientes sem ação explícita.
- O administrador do condomínio só pode visualizar, editar ou publicar recursos da própria unidade, conforme suas permissões.
- O conteúdo usa estados de rascunho, publicado e desativado, com histórico de versões.
- Customizações exclusivas de fluxo não serão implementadas por versões separadas na V1.

Decisões em aberto:

- Quais perfis podem alterar visual, catálogo, preço e FAQ.
- Se exigirá aprovação em dois níveis para publicar preços ou identidade visual.
- Limites de arquivos, imagens, textos, versões e tamanho por condomínio.
- Estratégia de pré-visualização antes da publicação.
