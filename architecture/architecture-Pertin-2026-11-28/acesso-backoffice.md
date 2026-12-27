# Acesso ao backoffice

## Tipos de conta

- O backoffice tem dois tipos de conta individual: **Equipe Pertin** e **Administrador do condomínio**. A Equipe Pertin é a administração geral do sistema (desenvolvimento, direção e donos do negócio), não pertence a um condomínio e está um nível acima dos administradores do condomínio. O administrador do condomínio é responsável por uma única unidade (condomínio e loja).
- A Equipe Pertin acessa todas as lojas e todas as operações administrativas e operacionais. Todas as contas da Equipe Pertin têm as mesmas permissões. O administrador do condomínio acessa só a loja da sua unidade e só executa as ações permitidas por suas permissões. O menu de contas, vínculos e permissões é exclusivo da Equipe Pertin.
- A identidade autenticada, a loja do recurso e a permissão da ação são verificadas pelo backend. Consultas e listagens retornam somente recursos das lojas autorizadas. A interface usa as permissões para apresentar as ações disponíveis.
- Consultar compras, tratar relatos, editar dados de compras, atribuir compras e administrar a ativação e revogação de PDVs têm permissões próprias. A composição das permissões de cada administrador do condomínio é acordada com o cliente na contratação. O [perfil padrão](#perfil-padrão-do-administrador-do-condomínio) está abaixo, e a origem das regras está no [registro de decisões de acesso e contas](../../platforms/backoffice/implementation-artifacts/2026-12-19-decisoes-acesso-contas.md).
- A credencial individual do tablet é emitida no fluxo de ativação e autoriza operações de PDV na loja vinculada. A conta que opera o backoffice identifica a pessoa responsável pelas ações.
- O backend autoriza cada requisição com os vínculos por loja e as permissões vigentes. Após uma alteração, a próxima requisição usa as novas permissões, inclusive com uma sessão aberta ou um token emitido antes da mudança.
- O backend recompõe o papel (Equipe Pertin ou administrador do condomínio) a cada requisição. Um administrador do condomínio nunca alcança operações globais, mesmo que a interface as esconda.

## Perfil padrão do administrador do condomínio

Perfil usado nas telas do design. As permissões de cada conta continuam por ação e são acertadas na contratação.

| Módulo | Administrador do condomínio | Equipe Pertin |
| --- | --- | --- |
| Início | Só a própria unidade, com filtro apenas de período. | Todas as unidades, com filtro de condomínios e período. |
| Moradores | Listar, cadastrar (já aprovado), editar, aprovar, recusar, excluir e reativar. | Tudo isso, mais trocar o condomínio de um morador. |
| Estoque | Consultar e **solicitar** produto ou reposição. | Cadastrar, editar e repor. |
| Sugestões | Só consulta. | Ver pedido, adicionar ao estoque e dar destino. |
| Unidades | Não vê. | Gerencia. |
| Contas (Administradores do condomínio e contas da Equipe Pertin) | Não vê. | Gerencia. |

## Entrada, convite e senha

- Não há senha temporária. A Equipe Pertin cria a conta com nome, e-mail e, para o administrador do condomínio, a unidade. O backend envia ao e-mail um convite com link de uso único e validade curta, e a pessoa define a própria senha. Até lá, a conta fica "Convite enviado", e a Equipe Pertin pode reenviar o convite, o que invalida o anterior.
- "Esqueci minha senha" envia um link de redefinição ao e-mail da conta, com uso único e validade curta. A resposta é a mesma para e-mails conhecidos e desconhecidos. Nenhum membro da equipe vê, define ou transmite senhas.
- Ao redefinir a senha ou desativar a conta, o backend invalida as sessões anteriores e impede sua renovação. Requisições com tokens emitidos antes da revogação também são rejeitadas, mesmo durante a validade nominal do token.
- A Equipe Pertin e os administradores do condomínio entram por logins separados, em URLs próprias. Uma conta que tente entrar pelo login do outro tipo recebe o mesmo erro genérico "E-mail ou senha incorretos".
- **Ambientes isolados.** DEV, HOMOLOG e PROD não se misturam. Cada ambiente tem backend, banco, credenciais, segredos de sessão e endereços próprios, nos moldes de [hospedagem](hospedagem.md). Uma conta, convite, link de redefinição ou sessão de um ambiente não vale em outro, e os logins de cada ambiente apontam só para o backend dele.
- **Endereços.** São quatro a seis endereços (dois logins por ambiente, por exemplo, um prefixo por tipo de conta e um sufixo por ambiente). Os nomes exatos dependem do domínio e da hospedagem e são definidos na preparação da infraestrutura; não bloqueiam o desenho nem o backend.
- Desativar a conta (chave "Acesso liberado") bloqueia o login sem apagar o cadastro. Remover o acesso exige confirmação com nome, e-mail, unidade e último acesso. A remoção preserva os registros de auditoria.

## Administração de contas

- A área administrativa integra o mesmo backoffice. O backend concede acesso às operações de criação, convite, desativação, remoção e gestão de lojas e permissões somente às contas da Equipe Pertin.
- Cada operação registra o responsável, a conta afetada, a data e, quando aplicável, os valores anteriores e novos de vínculos, permissões e estado da conta. Os registros nunca contêm senhas, links de convite ou outros segredos.
- Só a Equipe Pertin troca o condomínio de um morador. Equipe Pertin e administrador do condomínio (com a permissão correspondente) cadastram moradores já aprovados e excluem e reativam contas de moradores. Excluir e reativar são ações auditadas, com responsável, data e conta afetada.
- A exclusão guarda a origem (morador ou equipe). O morador só reverte a exclusão que ele mesmo iniciou. Quando a equipe exclui, o backend recusa o login do morador como conta indisponível, sem oferecer cancelamento, e recusa qualquer cancelamento dele. Só a equipe reativa, nos 15 dias anteriores ao apagamento. O app não precisa de tela própria para esse caso.
- A conta da Equipe Pertin segue as regras de integridade dos demais registros. O backend impede a alteração de produtos, quantidades, preços unitários e total de uma compra finalizada.

## Criação e continuidade do acesso administrativo

- A primeira conta da Equipe Pertin é criada por um comando de configuração executado no ambiente do backend. O comando só cria a conta inicial quando o ambiente ainda não foi inicializado e envia o convite ao e-mail informado.
- Depois da configuração, qualquer conta da Equipe Pertin cria ou desativa contas da Equipe Pertin e de administrador do condomínio pelo backoffice. Essas operações ficam registradas na auditoria.
- O backend garante que permaneça ao menos uma conta ativa da Equipe Pertin. A verificação e a desativação ocorrem de forma atômica, inclusive quando duas contas da Equipe Pertin tentam desativar contas simultaneamente.

## Recuperação do acesso administrativo

- Se todas as contas da Equipe Pertin perderem acesso, um membro autorizado da equipe do Pertin executa o script de recuperação no banco do ambiente afetado para criar uma nova conta individual da Equipe Pertin. O procedimento pode ser usado mesmo quando as contas anteriores ainda estiverem ativas.
- O script cria a conta sem senha e envia o convite de definição de senha ao e-mail informado. Nenhuma senha passa pelo script, pelo código ou pela auditoria.
- O script grava a criação e seu registro de auditoria na mesma transação, com identificação do responsável, da conta criada, da data e do motivo da recuperação.

## Dependências no backend (somente referência)

Desde 22/12 o backend atende a essas necessidades ([guia de integração](https://github.com/EricksonMoura45/pertin-backend/blob/0fc13c9548a126b4770d06f9d2a0a7e254da5a3d/docs/backoffice-integration.md)); falta o provedor de e-mail. O registro abaixo é histórico.

Em `openapi/v1.json` (revisão `a32684d`), o backoffice criava contas de equipe com senha temporária exibida uma única vez, emitia nova senha temporária e não tinha convite nem redefinição por e-mail para a equipe. O backend também não tinha exclusão nem reativação de moradores pela equipe. O backend também não guardava a origem da exclusão. Essas necessidades estão registradas em [necessidades de integração](../../platforms/backoffice/implementation-artifacts/2026-12-19-decisoes-acesso-contas.md#necessidades-de-integração-com-o-backend) e dependem do responsável pelo backend.
