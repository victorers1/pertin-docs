---
title: "Experiência do Pertin"
status: draft
created: 2026-11-05
updated: 2026-12-14
sources:
  - "https://www.figma.com/design/svGQ446cdtfqAZNOAlzWGX/Pertin---Projeto?node-id=89-2"
---

# Experiência do Pertin

> Referência atual: o [design system oficial](../../design-system/README.md) incorpora o handoff do Claude conforme o [changelog](../../design-system/CHANGELOG.md). O inventário e os links do Figma abaixo preservam a revisão histórica de UX.

> Nota da migração: o inventário `pertin-inventario-impacto-android.md`, citado anteriormente como fonte, não estava disponível no repositório de origem em 2026-12-03.

## Fundação

Aplicativo Android para moradores, em Jetpack Compose e Material 3, com [contrato visual oficial](../../design-system/DESIGN.md) como referência visual compartilhada. O ponto de venda físico, seu leitor e a maquineta também integram a jornada de compra. O Figma mostra compra pelo app após o fluxo de entrada e um histórico que distingue app e totem. O morador aprovado pode comprar pelo app durante a visita, conforme o PRD final.

## Arquitetura da informação

O mapa abaixo reúne caminhos, alternativas e estados que orientam histórias e critérios de aceite. Cada link abre a página do Figma com as telas e variantes do fluxo.

| Página do Figma | Frames | Caminho principal | Alternativas e estados |
| --- | ---: | --- | --- |
| [0. Login](https://www.figma.com/design/svGQ446cdtfqAZNOAlzWGX/Pertin---Projeto?node-id=74-2) | 13 | Boas-vindas, e-mail, senha e opção de entrada com biometria. O app lembra o e-mail após autenticação e mostra a conta lembrada na tela de senha. | Credenciais inválidas, cadastro não aprovado e exclusão solicitada com opção de cancelar a exclusão. |
| [1. Cadastro](https://www.figma.com/design/svGQ446cdtfqAZNOAlzWGX/Pertin---Projeto?node-id=89-2) | 17 | Selecionar condomínio, informar complemento e dados, consultar termos e privacidade, criar e confirmar senha. Após envio, mostrar cadastro em análise. | Condomínio ausente, CPF inválido, senhas diferentes, e-mail cadastrado e localização incompatível. Com localização negada, buscar pelo nome. |
| [2. Recuperação de senha/Nova senha](https://www.figma.com/design/svGQ446cdtfqAZNOAlzWGX/Pertin---Projeto?node-id=93-2) | 10 | Confirmar e-mail, avisar do link enviado, abrir o fluxo de redefinição, confirmar nova senha e voltar à entrada após salvar. | Link expirado ou usado, senha fraca e confirmação divergente. |
| [3. Scan de entrada](https://www.figma.com/design/svGQ446cdtfqAZNOAlzWGX/Pertin---Projeto?node-id=94-2) | 10 | Solicitar câmera no primeiro uso, procurar QR e registrar entrada. Entrada registrada ou porta aberta leva à leitura de produtos. | QR desconhecido, outra quitanda, falha de registro, câmera desativada e cadastro em validação. |
| [4. Home](https://www.figma.com/design/svGQ446cdtfqAZNOAlzWGX/Pertin---Projeto?node-id=99-1669) | 3 | Exibir saldo, últimas compras, ajuda e notificações. Dar acesso ao catálogo, scan, carteira e perfil. | Cadastro pendente sem compras e cadastro aprovado ainda sem compras. |
| [5. Catálogo](https://www.figma.com/design/svGQ446cdtfqAZNOAlzWGX/Pertin---Projeto?node-id=100-1669) | 8 | Explorar categorias ou buscar produto. Abrir sugestão pelo catálogo ou pela busca, com nome já preenchido quando vier da busca. | Busca vazia, formulário parcial e confirmação de envio. |
| [6. Compra de produtos](https://www.figma.com/design/svGQ446cdtfqAZNOAlzWGX/Pertin---Projeto?node-id=101-1669) | 15 | Pedido começa vazio. Ler produtos, revisar total, escolher saldo ou Pix e abrir ou compartilhar comprovante após confirmação. | Produto desconhecido, cancelar compra, saldo insuficiente, Pix expirado, pagamento não concluído, troca de forma com Pix ainda válido e pagamento duplicado. |
| [7. Carteira](https://www.figma.com/design/svGQ446cdtfqAZNOAlzWGX/Pertin---Projeto?node-id=103-1673) | 18 | Consultar saldo, cartões e extrato. Digitar valor, escolher Pix ou cartão, acompanhar processamento e conferir saldo adicionado. Adicionar ou excluir cartão. | Extrato vazio, valor abaixo do mínimo, falha, Pix expirado, cadastro pendente e cartão inválido. |
| [8. Histórico de compras](https://www.figma.com/design/svGQ446cdtfqAZNOAlzWGX/Pertin---Projeto?node-id=104-1669) | 7 | Acessar pela Home em “Ver todas”. Filtrar pelo app ou totem e abrir o detalhe de cada canal. | Histórico vazio e falha ao carregar. |
| [9. Perguntas frequentes](https://www.figma.com/design/svGQ446cdtfqAZNOAlzWGX/Pertin---Projeto?node-id=104-2119) | 4 | Acessar pela ajuda da Home. Buscar por palavra e expandir a resposta. | Nenhum resultado para a busca. |
| [10. Perfil](https://www.figma.com/design/svGQ446cdtfqAZNOAlzWGX/Pertin---Projeto?node-id=105-1669) | 13 | Editar dados, iniciar alteração de senha por e-mail, sair, controlar notificações e solicitar exclusão após aviso e confirmação com senha. | E-mail inválido, cadastro em análise e senha incorreta na exclusão. |
| [11. Notificações](https://www.figma.com/design/svGQ446cdtfqAZNOAlzWGX/Pertin---Projeto?node-id=106-2350) | 10 | Acessar pelo sino, marcar todas como lidas e abrir mensagem ou resumo da compra. O pedido de permissão aparece após primeiro login ou cadastro. | Lista vazia, cadastro em análise e tentativa de ativação nas configurações com permissão do sistema negada. |
| [12. Erros gerais](https://www.figma.com/design/svGQ446cdtfqAZNOAlzWGX/Pertin---Projeto?node-id=106-2994) | 6 | Exibir recuperação adequada a conexão indisponível, versão obrigatória ou opcional, sessão expirada, erro inesperado e manutenção. | Distinguir atualização opcional de bloqueante e retornar ao login quando a sessão expirar. |
| [13. Tutorial - Primeiro acesso](https://www.figma.com/design/svGQ446cdtfqAZNOAlzWGX/Pertin---Projeto?node-id=145-1759) | 4 | Quatro etapas sobre entrada por QR, leitura de produtos, pagamento e catálogo. Exibir avanço e opção de pular. | Persistência, reapresentação e relação com o pedido de notificações ainda precisam ser confirmadas. |

## Voz e tom

Use pt-BR e verbos diretos, como “Ver todas”, “Escaneie o QR Code da porta” e “Adicionar saldo”. Informe o que aconteceu e qual ação está disponível. Para pagamentos, mostre o valor junto à ação e diferencie processamento de confirmação.

## Padrões de componentes

- Barra principal com Home, catálogo, scan central, carteira e perfil. A ação `{components.scanner-action}` abre o fluxo de entrada. Ajuda e notificações têm atalhos na Home.
- Campos mantêm rótulo, estado e mensagem de validação junto ao valor. Em etapas de senha, preserve a privacidade do campo e exponha a ação de exibir ou ocultar quando disponível.
- Chips do histórico indicam o filtro selecionado. Acordeões da FAQ expõem o estado expandido ou recolhido. Itens de notificação indicam leitura e acionam o detalhe correspondente.
- Opções de pagamento mostram o meio e seu estado, com total visível na revisão. Cartões salvos usam dados mascarados.

## Padrões de estado

- Diferencie carregamento, sucesso, vazio e erro nas superfícies de dados. Durante envio, bloqueie a repetição da ação em andamento. Em falhas recuperáveis, preserve dados válidos e ofereça nova tentativa conforme o estado.
- Mantenha aprovação de cadastro separada de ausência de compras. O Figma mostra acesso a superfícies informativas e restrições de scan e recarga enquanto o cadastro está em análise.
- Em pagamentos, diferencie aguardando, confirmado, expirado e recusado. Uma falha ao consultar o resultado oferece nova consulta. A confirmação vem do servidor. O frame PE-06 mantém o código Pix válido ao abrir outra forma. Quando o servidor indicar uma segunda transação, use o detalhe da compra para mostrar o valor adicional e o estado da devolução.
- Mostre os pedidos de câmera, localização e notificações no contexto indicado pelos fluxos. Trate a resposta do sistema e apresente a alternativa mostrada quando existir.

## Interações

- Voltar preserva a etapa e o contexto da lista ou formulário quando aplicável. Em ações de cancelamento, saída e exclusão, siga os estados do fluxo correspondente.
- O app oferece QR e Pix copia e cola na compra. Exponha a ação de copiar com confirmação acessível. O comprovante de compra pelo app pode ser aberto e compartilhado.
- O tutorial usa indicação de progresso textual e visual e mantém a ação “Pular” disponível conforme o frame.

### Decisões de interação

- O app lembra o e-mail após entrar ou concluir o cadastro. A tela de senha mostra o e-mail conhecido e salvo e permite trocar de conta. A opção no formulário de e-mail é para biometria em aparelhos compatíveis. A ativação exige uma entrada com senha. As dicas de criação de senha acompanham a digitação.
- Termos de uso e Política de privacidade vêm do backend. Cada aba exibe skeleton durante a requisição. Em caso de falha, o app tenta abrir o PDF oficial no navegador e oferece nova tentativa.
- A Home tem um controle para ocultar e exibir saldo e compras recentes. O catálogo mostra produtos, preços e informações de estoque da loja, incluindo disponibilidade, quantidade restante, últimas unidades e esgotados. A decisão de 2026-12-13 (RDY-02) substitui a restrição anterior; o catálogo continua informativo, sem reserva ou compra remota.
- A exclusão desativa a conta e pode ser cancelada durante os 15 dias de carência. Ao entrar dentro do prazo, o morador pode reativar a conta. O backend deve enviar um e-mail de lembrete 24 horas antes da eliminação dos dados e cancelar a tarefa de envio quando o morador reativar a conta.

### Integração com o Android

O protótipo simula a exclusão e a reativação localmente. O backend é responsável pela validade do prazo, pela remoção dos dados pessoais e pelo envio do e-mail mesmo quando o app está fechado. O envio deve ser idempotente por solicitação e verificar se ela continua pendente antes de enviar. O repositório Android ainda precisa do serviço que executa essa rotina.

Configure `pertin.terms.url`, `pertin.privacy.url`, `pertin.terms.pdfUrl` e `pertin.privacy.pdfUrl` nas propriedades Gradle. Os endpoints HTTPS retornam JSON com `sections`, uma lista de objetos com `title` e `body`. Os URLs de PDF também devem usar HTTPS. O app exibe o conteúdo de demonstração quando as quatro propriedades ficam vazias.


## Acessibilidade

Cada release do Pertin deve atender a todos os critérios de sucesso aplicáveis da WCAG 2.2, incluindo os níveis A, AA e AAA, em todas as versões do Android suportadas, nos dois temas e em todos os tamanhos e posturas de janela suportados. Use a WCAG2ICT para interpretar os critérios A e AA no software nativo. Para AAA, avalie cada critério diretamente na WCAG 2.2 e documente a interpretação para Android. [WCAG 2.2](https://www.w3.org/TR/WCAG22/) · [WCAG2ICT](https://www.w3.org/TR/wcag2ict/)

- **Percepção** — Forneça alternativas textuais para conteúdo informativo e instruções de câmera. Comunique erros, estados e seleção sem depender de cor. Preserve conteúdo e ações com texto ampliado e reflow.
- **Operação** — Permita concluir os fluxos com TalkBack, teclado e acesso por interruptor. Mantenha ordem e visibilidade do foco, áreas de toque de `{spacing.touch-target}` e alternativas a gestos complexos. Respeite a redução de movimento e avalie limites de tempo e interrupções.
- **Compreensão** — Use rótulos claros, identifique erros e oriente a correção. Permita revisar ações financeiras e destrutivas conforme os critérios aplicáveis. Suporte preenchimento automático e colagem quando aplicáveis à autenticação acessível.
- **Semântica** — Exponha nome, papel, valor e estado dos controles a tecnologias assistivas. Anuncie mudanças significativas, como erros de formulário e confirmação de pagamento.

A validação de cada release deve relacionar critérios às telas e jornadas, registrar evidências e justificar os casos em que um critério não se aplica. Combine verificações automatizadas com testes manuais de tecnologias assistivas, contraste, ampliação e navegação. Cubra os dois temas, janelas compactas, médias e grandes e transições de postura relevantes. Inclua as versões Android suportadas na matriz de validação.

## Janelas e plataforma

Use as recomendações oficiais da plataforma Android. A janela do app fornece as classes de largura e altura do Jetpack, e cada painel respeita seu espaço útil. No Pertin, a barra inferior atende janelas compactas e janelas de altura compacta. A barra lateral atende larguras médias ou maiores com altura suficiente, inclusive no painel útil de uma dobra vertical quando houver espaço. A autenticação usa dois painéis com imagem a partir da largura expandida e com altura média ou maior. [Classes de tamanho de janela no Android](https://developer.android.com/develop/adaptive-apps/guides/use-window-size-classes?hl=pt-br)

O suporte abrange smartphones e tablets de qualquer tamanho e dispositivos dobráveis. Todos os fluxos devem funcionar em tema claro e escuro, independentemente da largura e da postura.

Em largura compacta, use a sequência de uma coluna dos frames. Em largura média, mantenha a leitura confortável e permita reflow de listas, grade e ações. Em largura grande, aplique a navegação lateral prevista no sistema e use colunas quando favorecem a tarefa. Trate barras do sistema e teclado com insets. Use WindowManager para posicionar conteúdo e ações fora da dobradiça separadora, inclusive o visor e os controles da câmera. Preserve etapa, formulário, filtros, seleção e rolagem ao redimensionar ou mudar postura. Valide a implementação em janela compacta e grande, além de transições dobráveis em fluxos sensíveis à postura.

Em cada fluxo, use as recomendações Android para classes de tamanho de janela, multi-janela, insets e dobráveis. Em telas compactas, mantenha em primeiro plano a ação principal e as informações necessárias para concluí-la. Use expansão, navegação ou rolagem para conteúdo secundário, sem excluir funcionalidades. Reorganize o conteúdo conforme o espaço e a escala de fonte para evitar excesso de elementos simultâneos. [Classes de tamanho de janela no Android](https://developer.android.com/develop/adaptive-apps/guides/use-window-size-classes)

## Fluxos principais

### Primeiro acesso de Ana

1. Ana entra com e-mail e senha ou inicia o cadastro pela abertura.
2. Se estiver se cadastrando, escolhe o condomínio, informa os dados, passa por termos e privacidade e confirma a senha.
3. Ana vê o cadastro em análise ou chega à Home após login, de acordo com a conta.
4. No tutorial, aprende como registrar a entrada, ler produtos, pagar e consultar o catálogo. Ela pode avançar ou pular.

### Scan de entrada e compra virtual de Ana

1. Ana toca em **Escanear**, permite o acesso à câmera e aponta para o QR da porta. Se a controladora só aceitar o comando, o app informa **Liberação solicitada**. Se a porta já estiver aberta, Ana pode selecionar **A porta está aberta**.
2. Com a visita registrada, os dois caminhos levam ao leitor de produtos quando Ana inicia uma compra. Ela lê os produtos, revisa os itens e o total e escolhe pagar com saldo ou Pix. No piloto, o app orienta Ana a iniciar outra visita se os 30 minutos de validade já tiverem passado. [Contrato de entrada e visita](../../architecture/architecture-Pertin-2026-11-28/integracoes-v1.md#qr-controladora-e-visita)
3. Após a confirmação, Ana vê e pode compartilhar o comprovante. A compra aparece no histórico em **Pelo app**, e a saída continua pelo botão físico. [PRD final](../../prds/prd-Pertin-2026-10-28/prd.md)

Se Ana voltar ao leitor antes de iniciar o pagamento, recupera os itens do rascunho da visita quando passou menos de 15 minutos em segundo plano. Se reabrir na Home, pode tocar em **Retomar compra**. O app confere a validade ao retomar. Se o prazo passou, informa que o rascunho expirou e abre o leitor vazio quando a compra estiver autorizada. O login aparece se a sessão estiver inválida.

Se Ana voltar com uma compra em recuperação, a Home mostra **Ver pagamento**. A ação abre a mesma compra e consulta o estado no servidor. Se Ana ainda estiver na tela de pagamento ao voltar, o app atualiza o estado ali. Se o pagamento for confirmado durante sua ausência, o comprovante fica no detalhe da compra no histórico **Pelo app**. O MVP usa essas telas e ações de consulta para acompanhar o resultado. [RDY-04](../../implementation-readiness.md#rdy-04--ciclo-do-rascunho-sessão-e-recuperação-de-pagamento)

### Recargas, devoluções e exclusão

O formulário de recarga informa a faixa de **R$ 5,00 a R$ 1.000,00** por Pix ou cartão em uma parcela. O extrato mostra o crédito da recarga e os estornos efetivados como movimentos distintos. A FAQ apresenta o uso de saldo na loja vinculada e o canal de atendimento para devoluções.

| Resultado verificado no servidor | Estado apresentado na compra |
| --- | --- |
| Nova tentativa impedida com confirmação de ausência de cobrança | A compra já foi paga. Nenhum valor adicional foi cobrado nessa tentativa. |
| Resultado ainda incerto | Pagamento em verificação, com ação para consultar novamente. |
| Duas transações efetivamente confirmadas | Valor do pagamento adicional e devolução em análise ou em andamento, conforme o estado registrado. |
| Devolução confirmada | Valor devolvido e comprovante original em registros distintos. |

Antes de confirmar a exclusão, mostre a carência de 15 dias, o valor do saldo e o aviso de que o saldo residual será perdido na exclusão definitiva. As tentativas em aberto e os estornos independentes seguem em atendimento pelo protocolo enviado por e-mail. [RDY-05](../../implementation-readiness.md#rdy-05--política-financeira-da-carteira-e-do-checkout)

### UJ-2 — Compra física de Carlos

1. Carlos entra no mercado por QR de acesso ou porta disponível e escolhe seus produtos.
2. No Ponto de Venda, a primeira leitura inicia a sessão física. As demais registram itens, quantidades e total.
3. Carlos informa seu CPF no totem, finaliza o pedido e paga pelo QR Pix exibido na maquineta. Após a confirmação, a compra vinculada à sua conta fica disponível no histórico “No totem”. O CPF do morador é informado no equipamento, sem depender de dados pessoais retornados pelo Pix.
4. Ele sai pelo botão físico, conforme a jornada de produto já registrada no rascunho.

### Relato de problema em uma compra

1. No detalhe da própria compra, o morador seleciona **Reportar um problema**.
2. Descreve o ocorrido e envia o relato.
3. O app confirma o envio e mostra o andamento no detalhe da compra.

## Decisões em aberto

- Confirmar regras de início de checkout e pagamento, inclusive elegibilidade por presença, porta aberta e escopo de pagamento fora da quitanda.
- Homologar os estados de pagamento e devolução com o provedor em RDY-06.
- O identificador do morador no totem está definido: CPF informado no equipamento (RDY-03). Falta homologar o contrato do pedido e da tentativa Pix (RDY-06); compras pagas sem vínculo seguro seguem para revisão operacional e ficam fora do histórico até a atribuição.
- Confirmar a ordem do tutorial, do pedido de notificações e da Home após o primeiro acesso. Os frames documentam cada superfície. As transições efetivas do protótipo ainda precisam ser verificadas.
