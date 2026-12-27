---
title: "PRD: Pertin — Mini-Mercado Autônomo Condominial"
status: final
created: 2026-10-28
updated: 2026-12-27
---

## 1. Visão

O Pertin permite que moradores consultem os preços de mini-mercados condominiais antes de sair de casa, acessem o mercado, comprem no local pelo app ou pelo Ponto de Venda e consultem as suas compras.

Para o administrador do condomínio, o Pertin organiza identidade, acesso, vendas, incidentes e evidências suficientes para investigar perdas sem acusar automaticamente os moradores.

## 2. Usuários-alvo

### 2.1 Trabalhos a serem realizados

- **Morador:** criar conta no app, saber o preço antes de descer, entrar com poucos passos (após aprovação do administrador do condomínio), escanear e pagar no local pelo app ou pelo PDV, inclusive quando a porta já estiver aberta e consultar o histórico de compras.
- **Administrador do condomínio:** revisar e aprovar cadastros de moradores do condomínio, atualizar o catálogo, acompanhar visitas, vendas e falhas, investigar divergências e decidir respostas operacionais com evidências.

- **Síndico:** evitar instabilidades e reclamações recorrentes relacionadas ao mercado, sem operar o sistema.

### 2.2 Fora do público da V1

A V1 não é voltada a entregadores, visitantes, funcionários como usuários recorrentes, nem à compra remota por moradores.

### 2.3 Jornadas principais dos usuários

- **UJ-0. Novo morador cria conta e aguarda aprovação.**
  - **Observação de UX:** após pesquisa, o UX decidirá o desenho desta jornada, incluindo telas, conteúdos, estados e interações.
  - Um novo morador baixa o app e realiza seu cadastro vinculado ao condomínio.
  - Enquanto aguarda a aprovação do administrador do condomínio, ele pode navegar pelo catálogo/preços, editar seu perfil e consultar as Perguntas Frequentes (FAQ).
  - Após o administrador do condomínio validar e aprovar o cadastro, as funcionalidades de abertura de porta e compra física são liberadas.

- **UJ-1. Carlos, morador aprovado, consulta um preço antes de visitar o mercado.**
  - Carlos, como morador autenticado e aprovado pelo administrador do condomínio, abre o app e consulta o catálogo com os preços do mercado do seu condomínio.
  - Ele consulta os preços, a disponibilidade, a quantidade e os avisos de estoque publicados para a loja. O catálogo não oferece reserva ou início de compra remota.
  - Ao chegar ao mercado, Carlos escaneia no app o QR code de entrada para iniciar a sua visita.

- **UJ-2. Carlos, morador, compra fisicamente e sai do mercado.**
  - Carlos entra no mercado por qualquer meio disponível, inclusive QR code de entrada ou porta aberta, sem depender de interação exclusiva com o acesso para iniciar a compra.
  - Ele pega os produtos desejados, como uma água, e leva ao Ponto de Venda sem QR code próprio ou reconhecimento facial do Ponto de Venda.
  - O Ponto de Venda fica aguardando o primeiro código de barras; a leitura inicia e mantém os itens do pedido atual.
  - Carlos passa os demais produtos, informa seu CPF no totem para vincular a compra à sua conta e aperta o botão de finalizar pedido no próprio Ponto de Venda.
  - A maquineta acoplada exibe o QR code Pix como em uma maquineta convencional, e Carlos conclui o pagamento diretamente no seu banco ou carteira Pix.
  - O pagamento confirmado conclui o pedido identificado pelo CPF informado no totem; o sistema registra o comprovante e disponibiliza a compra no histórico de Carlos em **No totem**.
  - Carlos sai apertando o botão físico de saída e atravessando pela porta correspondente, sem QR code, aplicativo, reconhecimento facial ou identificação adicional.

- **UJ-7. Carlos compra pelo app durante a visita.**
  - Carlos escaneia o QR code da porta. Quando ela já está aberta, seleciona **A porta está aberta**. Ambos os caminhos levam ao leitor de produtos no app com o pedido vazio.
  - Carlos escaneia o código de barras dos produtos, revisa os itens e o total e escolhe pagar com saldo da carteira ou Pix.
  - Após a confirmação do pagamento, Carlos pode ver e compartilhar o comprovante. A compra aparece no histórico em **Pelo app**. Ele usa o botão físico ao lado da porta para sair.

- **UJ-3. Ana, administradora do condomínio, investiga uma perda suspeita.**
  - Ana, como administradora do condomínio e responsável pelo mercado, recebe uma ocorrência criada a partir de uma revisão manual iniciada por ela.
  - Ela compara o histórico de compras do morador, os produtos registrados, o horário da visita e as imagens das câmeras.
  - Ela classifica o caso como confirmado, inconclusivo ou descartado, registra a justificativa e evita comunicação automática de acusação.

- **UJ-5. João, morador, sugere um produto ou informa que está em falta.**
  - João abre o app vinculado automaticamente ao mercado do seu condomínio.
  - Ele escolhe entre sugerir um novo produto ou informar falta de um produto já existente.
  - O app envia a solicitação à loja correspondente; João recebe apenas uma confirmação de envio e, quando disponível, uma atualização do status.
  - A administração do condomínio revisa os relatos, sem alterar estoque ou catálogo automaticamente.

- **UJ-6. Camila, administradora do condomínio, aprova moradores e configura o conteúdo.**
  - Camila acessa o CMS e o painel do administrador do condomínio para revisar cadastros pendentes de moradores e aprovar seus acessos.
  - Ela altera cores do app, logotipo, imagens, títulos de produtos, preços, disposição dos componentes da tela e perguntas frequentes (FAQ).
  - Ela publica o conteúdo e as atualizações de preço são refletidas instantaneamente no app dos moradores.

## 3. Glossário

- **Visita:** ciclo associado a uma entrada válida ou permanência na loja para finalização da compra física e saída.
- **Ponto de Venda:** equipamento físico já instalado no mercado que escaneia produtos, apresenta o total, aguarda confirmação do pedido e aceita Pix pela maquineta acoplada.
- **Administrador do condomínio:** conta de backoffice responsável por uma única unidade (condomínio e loja): aprovação de cadastros de moradores, preços, vendas, falhas e incidentes, dentro das permissões concedidas.
- **Equipe Pertin:** administração geral do sistema (desenvolvimento, direção e donos do negócio). Não pertence a um condomínio, está um nível acima dos administradores do condomínio, acessa todas as lojas e gerencia contas, vínculos e permissões.
- **Condomínio:** ambiente de um cliente residencial; reúne identidade visual, conteúdo, usuários, loja, catálogo e permissões.
- **White-label:** modelo em que a mesma aplicação é apresentada para diferentes condomínios com identidade visual, cores, catálogo e layout configurados.
- **CMS:** sistema de gestão de conteúdo compartilhado entre o Pertin central e os administradores do condomínio para gerenciar cadastros de moradores, produtos, preços, imagens, paleta de cores, disposição de componentes na tela e perguntas frequentes por condomínio.
- **Incidente:** divergência ou suspeita que exige revisão humana; não representa conclusão de furto.
- **Evidência:** registros de visita, transação ou imagem utilizados na revisão de uma ocorrência.
- **Sessão de compra física:** período iniciado pela primeira leitura de código de barras no Ponto de Venda e encerrado após o pagamento ou cancelamento do pedido. Todos os produtos identificados durante esse período pertencem à mesma compra até uma transação final ser registrada.

## 4. Recursos e requisitos funcionais

### 4.0 Autenticação, cadastro e aprovação do morador

#### FR-4.0.1: Obrigatoriedade de conta e cadastro inicial

Não é possível utilizar o aplicativo sem ter uma conta criada. Todo morador deve realizar o cadastro fornecendo seus dados e vinculando-se ao seu condomínio.

**Consequências:**

- O acesso a qualquer tela do app exige conta autenticada.
- Um morador recém-cadastrado é registrado inicialmente com o status `Pendente de aprovação`.
- O CPF é digitado por inteiro somente no cadastro e no totem. Depois de salvo, **toda tela, no app e no backoffice, mostra o CPF mascarado** (por exemplo, `***.***.***-25`), inclusive nos modais de análise, edição e exclusão. O CPF fica bloqueado para edição depois de criado.

#### FR-4.0.2: Recursos do morador pendente de aprovação

Um morador no status `Pendente de aprovação` pode utilizar recursos informativos e de perfil no aplicativo.

**Consequências:**

- O morador pendente pode editar dados do seu perfil, consultar o catálogo e preços da loja do seu condomínio e visualizar as Perguntas Frequentes (FAQ).
- O morador pendente **não pode** acionar a abertura da porta pelo QR code de entrada nem iniciar uma compra pelo app ou no Ponto de Venda.

#### FR-4.0.3: Aprovação de cadastro pelo administrador do condomínio

O administrador do condomínio e a Equipe Pertin podem revisar a lista de cadastros pendentes no painel/CMS e aprovar ou rejeitar o morador.

**Consequências:**

- A situação do cadastro usa os rótulos Em análise, Aprovado e Recusado. A recusa exige um motivo, que o morador recebe por e-mail. Aprovar um cadastro recusado exige confirmação.
- Uma conta criada no backoffice pela Equipe Pertin ou por um administrador do condomínio já entra como Aprovada. Só a Equipe Pertin troca o condomínio de um morador; o administrador do condomínio nunca o faz.
- Ao ser alterado para o status `Aprovado`, o app do morador libera imediatamente a abertura da porta por QR code e a compra pelo app durante a visita. No Ponto de Venda, o pedido começa na leitura do primeiro código de barras.

#### FR-4.0.4: Exclusão de conta (LGPD)

O morador pode solicitar a exclusão definitiva da sua conta por meio de um botão disponível na tela de Configurações do aplicativo. A equipe também pode excluir e reativar contas de moradores pelo backoffice.

**Consequências:**

- Ao solicitar a exclusão, a conta entra em um período de carência de **15 dias**.
- Durante esse período, a conta fica desativada para uso do mercado. Quando foi o morador que pediu a exclusão, ele pode, ao entrar com suas credenciais, cancelá-la e reativar a conta.
- Antes da confirmação, o app mostra o saldo da carteira e informa que o saldo residual será perdido quando a exclusão for definitiva. Se o morador cancelar a exclusão durante a carência, o saldo continua disponível na conta reativada.
- Pagamentos pendentes e estornos por outras ocorrências seguem em conciliação. Quando houver um caso em aberto, o morador recebe um protocolo por e-mail para acompanhar o atendimento após a exclusão.
- O backend envia um e-mail de lembrete 24 horas antes do apagamento, se a exclusão ainda estiver pendente.
- **Exclusão pela equipe.** A Equipe Pertin e, com a permissão correspondente, o administrador do condomínio podem excluir a conta de um morador pelo backoffice. A confirmação mostra os dados do morador (com CPF mascarado) e avisa que o saldo não é reembolsado e que os dados são apagados em 15 dias. A conta é desativada na hora, aparece como `Desativado` e os dados são apagados após os mesmos 15 dias.
- **O morador só reverte a exclusão que ele mesmo iniciou.** Quando a exclusão é feita pela Equipe Pertin ou pelo administrador do condomínio, o morador perde o acesso ao app e nunca pode revertê-la: o login é recusado como conta indisponível, sem opção de cancelar, e o app não ganha tela própria para esse caso. O backend guarda a origem da exclusão (morador ou equipe) e recusa o cancelamento feito pelo morador quando a origem é a equipe.
- **Reativação pela equipe.** Durante a carência, a Equipe Pertin e, com a permissão correspondente, o administrador do condomínio podem reativar a conta, qualquer que seja a origem da exclusão, mediante confirmação. Só a equipe reativa uma exclusão feita por ela. A reativação cancela a exclusão, preserva o saldo e desagenda o lembrete.
- Cada exclusão ou reativação feita pela equipe registra o responsável, a data e a conta afetada.
- Ao fim dos 15 dias, o cadastro é excluído e o saldo residual é perdido. A aplicação dessa regra a valores reais depende da validação do arranjo contratado em RDY-06. Os registros financeiros preservam somente os dados necessários, com acesso restrito, finalidade, base legal e prazo de retenção definidos. Registros antigos de compras são anonimizados para fins contábeis e fiscais, conforme aplicável. [LGPD, arts. 6, 7 e 16](https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709compilado.htm) · [RDY-06](../../implementation-readiness.md#rdy-06--contratos-de-integração-e-homologação)

#### FR-4.0.5: Tela de boas-vindas

Ao abrir o app sem sessão ativa, o morador vê a tela de boas-vindas com as opções de entrar ou criar conta.

**Consequências:**

- A tela apresenta a marca do condomínio e as ações `Entrar` e `Ainda não tenho uma conta`.
- `Ainda não tenho uma conta` inicia o fluxo de cadastro (FR-4.0.1).

#### FR-4.0.6: Login por e-mail e senha numérica

O morador acessa o app informando seu e-mail e uma senha de 6 dígitos numéricos.

**Consequências:**

- O login ocorre em duas etapas: primeiro o e-mail, depois a senha.
- O botão `Avançar` só é habilitado com um e-mail em formato válido.
- A senha é digitada em teclado numérico próprio do app e a autenticação é disparada automaticamente ao digitar o 6º dígito, sem botão de confirmação.
- Em caso de falha, o app exibe "E-mail ou senha incorretos", sem indicar qual dos dois está errado, e limpa a senha para nova tentativa.
- O morador pode voltar da etapa de senha para corrigir o e-mail.

#### FR-4.0.7: Lembrar e-mail

O morador pode optar por lembrar o e-mail no dispositivo.

**Consequências:**

- Com a opção ativa, nos próximos acessos o app abre direto na etapa de senha, exibindo nome e e-mail do morador.
- O morador pode usar a ação `Trocar` para entrar com outra conta, o que descarta o e-mail lembrado.
- Em caso de falha nesse modo, o app exibe a mesma mensagem do login padrão: "E-mail ou senha incorretos".

#### FR-4.0.8: Recuperação de senha

O morador pode solicitar a redefinição de senha a partir da etapa de senha.

**Consequências:**

- O morador confirma o e-mail e recebe um link para criar uma nova senha.
- Após o envio, o app exibe a confirmação "Instruções enviadas" e permite voltar para a etapa de senha.
- A confirmação é exibida mesmo que o e-mail não esteja cadastrado, para não revelar quais e-mails possuem conta.

#### FR-4.0.9: Acesso ao backoffice

- O backoffice tem dois tipos de conta individual: **Equipe Pertin** e **Administrador do condomínio**. A Equipe Pertin é a administração geral do sistema (desenvolvimento, direção e donos do negócio), não pertence a um condomínio e está um nível acima dos administradores do condomínio. O administrador do condomínio é o responsável por uma única unidade (condomínio e loja).
- A Equipe Pertin tem acesso a todas as lojas e às operações administrativas e operacionais previstas no sistema. O administrador do condomínio só acessa a loja da sua unidade e só executa as ações que suas permissões permitem. Só a Equipe Pertin gerencia contas, vínculos e permissões. O administrador do condomínio não vê esses módulos.
- Não há senha temporária. Ao criar uma conta, a Equipe Pertin informa nome, e-mail e, para o administrador do condomínio, a unidade. A pessoa recebe um convite por e-mail e define a própria senha pelo link. Até lá, a conta fica como "Convite enviado", e a Equipe Pertin pode reenviar o convite. A equipe do Pertin nunca vê nem fornece senhas.
- A pessoa recupera a senha sozinha por "Esqueci minha senha", que envia um link de redefinição ao e-mail da conta. A resposta é a mesma para e-mails conhecidos e desconhecidos. O link tem uso único e validade curta. Ao redefinir a senha ou desativar a conta, o backend encerra as sessões existentes.
- Cada tipo de conta entra por um login próprio (URL separada). Uma conta que tente entrar pelo login do outro tipo recebe o erro genérico "E-mail ou senha incorretos".
- Os ambientes DEV, HOMOLOG e PROD não se misturam: cada um tem backend, banco, credenciais e endereços próprios, e uma conta ou sessão de um ambiente nunca vale em outro. Os endereços exatos dos dois logins em cada ambiente são definidos na preparação da hospedagem.
- A Equipe Pertin controla as lojas e as permissões de cada administrador do condomínio. Na contratação, o Pertin e o cliente acertam as permissões necessárias à operação. O perfil padrão do administrador do condomínio está nas telas de [acesso e contas](../../platforms/backoffice/implementation-artifacts/2026-12-19-decisoes-acesso-contas.md).
- O backend autoriza cada operação com base na loja do recurso e na permissão exigida pela ação. Consultar compras, tratar relatos, editar dados de compras, atribuir compras e ativar ou revogar PDVs são permissões independentes.
- Alterações de lojas e permissões passam a valer na próxima requisição do administrador do condomínio, mesmo com a sessão aberta. Desativar a conta (chave "Acesso liberado") bloqueia o login sem apagar o cadastro. Remover o acesso exige confirmação com nome, e-mail, unidade e último acesso.
- A área administrativa fica no próprio backoffice e é exclusiva das contas da Equipe Pertin. Ela cria, desativa e remove contas da Equipe Pertin e de administradores do condomínio, reenvia convites e altera lojas e permissões. Cada mudança registra o responsável, a data e os valores anteriores e novos dos dados alterados, excluindo senhas e outros segredos.
- Todas as contas da Equipe Pertin têm as mesmas permissões. As ações seguem as regras de integridade e auditoria aplicáveis.
- A primeira conta da Equipe Pertin é criada por um comando de configuração no ambiente do backend, que só atua em um ambiente ainda não inicializado e envia o convite para o e-mail informado. Depois disso, as contas da Equipe Pertin criam ou desativam outras contas pelo backoffice. O sistema impede a desativação da última conta ativa da Equipe Pertin.
- Se todas as contas da Equipe Pertin perderem acesso, a equipe autorizada do Pertin executa um script no banco para criar uma nova conta individual da Equipe Pertin. O script envia o convite de definição de senha ao e-mail informado e grava a criação em auditoria, com o motivo e o responsável.

### 4.1 Catálogo e preços antes da visita

**Descrição:** o morador pode consultar os preços atualizados da loja antes de sair de casa. Este recurso é informativo; não cria carrinho, reserva, finalização da compra nem pagamento remoto. Realiza UJ-1.

#### FR-4.1.1: Consulta ao catálogo

O morador (pendente ou aprovado) pode listar os produtos da loja vinculada ao seu condomínio e consultar nome, preço unitário e informações de estoque.

**Consequências:**

- O app não inicia finalização da compra, cria carrinho remotamente nem reserva estoque.
- O catálogo pode mostrar disponibilidade, quantidade restante, indicação de falta e nível de estoque, incluindo os estados disponível, últimas unidades e esgotado.
- **Níveis de estoque.** Quantidade 0 é **Esgotado**; de 1 a 5 unidades é **Últimas unidades**; acima de 5 é **Disponível**. O limiar de 5 vale para o app e para o backoffice (módulo Estoque, "Estoque para repor" e "Produtos esgotados" do painel). O padrão do backend para novas ofertas passou de 3 para 5; ofertas já criadas mantêm o valor gravado.
- A fonte dessas informações é o catálogo da loja no backend, que guarda a quantidade em estoque. Hoje a API do morador informa só se há estoque e se ele está baixo (`inStock` e `lowStock`); a quantidade (`stockQty`) aparece apenas nas rotas do backoffice. Mostrar a quantidade restante no app depende do backend. Os dados de demonstração do design não são a fonte de produção.
- O morador também pode enviar um aviso de falta; esse relato não altera automaticamente os dados de estoque publicados.

#### FR-4.1.2: Publicação do catálogo e sincronização instantânea

O administrador do condomínio pode publicar e atualizar preços, nomes, imagens e status ativo dos produtos da sua loja.

**Consequências:**

- Toda alteração de preço ou produto publicada no CMS é refletida **quase instantaneamente** no app dos moradores.
- Uma loja não é exibida fora do ambiente autorizado do administrador do condomínio.
- O app não informa ao cliente que existe ou não uma discrepância de atualização; os preços retornados são sempre apresentados como atuais.

#### FR-4.1.4: Perguntas frequentes

O morador (pendente ou aprovado) pode consultar uma tela de perguntas frequentes vinculada à loja do seu condomínio, configurada via CMS pelo administrador do condomínio.

**Consequências:**

- A tela inclui uma resposta sobre divergência entre o preço do app e o preço da etiqueta ou gôndola.
- Em caso de divergência, o preço publicado no app é a fonte de verdade.
- A FAQ orienta que, para comprar no totem, o morador informa seu CPF e paga com Pix na maquineta; após a confirmação e o vínculo com sua conta, a compra aparece no histórico em **No totem**.
- A FAQ explica os limites de recarga, o uso do saldo na loja vinculada, a perda do saldo residual na exclusão definitiva e o canal para tratar pagamentos e estornos.
- O administrador do condomínio pode publicar, revisar e atualizar respostas frequentes sem alterar os preços do catálogo por meio dessa tela.

### 4.2 Acesso físico e identidade

#### FR-4.2.1: Entrada na loja por QR code

O sistema pode autorizar ou negar a entrada por meio do QR code escaneado pelo aplicativo do morador autenticado e aprovado.

**Consequências:**

- Após a autorização e o aceite do comando pela controladora, o backend registra ou recupera a visita identificada e o app abre a leitura de produtos. O app informa **Liberação solicitada** quando só há aceite do comando. A confirmação de abertura física exige sinal da porta.
- A entrada exige morador no status `Aprovado`.
- O QR é fixo, impresso na entrada e associado à porta e à loja. Um QR inválido, desativado, de outra loja ou escaneado por morador pendente não abre a porta. O piloto será planejado para condomínios.

#### FR-4.2.2: Flexibilidade de entrada (carona / porta aberta)

O morador aprovado que encontra a porta aberta pode seguir para a compra pelo app ou no Ponto de Venda.

**Consequências:**

- Caso um morador entre pela porta aberta, sem escanear o QR code de entrada, ele pode selecionar os produtos e iniciar o pedido ao passar o primeiro código de barras.
- No app, **A porta está aberta** registra ou recupera a visita na loja vinculada e abre a leitura de produtos. O morador declara que a porta está aberta, sem apresentar foto ou outra prova de presença. As câmeras do ambiente são usadas na revisão humana de incidentes.
- No Ponto de Venda, o morador informa seu CPF no totem para vincular o pedido à sua conta; a confirmação do Pix determina a conclusão do pagamento.

#### FR-4.2.3: Saída pelo botão físico

O morador pode solicitar a abertura da porta de saída apertando um botão físico instalado no mini-mercado.

**Consequências:**

- A saída não utiliza QR code, aplicativo, reconhecimento facial ou outra identificação.
- Entrada, compra, pagamento e saída permanecem eventos separados.
- A visita pode terminar sem compra ou com uma ou mais transações atribuídas à visita, pelo app ou pelo Ponto de Venda.
- O botão libera a saída localmente mesmo quando a API ou a rede estão indisponíveis ou há uma transação pendente.

#### FR-4.2.4: Registro de visita sem compra

O administrador do condomínio pode consultar visitas registradas que se encerraram sem compra atribuída. No MVP, a visita expira após **30 minutos a partir do registro no servidor** ou termina antes quando houver um evento de saída com vínculo verificável àquela visita.

**Consequências:**

- Eventos genéricos de saída, quando disponíveis, são registros da porta e da loja. O prazo encerra a visita individual nos casos sem vínculo verificável.
- O encerramento preserva a conciliação de tentativas já iniciadas. Uma visita encerrada sem compra atribuída permanece consultável pelo administrador do condomínio e não gera automaticamente suspeita de furto. [Contrato de integração](../../architecture/architecture-Pertin-2026-11-28/integracoes-v1.md#qr-controladora-e-visita)

### 4.3 Compra e pagamento no local

#### FR-4.3.1: Início da compra pelo primeiro código de barras

O Ponto de Venda aguarda o primeiro código de barras sem exigir QR code, aplicativo ou reconhecimento facial. A primeira leitura inicia o pedido; o morador informa seu CPF no totem durante a finalização para vincular a compra à sua conta.

**Consequências:**

- A primeira leitura válida cria uma Sessão de compra física.
- Produtos subsequentes passam a ser associados à mesma sessão até a finalização ou cancelamento do pedido.
- O administrador do condomínio ou o morador pode cancelar o pedido antes do pagamento sem criar transação concluída.
- Uma nova primeira leitura só inicia um novo pedido quando não houver uma sessão aberta válida ou quando o pedido anterior tenha sido encerrado.

#### FR-4.3.2: Escaneamento de produtos

O Ponto de Venda pode escanear produtos e conservar SKU, quantidade, preço unitário, total e status da transação fornecidos pela infraestrutura instalada.

**Consequências:**

- Cada produto escaneado permanece associado à Sessão de compra física.
- Ao final, o morador aperta um botão no Ponto de Venda para informar que o pedido terminou.
- A primeira leitura subsequente a uma sessão encerrada inicia uma nova compra.
- A cada leitura aceita, o PDV salva o carrinho no tablet. Ao reiniciar o app, o PDV recupera os itens e quantidades do carrinho ativo.
- Durante uma queda de rede, o PDV aceita produtos do último catálogo sincronizado. Se o código depender de consulta ao servidor, o PDV informa que é preciso reconectar para adicionar o produto.
- Com conexão, o PDV sincroniza o rascunho em segundo plano. O backoffice pode consultar a última revisão recebida e o horário da sincronização. O tablet de origem edita o carrinho em andamento.
- Na finalização, o backend valida os preços. Se o total mudar, o PDV apresenta o valor atualizado e pede confirmação antes de iniciar a cobrança Pix.
- O PDV oferece **Cancelar compra** durante a edição. Após um período de inatividade configurável por loja, o PDV avisa que o carrinho será encerrado e oferece **Continuar compra**. Sem resposta, encerra a sessão, volta à tela inicial e sincroniza o encerramento quando houver conexão.

#### FR-4.3.3: Pagamento por Pix na maquineta

O pagamento concluído pode ser realizado por Pix por meio da maquineta acoplada ao Ponto de Venda.

**Consequências:**

- Após a finalização do pedido, a maquineta apresenta o QR code Pix da transação, como em uma maquineta convencional.
- Sucesso, recusa ou cancelamento são registrados sem armazenamento pelo Pertin de dados bancários ou outras informações sensíveis além daquelas necessárias à identificação permitida da transação.
- O QR Pix da maquineta é gerado para a compra iniciada no Ponto de Venda.
- No MVP, o PDV precisa de conexão com o backend para iniciar a cobrança. Se a conexão cair durante a criação da cobrança ou depois que o QR for exibido, o PDV consulta o estado da tentativa existente ao reconectar, antes de oferecer nova cobrança.

#### FR-4.3.4: Comprovante da compra concluída

O morador recebe ou consulta uma confirmação da transação concluída fisicamente no Ponto de Venda quando ela tiver sido atribuída à compra correspondente. O PV dará a opção ao cliente de que sua nota fiscal de compras seja enviada por email.

#### FR-4.3.5: Identificação da compra pelo CPF informado no totem

Para compras no Ponto de Venda, o morador informa seu CPF diretamente no totem. O sistema usa esse CPF para vincular o pedido à conta do morador da loja; a confirmação do Pix conclui o pagamento desse pedido.

**Consequências:**

- O CPF informado no totem é o identificador do morador para a atribuição da compra, independentemente de o provedor Pix retornar CPF, chave ou token do pagador.
- A tentativa Pix permanece vinculada ao identificador do pedido. Informar CPF não comprova pagamento; somente a confirmação da tentativa conclui a compra.
- Após pagamento confirmado e vínculo seguro com a conta, a compra aparece no histórico **No totem**, conforme a FAQ do Claude.
- Nenhum dado bancário será armazenado pelo Pertin além do necessário para confirmação, atribuição e auditoria da transação.
- A identificação não depende de entrada por QR, reconhecimento facial ou QR code impresso no Ponto de Venda.
- Se o CPF informado não permitir vínculo seguro com uma conta da loja, uma compra paga permanece não atribuída para revisão operacional; o sistema não escolhe outra conta por aproximação.
- A próxima transação concluída não deve ser vinculada pela ordem temporal de entrada, pelo primeiro cliente a pagar ou por qualquer relação entre pagamentos simultâneos.
- A transação deve ser vinculada à compra somente uma vez, evitando duplicidade.
- Todos os moradores podem consultar somente suas compras atribuídas no próprio histórico do app.

#### FR-4.3.6: Ativação e revogação do PDV

- Um administrador do condomínio autorizado gera no backoffice um código de ativação de uso único vinculado à loja. O backend emite uma credencial individual quando o tablet resgata o código.
- O PDV ativado acessa o catálogo, sincroniza carrinhos e solicita cobranças da loja vinculada. O administrador do condomínio autorizado pode revogar a credencial pelo backoffice.

#### FR-4.3.7: Leitura de produtos e pedido pelo app

O morador aprovado pode montar um pedido para a loja da visita, após a entrada registrada ou pela opção **A porta está aberta**. Os estados iniciais seguem os frames [S-04](https://www.figma.com/design/svGQ446cdtfqAZNOAlzWGX/Pertin---Projeto?node-id=94-233) e [S-05](https://www.figma.com/design/svGQ446cdtfqAZNOAlzWGX/Pertin---Projeto?node-id=94-278).

- Ao iniciar uma nova compra, o app abre o leitor de códigos de barras com o pedido vazio e libera o pagamento após a primeira leitura válida.
- O app exibe os itens, as quantidades e o total atualizado. Se o produto não for encontrado, informa o problema e preserva o pedido.
- O morador pode cancelar a compra mediante confirmação.
- Antes de iniciar o pagamento, o rascunho expira após 15 minutos em segundo plano. A contagem começa quando o app vai para segundo plano. Com o app aberto, esse prazo não corre.
- O morador pode retomar o mesmo rascunho dentro do prazo, inclusive após remover o app dos recentes ou após recriação do processo. Se o rascunho tiver expirado, o app informa isso na tentativa de retomar e abre o leitor vazio quando a conta puder comprar na visita atual.
- A sessão de autenticação segue sua própria validade. Ao voltar ao app, o morador só precisa fazer login novamente se a sessão estiver inválida.

#### FR-4.3.8: Pagamento pelo app com saldo ou Pix

Ao revisar o total, o morador pode escolher saldo da carteira ou Pix. A cobrança e sua confirmação seguem os estados do [fluxo de compra no Figma](https://www.figma.com/design/svGQ446cdtfqAZNOAlzWGX/Pertin---Projeto?node-id=101-1669).

- Com saldo suficiente, o app confirma o pagamento e exibe o saldo restante. Se o saldo for insuficiente, informa a situação e permite escolher Pix.
- Para Pix, o app exibe o valor, o QR code e o código copia e cola. Indica que aguarda pagamento e informa a validade de 10 minutos. Ao expirar o código, o serviço verifica o resultado da tentativa anterior antes de gerar outro para o mesmo pedido.
- O pedido e a tentativa ficam disponíveis para recuperação quando o morador fecha o app, perde a sessão ou encerra a visita. Na Home, a ação **Ver pagamento** abre a compra em recuperação. O app consulta o resultado no servidor e oferece nova tentativa quando o resultado anterior permitir e a compra ainda estiver autorizada.
- Depois de iniciar um pagamento, o encerramento da tela preserva as tentativas. O pedido só é cancelado sem efeito financeiro quando todas as tentativas tiverem terminado sem pagamento. Uma confirmação excepcional após esse cancelamento vai para conciliação e devolução assistida. Para uma compra já confirmada, o atendimento trata o pedido de estorno.
- Ao trocar explicitamente a forma de pagamento, o app informa que o Pix já gerado continua válido até expirar.
- A primeira confirmação financeira válida registrada pelo servidor conclui o pedido. Uma confirmação repetida da mesma transação mantém um único efeito. Uma segunda transação efetivamente confirmada fica vinculada à compra original para conciliação e devolução assistida pelo financeiro.
- O app informa ausência de cobrança adicional naquela tentativa somente quando o backend verifica que ela terminou sem efeito financeiro. Se o resultado estiver incerto, mostra que o pagamento está em verificação. Se houver duas transações confirmadas, avisa sobre o pagamento adicional e permite acompanhar a devolução pelo detalhe da compra. O app só informa devolução concluída após confirmá-la.
- Após confirmação, o app exibe o resumo da compra, permite ver e compartilhar o comprovante e orienta o morador a usar o botão físico de saída. A compra é vinculada à conta e aparece no histórico como **Pelo app**, inclusive quando a confirmação chega com o app fechado.

#### Política da carteira no MVP

- **Uso.** O morador aprovado recarrega a própria carteira e usa o saldo no checkout presencial pelo app na loja vinculada. O MVP oferece pagamento de compras e devolução assistida. Cartão é meio de recarga.
- **Recarga.** Pix e cartão em uma parcela aceitam de **R$ 5,00 a R$ 1.000,00 por operação**, inclusive. O app informa a faixa no formulário e o servidor valida o valor. O saldo recebe um crédito por transação confirmada. Uma tentativa encerrada sem pagamento termina sem alteração financeira.
- **Devolução.** A equipe financeira trata estornos de transações e duplicidades pelo atendimento, com devolução vinculada à transação de origem pelo meio original quando elegível. Casos fora dos recursos do provedor permanecem em atendimento até a resolução. Para compra paga com saldo, o estorno aprovado volta à carteira ativa. Se a conta estiver encerrada, o atendimento mantém o caso em conciliação. Para recarga devolvida, o estorno ajusta o saldo disponível e permanece visível no extrato. O comprovante original registra o valor pago. A devolução registra seu valor e seu estado em separado. [Banco Central, devolução de Pix](https://www.bcb.gov.br/meubc/faqs/p/devolucao-de-dinheiro-com-pix)
- **Contestação.** Se o valor confirmado da reversão de uma recarga superar o saldo disponível, o financeiro registra a reversão e trata a diferença pelo atendimento. A carteira fica indisponível para novas recargas e pagamentos com saldo até a conciliação. O MVP mantém saldo disponível não negativo e trata a diferença pelo protocolo, sem cobrança automática do morador.

### 4.4 Histórico de compras

#### FR-4.4.1: Histórico do morador

O morador pode listar suas compras concluídas e consultar total, data, loja e itens. O histórico permite filtrar por **Pelo app** ou **No totem** e abrir o detalhe da compra de cada canal, conforme os [frames do histórico](https://www.figma.com/design/svGQ446cdtfqAZNOAlzWGX/Pertin---Projeto?node-id=104-1669).

**Consequências:**

- Transações incompletas, canceladas ou recusadas não aparecem como compras concluídas.
- Compras no totem são vinculadas à conta pelo CPF informado no equipamento. Compras pagas sem vínculo seguro não figuram no histórico do morador até revisão operacional.
- O morador acessa somente as suas próprias compras.

#### FR-4.4.2: Consulta de transações pelo administrador do condomínio

O administrador do condomínio pode buscar compras por loja, morador, transação, data e status dentro dos ambientes autorizados.

#### FR-4.4.3: Atribuição e edição de compras pelo backoffice

- Um administrador do condomínio autorizado pode atribuir manualmente uma compra paga, a pedido do usuário, após verificar evidência que identifique a transação e a conta no mesmo condomínio. Até a atribuição, a compra paga sem vínculo aparece no backoffice e fica fora do histórico do morador.
- O administrador do condomínio autorizado pode editar as demais informações da compra. Os produtos, as quantidades, os preços unitários e o valor total da compra são imutáveis.
- O backend registra o responsável, a data, o motivo e os valores anteriores e novos de cada alteração. Depois de uma atribuição ou correção de vínculo, o histórico exibe a compra somente para a conta atualmente vinculada.

#### FR-4.4.5: Relato de problema na compra

- No detalhe de uma compra do próprio histórico, o morador pode escolher **Reportar um problema**, descrever o ocorrido e enviar o relato. O app confirma o envio e mostra o andamento no detalhe da compra.
- Administradores do condomínio autorizados podem analisar e acompanhar os relatos das suas lojas pelo backoffice. O sistema preserva o relato original e registra as decisões, os motivos, os responsáveis e as datas.

### 4.5 Revisão de incidentes

#### FR-4.5.1: Criação de incidentes

No MVP 1, o sistema pode criar um incidente quando um administrador do condomínio inicia uma revisão manual.

**Consequências:**

- Não existe mecanismo automático de sinais que cria incidentes.
- O administrador do condomínio pode iniciar uma revisão manual a partir de contexto operacional disponível.
- A criação de incidente nunca declara automaticamente furto nem bloqueia o morador.
- O status inicial é `Aguardando revisão`.

#### FR-4.5.3: Sem decisão automática sobre incidentes

O produto não pode informar que um morador é ladrão, restringir o acesso, negar a finalização da compra ou aplicar sanções automaticamente.

**Consequências:**

- Uma investigação do MVP 1 é iniciada apenas por revisão manual do administrador do condomínio.
- Toda conclusão exige avaliação humana.

#### FR-4.5.4: Divergência entre compra e imagens

O administrador do condomínio pode comparar quantidade e valor escaneados com os produtos observados nas imagens e pode anexar notas ou indicar um intervalo específico de gravação no incidente.

### 4.6 Funcionalidade futura

**Nota de roadmap:** denúncias entre moradores serão consideradas em uma versão posterior ao MVP 1.

### 4.7 Sugestões e avisos de falta de produtos

#### FR-4.7.1: Sugestão de novo produto

O morador pode sugerir um produto para a loja vinculada à sua conta e fornecer nome, marca, apresentação, categoria e comentário opcional.

**Consequências:**

- A sugestão fica associada ao condomínio ou ambiente do administrador do condomínio, sem aparecer publicamente com identificação indevida.
- O administrador do condomínio registra a situação do pedido: Nova (recebida), Em análise, Adicionada (aceita) ou Descartada (recusada), conforme o FR-4.7.3.
- Não há tipos nem prioridades de sugestão. Quando o administrador do condomínio usa "Solicitar produto" ou "Solicitar reposição" no backoffice, o pedido é uma sugestão como qualquer outra: entra na mesma lista, com as mesmas situações e regras, sem rótulo ou fila própria.

#### FR-4.7.2: Aviso de produto em falta

O morador pode informar que um produto do catálogo está em falta na loja vinculada à sua conta.

**Consequências:**

- O administrador do condomínio pode visualizar produto, quantidade observada quando informada, horário, loja e volume agregado de avisos.
- Um aviso não altera preço ou estoque automaticamente.

#### FR-4.7.3: Triagem de sugestões e avisos

O administrador do condomínio pode revisar, agrupar, priorizar, descartar ou responder internamente às sugestões de produto e aos Avisos de falta.

**Ordem e situações:**

- Cada pedido de sugestão tem uma das situações **Nova**, **Em análise**, **Adicionada** ou **Descartada**.
- A lista mostra primeiro os pedidos não atendidos (Nova e Em análise) e depois os atendidos (Adicionada e Descartada). Dentro de cada grupo, do mais recente para o mais antigo.
- Ao adicionar o produto ao estoque, todos os pedidos abertos do mesmo produto na mesma unidade passam para Adicionada.
- Quando um pedido passa para **Adicionada**, o backend envia automaticamente uma notificação ("Chegou o que você sugeriu") aos moradores relacionados a ele. ([RDY-09](../../implementation-readiness.md#rdy-09--tutorial-notificações-e-manutenção-precisam-de-uma-sequência-e-um-escopo-comuns)).

**Consequências:**

- A equipe pode registrar justificativa da decisão e possível ação futura.
- Relatos repetidos podem ser agregados sem multiplicar o número de chamados.
- Não será exibido ao morador que outros moradores fizeram ou votaram na mesma sugestão, salvo decisão posterior

### 4.8 White-label e CMS

#### FR-4.8.1: Ambiente white-label por condomínio e customização visual

O app pode ser configurado como uma apresentação white-label para cada condomínio sem separar a base de código por cliente.

**Consequências:**

- O CMS é operado de forma compartilhada pelo **Pertin central** e pelo **Administrador do condomínio**.
- O administrador do condomínio pode revisar/aprovar cadastros pendentes de moradores e configurar: catálogo de produtos, título, preços, imagens dos itens, paleta de cores do app, disposição/layout dos componentes internos da interface e perguntas frequentes (FAQ).
- Cores, logotipo, imagens de interface, nome exibido e textos são isolados por condomínio.

#### FR-4.8.4: Isolamento entre condomínios

O sistema deve separar dados, conteúdo e configurações por condomínio.

**Consequências:**

- APIs, buscas, uploads, perfis administrativos, QR codes e integrações devem validar o condomínio de origem.
- Um administrador do condomínio não autorizado não pode consultar nem publicar conteúdo de outro condomínio.
- Imagens, textos, catálogo, preços e FAQ são associados ao condomínio e à loja correta.

#### FR-4.8.5: Auditoria de configuração e publicação

O CMS registra o responsável, o condomínio, conteúdo alterado, valor anterior, valor novo, horário e ação realizada.

**Consequências:**

- Erros visuais ou de preço podem ser rastreados até uma publicação específica.
- Alterações sensíveis devem exigir autorização adicional `[SUPOSIÇÃO: aprovação em dois níveis não fará parte do MVP]`.

### 4.9 Painel e unidades no backoffice

**Descrição:** o backoffice mostra a quem opera uma visão resumida da loja e permite cadastrar as unidades que a Equipe Pertin atende. Os números do painel vêm do backend do Pertin, que ainda está em desenvolvimento; até lá, o design usa dados fictícios.

#### FR-4.9.1: Painel de Início

Ao entrar, a Equipe Pertin e o administrador do condomínio veem o painel "Início", com um resumo do período escolhido.

**Consequências:**

- **Escopo.** A Equipe Pertin vê todas as unidades e pode filtrar por uma ou mais. O administrador do condomínio vê somente a própria unidade e só filtra o período. O backend aplica o escopo; a interface não é a barreira.
- **Período.** Os últimos 7 ou 30 dias. Cada indicador mostra a variação (▲ ou ▼) em relação ao período anterior de mesma duração.
- **Indicadores.** Vendas (valor), Compras (quantidade), Ticket médio e Moradores que compraram.
- **Vendas por dia.** Gráfico de barras por dia, com valor ao passar o cursor e alternativa em tabela ("Ver como tabela"). O gráfico nunca depende só de cor.
- **Onde o morador compra.** Divisão entre compras pelo app e no totem, em percentual e valor.
- **Recargas de saldo e Pagas com Pix.** Valor recarregado na carteira e valor das compras pagas por Pix no período.
- **Vendas por unidade.** Ranking visível somente à Equipe Pertin.
- **Estoque para repor.** Até 5 produtos com 5 unidades ou menos (ver FR-4.1.1), com atalho "Ver estoque".
- **Precisa da sua atenção.** Contagens de cadastros em análise, sugestões novas e produtos esgotados, cada uma com atalho para a lista já filtrada.
- **Origem dos dados.** Backend do Pertin. As definições exatas de cada indicador (por exemplo, o que conta como "Pagas com Pix", "Recargas de saldo" e "Moradores que compraram") e os endpoints de relatório serão fechadas com o backend quando ele estiver pronto. Enquanto isso, o painel é considerado só desenho.
- Os valores usam o ambiente da loja; nenhum dado de ambientes diferentes (DEV, HOMOLOG, PROD) é misturado.

#### FR-4.9.2: Unidades

A Equipe Pertin cadastra e mantém as unidades (condomínio e loja). O administrador do condomínio não vê esse módulo.

**Consequências:**

- Cada unidade tem nome, endereço (que alimenta a lista de lojas próximas no cadastro do morador), situação (Ativa, Em implantação ou Inativa) e o atributo **Totem de autoatendimento** (tem ou não tem totem/PDV na loja).
- O atributo Totem só diz se a loja tem esse ponto de venda. Ele não liga nem desliga a identificação pelo CPF, que continua obrigatória no totem (RDY-03).
- O QR de entrada da unidade pode ser baixado para impressão ou gerado de novo; ao gerar um novo, o anterior deixa de valer.
- Uma unidade com moradores não pode ser excluída; o sistema oferece desativá-la.

## 5. Não objetivos

- O Pertin não é proprietário dos produtos nem opera os mercados; o sistema pode registrar e exibir o estoque da loja.
- O Pertin não substitui o Ponto de Venda nem fabrica câmeras, portas ou fechaduras.
- Compra remota e reserva de produtos pelo catálogo ficam fora do escopo.
- O sistema não promete detecção perfeita de furto nem identifica produtos pelas câmeras sem decisão humana.
- Moradores não administram perdas, benefícios nem decisões sobre incidentes.

## 6. Escopo da MVP

### 6.1 Dentro da MVP

- Obrigatoriedade de criação de conta no app com fluxo de aprovação pelo administrador do condomínio no CMS/Painel.
- Exclusão de conta sob demanda via app com carência de 15 dias para eliminação definitiva (LGPD).
- Recursos para morador pendente: editar perfil, consultar catálogo/preços (sincronização instantânea) e informações de estoque da loja e visualizar FAQ.
- Recursos para morador aprovado incluem abertura da porta por QR code e compra no local pelo app ou no Ponto de Venda.
- App Android em apresentação white-label com layout, cores e FAQ customizáveis.
- CMS compartilhado (Pertin central e administrador do condomínio) para aprovação de cadastros, cores, logotipo, layout, catálogo, preços e perguntas frequentes por condomínio.
- Entrada na loja por QR code escaneado pelo app; saída por botão físico instalado na porta ou próximo a ela, sem QR code ou aplicativo na saída.
- Compra pelo app com leitura de produtos, pedido, pagamento por saldo ou Pix e comprovante.
- Carteira por loja vinculada com recargas por Pix e cartão, extrato e devolução assistida.
- Compra no Ponto de Venda com leitura de código de barras, CPF informado no totem, finalização por botão e pagamento Pix pela maquineta acoplada.
- Histórico de compras com filtros **Pelo app** e **No totem**.

### 6.2 Fora da MVP

Devolução de produtos está fora do escopo do produto. Isso não inclui a devolução assistida de pagamentos, que faz parte do MVP conforme a [política da carteira](#política-da-carteira-no-mvp).

- Aplicativos nativos separados por cliente.
- Reconhecimento automático de furto por câmera.
- Início de compra remota pelo catálogo.
- Funcionalidades de interação social entre moradores serão avaliadas em uma versão futura.
- Rotina de pedidos de avaliação no app na loja
- Campanhas de promoção em alguns itens dado o perfil do usuário.

## 7. Requisitos não funcionais

### Base técnica adotada e estado da implementação

Decisão de 2026-12-13 (RDY-01): a arquitetura de referência é a já implementada no backend, na revisão `a32684dbc241940e8403c4141d23ee9d0cbd96bb`.

- **Estrutura:** monólito modular em TypeScript/Node.js, com arquitetura hexagonal por módulo (`domain`, `application`, `infrastructure`, `http`) e composição manual de dependências. Módulos se comunicam por suas APIs públicas.
- **HTTP e contrato:** Fastify 5, Zod e `fastify-type-provider-zod`, com validação de entrada e saída e geração do OpenAPI a partir dos mesmos schemas. O prefixo padrão da API de negócio é `/app/api/v1`.
- **Persistência:** MySQL 8.4 com Drizzle ORM, driver mysql2, transações ACID e migrações SQL versionadas. A API usa credencial com privilégios mínimos; migrações usam credencial própria.
- **Identidade e isolamento:** JWT e refresh rotativo; identidade, situação e permissões recompostas do banco a cada requisição, autorização por ação e loja, filtros de escopo e chaves estrangeiras compostas. O desenho adotado não usa RLS.
- **Base existente:** composição dos módulos de identidade, catálogo, consultas de pedidos, carteira, suporte, CMS e visitas; infraestrutura de configuração, banco, segurança, logs e auditoria. Essa base não significa que todos os fluxos integrados da V1 estejam concluídos.
- **Pendências preservadas:** `payments` e `pos` estão a implementar; a carteira usa `FakePaymentGateway`. Provedor real, controladora, terminal, e-mail e infraestrutura de produção dependem das entregas correspondentes. Enquanto não houver clientes, o Pertin usa um servidor próprio, preparado pelo desenvolvedor do backend; o Google Cloud foi adiado. Consulte o [registro de hospedagem](../../architecture/architecture-Pertin-2026-11-28/hospedagem.md).

Fontes: [ADRs aceitos do backend](https://github.com/EricksonMoura45/pertin-backend/tree/a32684dbc241940e8403c4141d23ee9d0cbd96bb/docs/adr), [composição implementada](https://github.com/EricksonMoura45/pertin-backend/blob/a32684dbc241940e8403c4141d23ee9d0cbd96bb/src/main/container.ts) e [stack oficial](../../architecture/architecture-Pertin-2026-11-28/stack-tecnica.md).

### RNF-01 · Testabilidade e diagnóstico

- Separe regras de negócio de interface e operações de entrada e saída. Expresse cálculos monetários e regras de movimentação financeira como funções determinísticas com entradas e saídas explícitas.
- Injete dependências de persistência, autenticação e pagamento por interfaces que aceitem implementações substitutas em testes. O MVP deve permitir testes unitários das regras sem UI, rede, banco real ou credenciais de terceiros. A meta de cobertura ampla será definida em etapa posterior.
- Controle a verbosidade de logs de diagnóstico por ambiente. Em produção, preserve os registros necessários para operação e auditoria. Exclua credenciais, tokens e dados sensíveis dos logs em todos os ambientes.

### RNF-02 · Acessibilidade e adaptação de interface

- Atenda à WCAG 2.2 AA na web e aplique os critérios pertinentes às interfaces nativas de morador e PDV. Nos fluxos financeiros críticos, adote critérios AAA aplicáveis quando viáveis. Considere limitações permanentes, temporárias e situacionais. [WCAG 2.2](https://www.w3.org/TR/WCAG22/)
- Ofereça suporte a leitores de tela, contraste suficiente e texto ampliável. Comunique estados e erros também por texto ou semântica acessível. Use linguagem simples, navegação previsível e controles consistentes.
- Permita operar os fluxos por teclado, com ordem de foco coerente e foco visível. Use alvos de toque adequados e ofereça alternativas a interações que exijam precisão ou conclusão em tempo restrito. Se o Pix expirar, explique o estado e ofereça um caminho para retomar o pagamento.
- Adapte as interfaces Android a janelas compactas, médias, grandes e dobráveis. Respeite insets e dobradiças e preserve seleção, rolagem e estado relevante ao redimensionar. Valide janelas compactas e grandes e, quando houver comportamento dependente da postura, teste a transição do dobrável.
- Integre verificações automatizadas e manuais ao desenvolvimento. Valide os fluxos alterados com teclado, leitor de tela e ampliação de texto conforme a plataforma.

### RNF-03 · Integridade financeira, segurança e isolamento

- Represente valores em unidades monetárias inteiras, usando centavos para BRL. Use aritmética inteira de ponta a ponta, com arredondamento explícito onde houver divisão ou conversão.
- Use transações ACID para gravar alterações financeiras que devam ocorrer juntas. Valide que reenvios, eventos duplicados e falhas parciais preservem a consistência de pedidos, pagamentos e saldos.
- Valide autenticação e autorização no servidor. Restrinja o acesso conforme papel, condomínio e vínculo com a conta ou recurso. Na persistência MySQL adotada, o isolamento combina identidade e permissões recompostas por requisição, filtros de escopo em todas as operações, chaves estrangeiras compostas, privilégios mínimos por tabela e testes de acesso entre lojas e contas. Essa decisão substitui a premissa anterior de RLS, conforme a [arquitetura oficial](../../architecture/architecture-Pertin-2026-11-28/stack-tecnica.md#isolamento-no-mysql).
- Valide entradas e eventos de integração, proteja credenciais e dados em trânsito e mantenha trilha de auditoria para ações financeiras e administrativas relevantes.

### RNF-04 · Compatibilidade e publicações independentes

- Morador, PDV e backoffice usam a mesma API REST versionada. Cada requisição declara a versão maior do contrato na rota e informa a identidade e a versão do cliente em cabeçalhos.
- O backend preserva a compatibilidade dentro de cada versão maior e mantém em paralelo os contratos suportados. O CI verifica a compatibilidade desses contratos.
- Cada cliente pode ser publicado com os fluxos já disponíveis. Funcionalidades que dependam de uma nova capacidade são ativadas quando o backend em produção anunciar suporte.
- Para mudanças incompatíveis, o backend publica a nova versão maior junto com a anterior antes de publicar o app que usa o novo contrato. A versão anterior permanece disponível por um mês a partir da disponibilidade do app compatível na loja. Após o encerramento, o app do morador exibe uma tela de atualização obrigatória com acesso à loja de aplicativos.

### RNF-05 · Qualidade de código e desempenho

- Aplique ao MVP os padrões de código de produção. Prefira recursos estáveis e suportados da linguagem e das bibliotecas, considerando a compatibilidade do projeto. Mantenha arquivos e componentes com responsabilidades coesas e separe lógica, estrutura e estilo quando isso facilitar testes e manutenção.
- Defina orçamentos de desempenho para carregamento e interação nos fluxos críticos da web e do Android. Meça esses fluxos em dispositivos e condições de rede representativos antes de estabelecer metas numéricas.

### RNF-06 · Monitoramento e logs persistentes

- Registre eventos operacionais, falhas, mudanças de estado e ações auditáveis em logs estruturados e persistentes. Aplique as regras de sigilo de RNF-01.
- O backoffice exibe a saúde dos servidores e serviços relevantes à operação, incluindo componentes online, degradados, offline ou sem informação recente. Administradores do condomínio consultam os PDVs e as ocorrências das lojas autorizadas. A Equipe Pertin tem visão geral dos ambientes e serviços monitorados.
- A equipe do Pertin recebe alertas sobre indisponibilidade da API, falhas de backup e cobranças Pix pendentes além do prazo esperado. O backoffice exibe o último contato dos PDVs e as compras que precisam de revisão.
- Os administradores do condomínio podem consultar a disponibilidade da API e do backoffice em uma página externa de status, inclusive durante uma indisponibilidade do Pertin.

## 8.1 Privacidade e LGPD

- O Pertin minimiza a coleta de dados pessoais.
- **Retenção de imagens das câmeras:** As imagens das câmeras de vigilância serão retidas por um período de **6 meses a 1 ano**. Esse prazo é uma escolha do Pertin: a Lei Geral de Proteção de Dados (LGPD) não fixa um período e exige que a retenção se limite ao necessário para a finalidade. A justificativa do prazo ainda precisa de validação jurídica.
- **Exclusão de conta e anonimização.** O morador solicita exclusão pelo app e dispõe de 15 dias para cancelá-la. Após esse prazo, o cadastro é excluído, e as compras antigas são anonimizadas para fins contábeis do administrador do condomínio. A retenção financeira e os protocolos de devolução seguem FR-4.0.4.
- O acesso à identidade do morador e às imagens segue permissões por perfil.
