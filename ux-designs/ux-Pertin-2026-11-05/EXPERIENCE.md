---
title: "Experiência do Pertin"
status: draft
created: 2026-11-05
updated: 2026-12-21
sources:
  - "https://claude.ai/artifact/6Hy4q9ZnU9qYi6EeCqps9Z"
  - "https://claude.ai/artifact/N4SDjQA2SCUVBtfRwYFwm6"
---

# Experiência do Pertin

> Referência atual: as telas do app e do backoffice vêm dos canvases do Claude Design, ligados em `sources`. O [design system oficial](../../design-system/README.md) incorpora o handoff conforme o [changelog](../../design-system/CHANGELOG.md). O Figma anterior ficou como revisão histórica e não é mais fonte das telas.

## Fundação

Aplicativo Android para moradores, em Jetpack Compose e Material 3, com [contrato visual oficial](../../design-system/DESIGN.md) como referência visual compartilhada. O ponto de venda físico, seu leitor e a maquineta também integram a jornada de compra. O design mostra compra pelo app após o fluxo de entrada e um histórico que distingue app e totem. O morador aprovado pode comprar pelo app durante a visita, conforme o [PRD](https://en.wikipedia.org/wiki/Product_requirements_document) final. O backoffice web atende a Equipe Pertin e o administrador do condomínio e tem a [seção própria](#backoffice-web) abaixo; as seções de acessibilidade e de janelas descrevem o app Android.

## Arquitetura da informação

O mapa abaixo reúne caminhos, alternativas e estados que orientam histórias e critérios de aceite. Cada linha é uma página do [canvas do app no Claude Design](https://claude.ai/artifact/6Hy4q9ZnU9qYi6EeCqps9Z), com as telas e variantes do fluxo. A coluna de quadros conta as telas estáticas, sem os protótipos interativos.

| Página do canvas | Quadros | Caminho principal | Alternativas e estados |
| --- | ---: | --- | --- |
| 0. Login | 12 | Splash, boas-vindas, e-mail com "Lembrar e-mail" e senha de 6 números, que autentica ao sexto número. O app lembra o e-mail após autenticação e mostra a conta lembrada na tela de senha, com "Trocar". | E-mail ou senha incorretos, conta desativada com opção de cancelar a exclusão, cadastro não aprovado e exclusão cancelada. |
| 1. Cadastro | 17 | Pedir a localização, selecionar o condomínio por proximidade, informar complemento, dados e [CPF](https://pt.wikipedia.org/wiki/Cadastro_de_Pessoas_Físicas), consultar termos e privacidade, criar e confirmar a senha. Após o envio, mostrar o cadastro em análise e o que já dá para usar. | Condomínio ausente, CPF inválido, senhas diferentes, e-mail cadastrado (com atalho "Entrar com este e-mail") e localização incompatível, que permite continuar. Com localização negada, buscar pelo nome. |
| 2. Recuperação de senha/Nova senha | 10 | Confirmar o e-mail, avisar do link enviado, abrir o link, criar e confirmar a nova senha e voltar à entrada. "Alterar senha" no Perfil envia o mesmo link. | Link expirado ou usado, senha fácil demais ou igual à anterior e confirmação divergente. |
| 3. Scan de entrada | 10 | Solicitar câmera no primeiro uso, procurar o [QR](https://pt.wikipedia.org/wiki/Código_QR) e registrar a entrada. Entrada registrada ou "A porta está aberta" leva à leitura de produtos. | QR desconhecido, outra quitanda, falha de registro, câmera desativada e cadastro em validação. |
| 4. Home | 3 | Exibir saldo, últimas compras, ajuda e notificações. Dar acesso ao catálogo, scan, carteira e perfil. | Cadastro pendente sem compras e cadastro aprovado ainda sem compras. |
| 5. Catálogo | 8 | Explorar categorias ou buscar produto, com unidades disponíveis e selos de estoque. Sugerir produto pela busca vazia ou direto pelo catálogo. | Busca vazia, formulário completo e confirmação de envio. |
| 6. Compra de produtos | 15 | Câmera no topo e pedido embaixo, começando vazio. Ler produtos, revisar o total, escolher saldo ou Pix (QR e copia e cola) e abrir ou compartilhar o comprovante após a confirmação. | Produto desconhecido, cancelar compra, saldo insuficiente, Pix expirado, pagamento não concluído, troca de forma com Pix ainda válido e pagamento duplicado. |
| 7. Carteira | 18 | Consultar saldo, cartões salvos e extrato. Digitar o valor, escolher Pix, cartão salvo ou novo cartão, acompanhar o processamento e conferir o saldo adicionado. Adicionar ou excluir cartão. | Extrato vazio, valor abaixo do mínimo, falha, Pix expirado, cadastro pendente e cartão inválido. |
| 8. Histórico de compras | 7 | Acessar pela Home em "Ver todas". Ver as compras por mês, filtrar por "Pelo app" ou "No totem" e abrir o detalhe de cada canal. | Histórico vazio e falha ao carregar, com "Tentar de novo". |
| 9. Perguntas frequentes | 4 | Acessar pela ajuda da Home. Buscar por palavra e expandir uma resposta por vez. | Nenhum resultado para a busca. |
| 10. Perfil | 13 | Editar dados, iniciar a alteração de senha por e-mail, sair, controlar notificações em Configurações e solicitar exclusão após aviso e confirmação com senha. | E-mail inválido, cadastro em análise e senha incorreta na exclusão. |
| 11. Notificações | 10 | Acessar pelo sino, ver por período, marcar todas como lidas e abrir a mensagem ou o resumo da compra. O pedido de permissão aparece após o primeiro login ou cadastro. | Lista vazia, cadastro em análise e ativação nas configurações com a permissão do sistema negada. |
| 12. Erros gerais | 6 | Exibir recuperação adequada a conexão indisponível, versão obrigatória ou opcional, sessão expirada, erro inesperado e manutenção. | Tela cheia quando o app não consegue seguir; bottom sheet quando a pessoa pode continuar. Distinguir atualização opcional de bloqueante e voltar ao login quando a sessão expirar. |
| 13. Tutorial - Primeiro acesso | 4 | Quatro etapas sobre entrada por QR, leitura de produtos, pagamento e catálogo. Exibir avanço e a opção de pular, que não aparece no último passo. | Aparece uma vez, no primeiro acesso depois do login e antes da Home, e não volta sozinho (RDY-09). |

## Voz e tom

Use pt-BR e verbos diretos, como “Ver todas”, “Escaneie o [QR](https://pt.wikipedia.org/wiki/Código_QR) Code da porta” e “Adicionar saldo”. Informe o que aconteceu e qual ação está disponível. Para pagamentos, mostre o valor junto à ação e diferencie processamento de confirmação.

## Padrões de componentes

- Barra principal com Home, catálogo, scan central, carteira e perfil. A ação `{components.scanner-action}` abre o fluxo de entrada. Ajuda e notificações têm atalhos na Home.
- Campos mantêm rótulo, estado e mensagem de validação junto ao valor. Os erros aparecem ao sair do campo, com a mensagem de como resolver. Em etapas de senha, o design não mostra os números digitados, só pontos (ver RDY-07).
- Chips do histórico indicam o filtro selecionado. Acordeões da [FAQ](https://pt.wikipedia.org/wiki/FAQ) expõem o estado expandido ou recolhido. Itens de notificação indicam leitura e acionam o detalhe correspondente.
- Opções de pagamento mostram o meio e seu estado, com total visível na revisão. Cartões salvos usam dados mascarados.

## Padrões de estado

- Diferencie carregamento, sucesso, vazio e erro nas superfícies de dados. Durante envio, bloqueie a repetição da ação em andamento. Em falhas recuperáveis, preserve dados válidos e ofereça nova tentativa conforme o estado.
- Mantenha aprovação de cadastro separada de ausência de compras. O design mostra acesso a superfícies informativas e restrições de scan e recarga enquanto o cadastro está em análise.
- Em pagamentos, diferencie aguardando, confirmado, expirado e recusado. Uma falha ao consultar o resultado oferece nova consulta. A confirmação vem do servidor. O frame PE-06 mantém o código Pix válido ao abrir outra forma. Quando o servidor indicar uma segunda transação, use o detalhe da compra para mostrar o valor adicional e o estado da devolução.
- Mostre os pedidos de câmera, localização e notificações no contexto indicado pelos fluxos. Trate a resposta do sistema e apresente a alternativa mostrada quando existir.

## Interações

- Voltar preserva a etapa e o contexto da lista ou formulário quando aplicável. Em ações de cancelamento, saída e exclusão, siga os estados do fluxo correspondente.
- O app oferece [QR](https://pt.wikipedia.org/wiki/Código_QR) e Pix copia e cola na compra. Exponha a ação de copiar com confirmação acessível. O comprovante de compra pelo app pode ser aberto e compartilhado.
- O tutorial usa indicação de progresso textual e visual e mantém a ação “Pular” disponível conforme o frame.

### Decisões de interação

- O app lembra o e-mail após entrar ou concluir o cadastro, quando a pessoa marca "Lembrar e-mail" na etapa do e-mail. A tela de senha mostra o nome e o e-mail conhecidos, com "Trocar", e não mostra o e-mail quando a lembrança está desligada. A senha tem 6 números, entra por um teclado numérico próprio e autentica sozinha ao sexto número, sem botão Entrar. O e-mail só é validado junto com a senha, e o erro é sempre "E-mail ou senha incorretos". A biometria e a opção de exibir os números aguardam RDY-07. As dicas de criação de senha acompanham a digitação.
- Termos de uso e Política de privacidade vêm do backend. Cada aba exibe skeleton durante a requisição. Em caso de falha, o app tenta abrir o [PDF](https://pt.wikipedia.org/wiki/Portable_Document_Format) oficial no navegador e oferece nova tentativa.
- A Home tem um controle para ocultar e exibir saldo e compras recentes. O catálogo mostra produtos, preços e informações de estoque da loja, incluindo disponibilidade, quantidade restante, últimas unidades e esgotados. A decisão de 2026-12-13 (RDY-02) substitui a restrição anterior; o catálogo continua informativo, sem reserva ou compra remota.
- A exclusão desativa a conta e pode ser cancelada durante os 15 dias de carência. Ao entrar dentro do prazo, o morador pode reativar a conta. O backend deve enviar um e-mail de lembrete 24 horas antes da eliminação dos dados e cancelar a tarefa de envio quando o morador reativar a conta.

### Integração com o Android

O protótipo simula a exclusão e a reativação localmente. O backend é responsável pela validade do prazo, pela remoção dos dados pessoais e pelo envio do e-mail mesmo quando o app está fechado. O envio deve ser idempotente por solicitação e verificar se ela continua pendente antes de enviar. O backend já tem as rotinas de lembrete e de eliminação (`deletion-reminders` e `deletion-purge`); faltam o provedor de e-mail e o agendamento em produção.

Configure `pertin.terms.url`, `pertin.privacy.url`, `pertin.terms.pdfUrl` e `pertin.privacy.pdfUrl` nas propriedades Gradle. Os endpoints [HTTPS](https://pt.wikipedia.org/wiki/Hyper_Text_Transfer_Protocol_Secure) retornam [JSON](https://pt.wikipedia.org/wiki/JSON) com `sections`, uma lista de objetos com `title` e `body`. Os [URLs](https://pt.wikipedia.org/wiki/URL) de PDF também devem usar HTTPS. O app exibe o conteúdo de demonstração quando as quatro propriedades ficam vazias.


## Acessibilidade

Cada release do Pertin deve atender a todos os critérios de sucesso aplicáveis da [WCAG](https://pt.wikipedia.org/wiki/Web_Content_Accessibility_Guidelines) 2.2, incluindo os níveis A, AA e AAA, em todas as versões do Android suportadas, nos dois temas e em todos os tamanhos e posturas de janela suportados. Use a WCAG2ICT para interpretar os critérios A e AA no software nativo. Para AAA, avalie cada critério diretamente na WCAG 2.2 e documente a interpretação para Android. [WCAG 2.2](https://www.w3.org/TR/WCAG22/) · [WCAG2ICT](https://www.w3.org/TR/wcag2ict/)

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

1. Ana toca em **Escanear**, permite o acesso à câmera e aponta para o [QR](https://pt.wikipedia.org/wiki/Código_QR) da porta. Se a controladora só aceitar o comando, o app informa **Liberação solicitada**. Se a porta já estiver aberta, Ana pode selecionar **A porta está aberta**.
2. Com a visita registrada, os dois caminhos levam ao leitor de produtos quando Ana inicia uma compra. Ela lê os produtos, revisa os itens e o total e escolhe pagar com saldo ou Pix. No piloto, o app orienta Ana a iniciar outra visita se os 30 minutos de validade já tiverem passado. [Contrato de entrada e visita](../../architecture/architecture-Pertin-2026-11-28/integracoes-v1.md#qr-controladora-e-visita)
3. Após a confirmação, Ana vê e pode compartilhar o comprovante. A compra aparece no histórico em **Pelo app**, e a saída continua pelo botão físico. [PRD final](../../prds/prd-Pertin-2026-10-28/prd.md)

Se Ana voltar ao leitor antes de iniciar o pagamento, recupera os itens do rascunho da visita quando passou menos de 15 minutos em segundo plano. Se reabrir na Home, pode tocar em **Retomar compra**. O app confere a validade ao retomar. Se o prazo passou, informa que o rascunho expirou e abre o leitor vazio quando a compra estiver autorizada. O login aparece se a sessão estiver inválida.

Se Ana voltar com uma compra em recuperação, a Home mostra **Ver pagamento**. A ação abre a mesma compra e consulta o estado no servidor. Se Ana ainda estiver na tela de pagamento ao voltar, o app atualiza o estado ali. Se o pagamento for confirmado durante sua ausência, o comprovante fica no detalhe da compra no histórico **Pelo app**. O [MVP](https://pt.wikipedia.org/wiki/Produto_viável_mínimo) usa essas telas e ações de consulta para acompanhar o resultado. [RDY-04](../../decisoes.md#rdy-04--ciclo-do-rascunho-sessão-e-recuperação-de-pagamento)

### Recargas, devoluções e exclusão

O formulário de recarga informa a faixa de **R$ 5,00 a R$ 1.000,00** por Pix ou cartão em uma parcela. O extrato mostra o crédito da recarga e os estornos efetivados como movimentos distintos. A [FAQ](https://pt.wikipedia.org/wiki/FAQ) apresenta o uso de saldo na loja vinculada e o canal de atendimento para devoluções.

| Resultado verificado no servidor | Estado apresentado na compra |
| --- | --- |
| Nova tentativa impedida com confirmação de ausência de cobrança | A compra já foi paga. Nenhum valor adicional foi cobrado nessa tentativa. |
| Resultado ainda incerto | Pagamento em verificação, com ação para consultar novamente. |
| Duas transações efetivamente confirmadas | Valor do pagamento adicional e devolução em análise ou em andamento, conforme o estado registrado. |
| Devolução confirmada | Valor devolvido e comprovante original em registros distintos. |

Antes de confirmar a exclusão, mostre a carência de 15 dias, o valor do saldo e o aviso de que o saldo residual será perdido na exclusão definitiva. As tentativas em aberto e os estornos independentes seguem em atendimento pelo protocolo enviado por e-mail. [RDY-05](../../decisoes.md#rdy-05--política-financeira-da-carteira-e-do-checkout)

### UJ-2 — Compra física de Carlos

1. Carlos entra no mercado por QR de acesso ou porta disponível e escolhe seus produtos.
2. No Ponto de Venda, a primeira leitura inicia a sessão física. As demais registram itens, quantidades e total.
3. Carlos informa seu [CPF](https://pt.wikipedia.org/wiki/Cadastro_de_Pessoas_Físicas) no totem, finaliza o pedido e paga pelo QR Pix exibido na maquineta. Após a confirmação, a compra vinculada à sua conta fica disponível no histórico “No totem”. O CPF do morador é informado no equipamento, sem depender de dados pessoais retornados pelo Pix.
4. Ele sai pelo botão físico, conforme a jornada de produto já registrada no rascunho.

### Relato de problema em uma compra

1. No detalhe da própria compra, o morador seleciona **Reportar um problema**.
2. Descreve o ocorrido e envia o relato.
3. O app confirma o envio e mostra o andamento no detalhe da compra.

## Backoffice web

Fonte das telas: [canvas do backoffice no Claude Design](https://claude.ai/artifact/N4SDjQA2SCUVBtfRwYFwm6), com protótipos navegáveis para cada tipo de conta. Os nomes dos tipos de conta, o perfil padrão e as regras de acesso seguem o [registro de decisões de acesso e contas](../../platforms/backoffice/implementation-artifacts/2026-12-19-decisoes-acesso-contas.md) e a [arquitetura de acesso](../../architecture/architecture-Pertin-2026-11-28/acesso-backoffice.md). Onde o canvas diverge desses registros, eles prevalecem; os ajustes pedidos ao design estão em BO-02 no registro de decisões.

A [UX](https://pt.wikipedia.org/wiki/Experiência_do_usuário) web é planejada para operadores e administradores e não herda a do app. O fundo é branco, como no app, e o tema escuro é obrigatório.

### Contas e acesso

- **Equipe Pertin:** administra todas as unidades e contas. Entra por login próprio.
- **Administrador do condomínio:** opera uma única unidade e vê só os dados dela. Entra por outro login, em outra [URL](https://pt.wikipedia.org/wiki/URL). Uma conta que tente entrar pelo login do outro tipo recebe o mesmo erro "E-mail ou senha incorretos".
- A senha vem de um convite por e-mail. Até a pessoa criar a senha, a conta fica "Convite enviado", com "Reenviar convite". "Acesso liberado" corta o login sem apagar o cadastro.
- O menu mostra só o que a conta pode usar. A interface esconde as ações, mas o backend decide.

| Módulo | Telas (canvas) | Equipe Pertin | Administrador do condomínio |
| --- | ---: | --- | --- |
| Login | 2 + 2 | Login da equipe e erro genérico. | Login do condomínio e erro genérico. |
| Início | 3 + 1 | Todas as unidades. Filtrar por condomínios (nenhum marcado = todos) e período de 7 ou 30 dias. | Só a unidade dele. O filtro tem apenas o período. |
| Moradores | 11 + 4 | Listar, buscar, filtrar, cadastrar (já aprovado), editar, trocar o condomínio, analisar, aprovar, recusar com motivo, reativar e excluir. | Os mesmos, menos trocar o condomínio. O cadastro já vem com a unidade travada na dele. |
| Estoque | 4 + 3 | Cadastrar, editar (a quantidade só muda aqui), repor e excluir produtos. | Consultar e solicitar produto faltante ou reposição à equipe. |
| Unidades | 5 | Criar, editar e excluir unidades; baixar ou gerar o [QR](https://pt.wikipedia.org/wiki/Código_QR) Code de entrada. | Não vê. |
| Sugestões | 3 + 1 | Ver o pedido, adicionar ao estoque e dar destino. | Só consulta. |
| Contas | 4 | Convidar, editar, liberar ou cortar o acesso e remover contas. O canvas chama o menu de "Usuários" e cobre só administradores de condomínio. | Não vê. |

Na coluna de telas, o segundo número é o do administrador do condomínio.

### Padrões

- Cabeçalho com título e subtítulo de uma linha à esquerda e, à direita, busca (lupa), **Filtrar** e a ação principal. Não há abas: situação e demais recortes ficam no Filtrar, e fora dele só aparece a contagem, como "Filtrar (2)".
- Tabelas sem imagem, com 10 linhas por página, linhas alternadas e paginação. A ordem é a do módulo: moradores com cadastro em análise primeiro; sugestões não atendidas primeiro; unidades e produtos em ordem alfabética.
- Criar e editar acontecem em um painel lateral. Clicar fora ou em Cancelar só pede "Descartar as alterações?" quando houve edição.
- Confirmações usam um modal largo, com os dados do registro e botões lado a lado. Ações destrutivas ficam em vermelho. O [CPF](https://pt.wikipedia.org/wiki/Cadastro_de_Pessoas_Físicas) aparece mascarado em toda tela, inclusive nos modais.
- Diferencie sempre por texto ou ícone, nunca só por cor. Variações do Início usam ▲ e ▼ além da cor, e o gráfico de barras oferece "Ver como tabela".
- Toda tabela e todo painel de dados cobrem carregamento, sucesso, vazio e erro. O canvas ainda não desenha esses estados.

### Regras por módulo

- **Início.** Mostra quatro números com a variação contra o período anterior, vendas por dia, uso do app contra o totem, recargas e Pix, vendas por unidade, estoque para repor e "Precisa da sua atenção". Cada item de atenção abre a lista já filtrada. Os números do canvas são exemplos até o backend entregar os relatórios (FR-4.9.1).
- **Moradores.** As situações são Em análise, Aprovado, Recusado e Desativado, iguais às do app. O CPF não muda depois de criado. Recusar pede o motivo, que segue por e-mail ao morador. Aprovar um cadastro recusado e reativar uma conta pedem confirmação. Excluir avisa que o saldo não é reembolsado e que os dados são apagados em 15 dias.
- **Estoque.** Os selos são os do app: Disponível, Últimas unidades (5 ou menos) e Esgotado. O código de barras (EAN, 13 números) não repete na mesma unidade, e o preço é fixo. Excluir sugere zerar a quantidade quando o produto só acabou. O horário da última sincronização do consumo fica acima da tabela.
- **Unidades.** Cada unidade é um condomínio com a sua quitanda. As situações são Ativa (aparece no cadastro do app), Em implantação (escondida) e Inativa. O endereço alimenta a lista por proximidade do cadastro. A unidade com moradores não pode ser excluída, e o modal oferece desativar.
- **Sugestões.** Cada pedido é uma linha, com o produto e a marca e quem pediu, com a unidade. As situações são Nova, Em análise, Adicionada e Descartada. "Adicionar ao estoque" abre o produto já preenchido. Ao salvar, os pedidos abertos desse produto viram Adicionada e quem pediu recebe "Chegou o que você sugeriu". A equipe não edita o texto do morador. Uma solicitação do administrador do condomínio é só uma sugestão, sem tipo.

## Decisões em aberto

- Confirmar regras de início de checkout e pagamento, inclusive elegibilidade por presença, porta aberta e escopo de pagamento fora da quitanda.
- Homologar os estados de pagamento e devolução com o provedor em RDY-06.
- O identificador do morador no totem está definido: [CPF](https://pt.wikipedia.org/wiki/Cadastro_de_Pessoas_Físicas) informado no equipamento (RDY-03). Falta homologar o contrato do pedido e da tentativa Pix (RDY-06); compras pagas sem vínculo seguro seguem para revisão operacional e ficam fora do histórico até a atribuição.
- Reconciliar a lembrança do e-mail, a biometria e a apresentação do [PIN](https://pt.wikipedia.org/wiki/Número_de_identificação_pessoal) (RDY-07). O canvas do app mostra só "Lembrar e-mail", não tem tela de biometria e nunca exibe os números da senha; o texto desta especificação e os épicos (UX-04) preveem biometria e a opção de exibir ou ocultar.
- Confirmar a faixa de recarga. O canvas usa R$ 10 a R$ 500 e marca como "a confirmar"; a regra vigente é R$ 5,00 a R$ 1.000,00 (RDY-05).
- Pagamento duplicado: o canvas diz que vale o primeiro pagamento e que o último é desconsiderado. A regra vigente mostra o valor adicional e o estado da devolução, conforme o servidor (RDY-05).
- Confirmar a validade do link de nova senha (o canvas usa 30 minutos, uso único, "a confirmar com o time") e a do código Pix (10 minutos).
- Ligar o tutorial ao protótipo completo. RDY-09 já definiu a ordem do design (pedido de notificações depois do primeiro login ou cadastro e tutorial antes da Home) e que o backend é considerado sempre disponível; por isso a tela de manutenção programada do canvas fica sem requisito até nova decisão.
- Aplicar no canvas os ajustes do backoffice registrados em BO-02: CPF mascarado, menu "Contas", sugestões sem tipo, permissões por ação, tema escuro e tokens, alvos de toque e estados de carregamento, vazio e erro. Faltam telas de auditoria, avisos de falta de produto, [FAQ](https://pt.wikipedia.org/wiki/FAQ) e marca por condomínio, compras, relatos e [PDVs](https://en.wikipedia.org/wiki/Point_of_sale).
