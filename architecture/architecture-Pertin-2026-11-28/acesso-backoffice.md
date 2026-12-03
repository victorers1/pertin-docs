# Acesso de operadores ao backoffice

- A equipe do Pertin provisiona contas individuais, fornece login e senha inicial e administra os vínculos com lojas e permissões. A composição dos papéis é acordada com cada cliente na contratação.
- A identidade autenticada do operador, a loja do recurso e a permissão da ação são verificadas pelo backend. Consultas e listagens retornam somente recursos das lojas autorizadas. A interface usa as permissões para apresentar as ações disponíveis.
- Consultar compras, tratar relatos, editar dados de compras, atribuir compras e administrar a ativação e revogação de PDVs têm permissões próprias. Os papéis agrupam permissões conforme a operação acordada para o cliente.
- A credencial individual do tablet é emitida no fluxo de ativação e autoriza operações de PDV na loja vinculada. A conta do operador identifica a pessoa responsável pelas ações no backoffice.
- O backend autoriza cada requisição com os vínculos por loja e as permissões vigentes. Após uma alteração, a próxima requisição usa as novas permissões, inclusive com uma sessão aberta ou um token emitido antes da mudança.

## Senha e sessões

- A senha temporária emitida no provisionamento ou na recuperação permite concluir a troca de senha. O operador ganha acesso às funções do backoffice após concluir a troca.
- Ao redefinir a senha ou desativar a conta, o backend invalida as sessões anteriores e impede sua renovação. Requisições com tokens emitidos antes da revogação também são rejeitadas, mesmo durante a validade nominal do token.

## Administração interna

- Existe um único perfil de administrador interno, exclusivo da equipe do Pertin. Todos os administradores têm as mesmas permissões administrativas e operacionais em todas as lojas. A autorização por loja e por ação continua aplicável aos operadores.
- O backend aplica também aos administradores as regras de integridade e auditoria de cada operação, incluindo a imutabilidade dos produtos, das quantidades, dos preços unitários e do total da compra finalizada.

- A área administrativa integra o mesmo backoffice. O backend concede acesso às operações de provisionamento, desativação, emissão de senha temporária e gestão de lojas e permissões somente a membros autorizados da equipe do Pertin.
- Cada operação registra o administrador responsável, a conta afetada, a data e, quando aplicável, os valores anteriores e novos de vínculos, permissões e estado da conta. A auditoria da emissão registra a ação e preserva o sigilo da senha temporária.

## Criação e continuidade do acesso administrativo

- O primeiro administrador é criado por um comando de configuração executado no ambiente do backend. O procedimento de configuração só cria a conta inicial quando o ambiente ainda não foi inicializado.
- Após a configuração, qualquer administrador pode criar ou desativar contas administrativas pelo backoffice. Essas operações ficam registradas na auditoria.
- O backend garante que permaneça ao menos um administrador ativo. A verificação e a desativação ocorrem de forma atômica, inclusive quando dois administradores tentam desativar contas simultaneamente.

## Recuperação do acesso administrativo

- Se todos os administradores perderem acesso, um membro autorizado da equipe do Pertin executa o script de recuperação no banco do ambiente afetado para criar uma nova conta administrativa individual. O procedimento pode ser usado mesmo quando as contas anteriores ainda estiverem ativas.
- A conta segue as regras normais de autenticação. A senha temporária usa o formato de hash aceito pelo backend, fica fora do código e da auditoria e deve ser trocada no primeiro acesso.
- O script grava a criação e seu registro de auditoria na mesma transação, com identificação do responsável, da conta criada, da data e do motivo da recuperação.
