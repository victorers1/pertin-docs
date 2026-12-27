# Carrinho físico do PDV

Este é o contrato arquitetural para a implementação do [PDV](https://en.wikipedia.org/wiki/Point_of_sale). O backend de referência ainda marca `pos` e a integração `payments` como módulos a implementar; as regras abaixo não constituem evidência de execução do fluxo físico.

## Identidade do tablet

- O backend consome o código de ativação uma única vez e associa a credencial emitida a um tablet e à loja escolhida pelo administrador do condomínio. O backend usa esse vínculo para autorizar o acesso ao catálogo, aos rascunhos e às cobranças.
- O backoffice permite revogar a credencial. Após a revogação, o backend rejeita novas operações autenticadas por ela. Os pedidos e cobranças já registrados seguem o fluxo normal de conciliação.

## Edição e sincronização

- A primeira leitura aceita cria um carrinho com identificador estável, vinculado à loja e ao tablet de origem. O tablet de origem é o único editor do rascunho.
- Cada alteração incrementa a revisão. O [PDV](https://en.wikipedia.org/wiki/Point_of_sale) grava o carrinho e a revisão pendente na mesma transação local, antes de refletir a leitura na tela. Ao reiniciar, recupera o carrinho ativo e retoma a sincronização pendente.
- Durante uma queda de rede, o PDV consulta o último catálogo sincronizado e informa quando um produto precisa de consulta ao servidor.
- Com conexão, o PDV envia em segundo plano a última revisão completa. O backend aceita revisões crescentes, trata o reenvio da mesma revisão e conteúdo como repetição e rejeita conteúdo diferente para a mesma revisão. Uma resposta de sincronização só confirma a revisão que o servidor recebeu. Uma edição local posterior segue pendente.
- O backoffice autorizado pode consultar a última revisão recebida e a hora em que chegou ao servidor. O rascunho representa andamento da compra e não altera estoque, saldo ou histórico do morador.

## Finalização e pagamento

- O morador informa seu [CPF](https://pt.wikipedia.org/wiki/Cadastro_de_Pessoas_Físicas) no totem, e o backend vincula o pedido à conta conforme o [FR-4.3.5](../../prds/prd-Pertin-2026-10-28/prd.md#fr-435-identificação-da-compra-pelo-cpf-informado-no-totem). Pagamento confirmado e atribuição são estados separados.
- O [PDV](https://en.wikipedia.org/wiki/Point_of_sale) envia a revisão completa que o cliente viu, mesmo quando há sincronização em andamento. O backend valida o vínculo com o tablet, os itens e os preços. Se o total mudar, o PDV mostra o valor atualizado e coleta confirmação antes de solicitar o Pix.
- O backend cria o pedido oficial uma única vez por carrinho finalizado. Reenvios da mesma finalização recuperam o resultado já registrado. Atualizações de rascunho que chegarem depois da finalização não reabrem o carrinho nem alteram o pedido.
- Iniciar a cobrança exige conexão. Se a resposta se perder ou a rede cair após a exibição do [QR](https://pt.wikipedia.org/wiki/Código_QR), o PDV recupera a tentativa existente antes de oferecer nova cobrança. A confirmação do provedor é processada uma única vez pelo backend.

## Cancelamento e inatividade

- Durante a edição, o cliente pode cancelar a compra. Após um prazo de inatividade configurável por loja, o [PDV](https://en.wikipedia.org/wiki/Point_of_sale) avisa que encerrará o carrinho e oferece **Continuar compra**.
- Ao cancelar ou atingir o prazo sem resposta, o PDV persiste o encerramento como nova revisão, retorna à tela inicial e sincroniza o encerramento quando houver conexão. O backend preserva o estado encerrado diante de revisões anteriores que cheguem depois.
- Com cobrança Pix iniciada, o PDV consulta o backend ao retomar a sessão. Exibe a conclusão quando o pagamento for confirmado. Se a cobrança expirar ou for cancelada, oferece nova tentativa ou encerramento. Enquanto o resultado estiver pendente, mantém a sessão em recuperação.

## Atribuição e edição no backoffice

- O backend autoriza a alteração pelo papel do administrador do condomínio e pelo acesso ao condomínio da compra. Na atribuição manual, verifica também o vínculo da conta de destino com o mesmo condomínio.
- A atribuição manual parte de uma compra paga e requer evidência de correspondência com a transação.
- O backend protege produtos, quantidades, preços unitários e total contra edição após a finalização. Registra cada alteração permitida e sua auditoria na mesma transação, com o responsável, a data, o motivo e valores anteriores e novos.

## Relatos de compra

- O backend associa o relato à compra e à conta solicitante, verifica o acesso no envio e na consulta e preserva a descrição original.
- Administradores do condomínio autorizados podem analisar e acompanhar os relatos das suas lojas. O backend registra decisões e transições de atendimento com administrador do condomínio, data e motivo. As operações de atendimento preservam o registro financeiro original da compra.

## Cenários para verificar na implementação

- Escanear offline, reiniciar o tablet e recuperar as leituras e a revisão pendente.
- Receber duas revisões fora de ordem, receber o mesmo envio duas vezes e finalizar enquanto uma sincronização está em andamento.
- Finalizar com preço alterado e confirmar o novo total antes de iniciar o Pix.
- Perder a resposta da criação do pedido ou da cobrança e recuperar a operação sem criar duplicata.
