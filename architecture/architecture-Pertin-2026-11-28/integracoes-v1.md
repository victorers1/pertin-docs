# Contratos de integração da V1

Este contrato descreve o comportamento que Android, PDV, backoffice e API devem compartilhar no piloto. A implementação usa as fronteiras de AD-1 a AD-4 e as regras financeiras de AD-7 e AD-8. As entregas de bancada e homologação definem os detalhes específicos do equipamento e do provedor. [Arquitetura central](ARCHITECTURE-SPINE.md) · [RDY-06](../../implementation-readiness.md#rdy-06--contratos-de-integração-e-homologação)

## QR, controladora e visita

O app envia o texto do **QR fixo** na operação `POST /resident/entry`, com o campo `qr`. Reaproveita-se o formato `pertin:door:<token opaco>` e o cadastro e a revogação de portas já previstos no backoffice. O backend resolve o token para a porta, recompõe a conta autenticada e verifica aprovação e vínculo com a loja. O QR identifica uma porta. A regra de produto já aprovada usa a declaração do morador para a entrada pela porta aberta. [Formato do QR](https://github.com/EricksonMoura45/pertin-backend/blob/a32684dbc241940e8403c4141d23ee9d0cbd96bb/src/modules/visits/domain/entry.ts) · [Rotas atuais](https://github.com/EricksonMoura45/pertin-backend/blob/a32684dbc241940e8403c4141d23ee9d0cbd96bb/src/modules/visits/http/routes.ts) · [PRD](../../prds/prd-Pertin-2026-10-28/prd.md#42-acesso-físico-e-identidade)

A operação existente valida o QR e registra a tentativa. O contrato da integração acrescenta a identidade da operação, o resultado da controladora e a visita retornada nos casos que habilitam a compra. Use uma chave estável por solicitação de entrada. Após falha de resposta, o reenvio consulta a mesma operação. Uma nova leitura intencional em outra visita pode usar o mesmo QR com outra chave. [Serviço existente](https://github.com/EricksonMoura45/pertin-backend/blob/a32684dbc241940e8403c4141d23ee9d0cbd96bb/src/modules/visits/application/visits-service.ts)

| Evidência | Resultado do MVP |
| --- | --- |
| QR inválido, vencido, revogado ou de outra loja, ou cadastro inelegível | Recusar a entrada e informar o motivo aplicável. A controladora fica fora desse fluxo. |
| Autorização e resposta de aceite da controladora | Informar **Liberação solicitada**, registrar a visita e abrir o fluxo da compra. |
| Sinal confiável de destravamento ou abertura | Informar apenas o fato medido. A abertura física exige sinal verificável. A janela temporal do backend representa uma tentativa recente. |
| Controladora indisponível ou resultado do comando incerto | Mostrar o estado e permitir consultar a solicitação. Preservar **A porta está aberta** como caminho declarado pelo morador quando aplicável. |
| Opção **A porta está aberta** escolhida por morador aprovado | Registrar a visita pela declaração para a loja vinculada. O app abre o fluxo da compra e a operação não aciona a controladora. |

A visita pertence à conta e à loja. O backend retorna identificador e validade, e reaproveita a visita vigente no mesmo contexto. No piloto, a validade inicial é de **30 minutos a partir do registro no servidor**. Ao atingir esse prazo, a visita se encerra para novas operações de compra. O prazo é independente da retenção do rascunho, dos 10 minutos do QR Pix do checkout e da sessão de autenticação.

O botão físico libera a saída localmente, inclusive com API ou conectividade indisponíveis ou pagamento pendente. Se o equipamento emitir um evento genérico de saída, o backend registra loja, porta, instante e identidade do evento, quando disponíveis. Só encerra uma visita individual por esse evento quando houver um vínculo técnico verificável. Identidade por proximidade temporal ou contagem de visitas abertas é insuficiente. Sem vínculo, a visita expira pelo prazo do servidor. A lista operacional usa o vínculo efetivo da compra para distinguir visita sem compra de pagamento pendente. A confirmação financeira pode chegar após o encerramento. [AD-7](ARCHITECTURE-SPINE.md#ad-7--persistência-e-recuperação-da-compra-pelo-app)

## Tablet, carrinho e maquineta

`pos` resolve a loja pela credencial individual, consumida a ativação de uso único. Revogar a credencial bloqueia novas ações. Pedidos e cobranças anteriores continuam recuperáveis pela operação autorizada e pelo backend. O carrinho mantém identificador e revisão estáveis no tablet, inclusive em edição offline. A finalização online revalida revisão e total no servidor antes de criar a cobrança. [Contrato do carrinho](carrinho-pdv.md)

O backend registra a tentativa associada ao pedido antes de solicitar cobrança. O adaptador da maquineta precisa vincular a cobrança a essa tentativa por referência estável, consultar o resultado após perda de resposta e recuperar uma confirmação verificável. O Pix fica na maquineta instalada quando ela atender ao contrato. Comandos repetidos com o mesmo identificador recuperam a tentativa anterior. Uma nova cobrança exige resultado definitivo da anterior, conforme AD-7. Se o terminal não conseguir vincular cobrança e pedido, a integração do terminal permanece pendente de homologação.

O CPF informado **no totem** é usado pelo backend para identificar a conta da loja. A referência da transação do terminal ou do provedor é usada para confirmar o pagamento do pedido. A associação a uma visita exige referência verificável àquela visita. Uma compra paga sem identificação segura mantém o estado pago, segue para revisão autorizada e fica fora do histórico individual até a atribuição. O comprovante fica visível em **No totem** depois do vínculo com a conta. [Identificação aprovada](../../prds/prd-Pertin-2026-10-28/addendum.md#identificação-da-compra-pelo-cpf-informado-no-totem)

## Pagamentos, recargas e devoluções

Use um adaptador para o provedor de menor custo efetivo entre os que comprovarem Pix integrado, cartão em uma parcela e tokenização para recarga, confirmação verificável, consulta e devolução. Compare propostas para os mesmos canais, volumes, prazos e taxas recorrentes. A adquirência da maquineta pode ser distinta do provedor online. [Critérios de cotação](../../research/technical-integracoes-v1-2026-12-01/research.md#3-pix-e-cartões-no-app--e5-e-e6)

| Contrato interno | Comportamento exigido |
| --- | --- |
| Tentativa financeira | Identificador interno estável, loja, valor em centavos, moeda BRL, meio, referência ao pedido ou à recarga e referência externa após emissão. A tentativa é persistida antes da chamada externa. Verificar se o provedor suporta recuperar criação com resposta perdida pela chave enviada ou referência consultável. |
| Confirmação | Aceitar eventos autenticados pelo método do provedor ou confirmar pelo canal autenticado de consulta. Deduplicar evento e efeito da transação pelo identificador externo no escopo do provedor e da conta recebedora. Verificar vínculo, valor, moeda e situação antes de liquidar. O identificador da cobrança e o identificador do pagamento recebido são fatos distintos. |
| Estados | Expor aguardando pagamento, em verificação, confirmado e encerrado sem pagamento, com motivo quando aplicável. Expiração do código ou perda de comunicação exige verificação antes de permitir outra cobrança equivalente. Preservar a troca explícita de meio prevista no PRD quando o Pix ainda estiver válido. |
| Conciliação e devolução | Consultar a origem quando o evento atrasar ou divergir. O atendimento vincula devolução e contestação à transação original, com valor, referência externa e estado verificável. As compras aprovadas, os créditos e os estornos seguem AD-7 e AD-8. |
| Cartão | Capturar os dados no componente do provedor. O Pertin trabalha com referência tokenizada e dados mascarados. Crédito da carteira exige resultado confirmado da transação. |

O backend é a fonte do estado para Android, tablet e backoffice. O adaptador converte as referências e os estados do fornecedor para o contrato interno. Para Pix cuja integração use a API Pix, a cobrança tem referência própria e a confirmação do crédito pode ser recebida por webhook. [Manual de Padrões para Iniciação do Pix](https://www.bcb.gov.br/content/estabilidadefinanceira/pix/Regulamento_Pix/II_ManualdePadroesparaIniciacaodoPix.pdf#page=45)

Na revisão consultada, `pos` e `payments` têm descrição de responsabilidades, `orders` oferece histórico e `wallet` usa `FakePaymentGateway`. A revisão da API integrada deve ser publicada por quem mantém o backend e consumida pelos clientes conforme AD-4. [POS](https://github.com/EricksonMoura45/pertin-backend/blob/a32684dbc241940e8403c4141d23ee9d0cbd96bb/src/modules/pos/README.md) · [Payments](https://github.com/EricksonMoura45/pertin-backend/blob/a32684dbc241940e8403c4141d23ee9d0cbd96bb/src/modules/payments/README.md) · [Orders](https://github.com/EricksonMoura45/pertin-backend/blob/a32684dbc241940e8403c4141d23ee9d0cbd96bb/src/modules/orders/README.md) · [Wallet](https://github.com/EricksonMoura45/pertin-backend/blob/a32684dbc241940e8403c4141d23ee9d0cbd96bb/src/modules/wallet/README.md)

## Entregas de integração e homologação

| Entrega | Dependência concreta | Evidência para liberar |
| --- | --- | --- |
| Controladora e saída do piloto | Identificar modelo, interface autorizada e disponibilidade de sensor, ACK e evento de saída no equipamento instalado. | Bancada comprova o significado de cada resposta, indisponibilidade, reenvio sem duplicar comando e saída local com API ou rede indisponível. O relatório identifica a capacidade real de vincular um evento de saída a uma visita. |
| Maquineta instalada | Identificar modelo, adquirente, conta de teste e interface de automação autorizada. | Dois pedidos concorrentes conservam a correlação com valor e transação próprios. Perda de resposta recupera a cobrança original. O totem atribui pelo CPF informado ou registra compra paga sem atribuição. |
| Provedor online | Obter propostas comparáveis e acesso de homologação dos candidatos elegíveis. | Registrar a seleção e comprovar Pix, cartão tokenizado, limites de recarga, recusa, webhook, consulta após falha, expiração e devolução. Uma confirmação repetida produz um único débito ou crédito. |
| Contrato versionado e clientes | Alinhar publicação e adoção com o mantenedor do backend. | Publicar revisão do OpenAPI que preserve clientes existentes, implemente as operações do contrato e sirva de base aos adaptadores Android e backoffice. Simulações determinísticas podem avançar com os estados internos já definidos. |
| Carteira real | Validar titularidade, liquidação, retenção, devoluções e a aplicabilidade da perda de saldo residual ao arranjo efetivamente contratado. | Registrar o enquadramento e o procedimento operacional com o provedor e a assessoria jurídica antes de aplicar a política de saldo real. A Resolução BCB nº 96 prevê destinação do saldo remanescente para as contas de pagamento submetidas a ela. [Norma do Banco Central](https://www.bcb.gov.br/estabilidadefinanceira/exibenormativo?numero=96&tipo=Resolu%C3%A7%C3%A3o+BCB) · [CDC, art. 51](https://www.planalto.gov.br/ccivil_03/leis/l8078compilado.htm#art51) |
