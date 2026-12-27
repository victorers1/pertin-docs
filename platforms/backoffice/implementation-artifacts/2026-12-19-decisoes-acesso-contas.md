# Decisões de acesso e contas — Backoffice

- **Data:** 19/12/2026
- **Origem:** revisão do [design do backoffice](https://claude.ai/artifact/N4SDjQA2SCUVBtfRwYFwm6) contra o [PRD](https://en.wikipedia.org/wiki/Product_requirements_document), a arquitetura e o design system. O responsável pelo produto resolveu os conflitos encontrados.
- **Nomenclatura (19/12):** a documentação adota os nomes do design: **Equipe Pertin** (administração geral do sistema) e **administrador do condomínio** (uma unidade). Os termos "Admin" e "Operador" usados antes não valem mais.
- **Segunda rodada (19/12):** o responsável respondeu às decisões novas e às pendências. Está registrada nas seções "Segunda rodada" e "Decisões ainda abertas".
- **Documentos atualizados:** [PRD](../../../prds/prd-Pertin-2026-10-28/prd.md) (FR-4.0.1, 4.0.3, 4.0.4, 4.0.9, 4.1.1, 4.7.1, 4.7.3, novos FR-4.9.1 e FR-4.9.2, e glossário), [acesso ao backoffice](../../../architecture/architecture-Pertin-2026-11-28/acesso-backoffice.md) e [épicos](../../../epics.md) (E1.4 a E1.7, E8.2 e BO-02).

## Decisões

| Tema | Antes | Decisão |
| --- | --- | --- |
| Login e senha | A equipe fornecia senha temporária e a pessoa a trocava no primeiro acesso. | Sem senha temporária. Convite por e-mail para a pessoa definir a própria senha e "Esqueci minha senha" por link, como no design. |
| Sugestões | Ordem cronológica de recebimento ([FIFO](https://pt.wikipedia.org/wiki/FIFO)) e situações do [PRD](https://en.wikipedia.org/wiki/Product_requirements_document). | Não atendidas primeiro, como no design. Situações: Nova, Em análise, Adicionada e Descartada. |
| Exclusão de moradores | Só o morador exclui a própria conta. | O morador continua podendo. A Equipe Pertin e o administrador do condomínio também excluem e reativam contas. |
| [CPF](https://pt.wikipedia.org/wiki/Cadastro_de_Pessoas_Físicas) | O modal do design mostrava o CPF completo. | Todas as telas mostram o CPF mascarado, no app e no backoffice. |
| Contas do backoffice | Um único perfil de administrador interno e um responsável por loja. | Dois tipos: **Equipe Pertin** (administração geral do sistema: desenvolvimento, direção e donos; não pertence a um condomínio) e **Administrador do condomínio** (uma única unidade). |

## Premissas adotadas

Estas premissas foram deduzidas do design e não foram ditas explicitamente. Corrija o que não valer.

1. As situações das sugestões seguem o design: Nova (recebida), Em análise, Adicionada (aceita) e Descartada (recusada).
2. A ordem das sugestões vale também para os avisos de falta, porque o FR-4.7.3 trata os dois juntos.
3. Os nomes dos tipos de conta são os do design: **Equipe Pertin** e **administrador do condomínio**.
4. A **conta da Equipe Pertin** também usa convite e redefinição por link. O comando e o script de recuperação da primeira conta da Equipe Pertin criam a conta sem senha e enviam o convite.
5. Equipe Pertin e administrador do condomínio com permissão excluem **e reativam** moradores (decidido na segunda rodada).
6. A exclusão feita pela equipe desativa a conta na hora, tira o acesso do morador e mantém os 15 dias até apagar os dados. Nesse prazo, só a equipe pode reativar. Se a intenção era apagar imediatamente, sem reativação, precisa ser dito.
7. O administrador do condomínio mantém o perfil padrão do design (moradores, estoque só leitura com pedido de produto ou reposição, sugestões só leitura), mas as permissões continuam por ação e acertadas por contrato (FR-4.0.9).

## Perfil padrão do administrador do condomínio (design)

O quadro está em [acesso ao backoffice](../../../architecture/architecture-Pertin-2026-11-28/acesso-backoffice.md#perfil-padrão-do-administrador-do-condomínio).

## Ajustes pedidos ao design (BO-02)

Ficam registrados aqui e não alteram `pertin-design`. Só o designer muda o artefato.

1. **[CPF](https://pt.wikipedia.org/wiki/Cadastro_de_Pessoas_Físicas) mascarado em todas as telas.** Remover o CPF completo dos modais de analisar, recusar, aprovar recusado, reativar e excluir morador (U-05 a U-11, C-06, C-07 e C-12). O campo só aparece por inteiro enquanto o CPF é digitado no cadastro.
2. **Menu "Usuários" da equipe.** Renomear para "Contas", com abas ou filtro por tipo. Hoje ele só lista administradores de condomínio. A lista, o convite e a edição devem cobrir **Administradores do condomínio e contas da Equipe Pertin**, com a unidade obrigatória apenas para o administrador do condomínio.
3. **Contas da Equipe Pertin.** Desenhar a criação, o convite pendente, a desativação e a remoção de contas da Equipe Pertin, com o aviso de que a última conta ativa da Equipe Pertin não pode ser desativado.
4. **Vínculo de unidade.** O design já prevê uma unidade por usuário, que é a regra do administrador do condomínio. Sem ajuste.
5. **Permissões por ação.** Mostrar na edição do administrador do condomínio as permissões independentes do FR-4.0.9 (compras, relatos, edição e atribuição de compras, [PDVs](https://en.wikipedia.org/wiki/Point_of_sale)). O design mostra só o perfil padrão.
6. **Exclusão e reativação.** Acrescentar o registro do responsável nos modais. Equipe Pertin e administrador do condomínio (com permissão) excluem e reativam. O aviso de `Desativado` não deve dizer que o morador "pode desistir entrando no app" quando a exclusão foi feita pela equipe; só vale para a exclusão pedida pelo morador.
7. **Tema escuro e tokens.** Trocar `#FFFFFF`, `#F4F1E9`, `#D9E4D2` e os primitivos `--bege` e `--verde-pertin` por tokens semânticos. O tema escuro é obrigatório.
8. **Alvos de toque.** Menu lateral com 44 px, botão de olho e paginação com 40 px. Registrar a medida adotada para a web no design system.
9. **Consistência interna.** A nota do artefato diz 10 linhas por página, e o título de `U-01` diz 15.
10. **Sugestões sem tipo.** Remover o rótulo "Administração ·" e o texto "marcado como da administração". Uma solicitação do administrador do condomínio é só uma sugestão (mostra a unidade, não o tipo).
11. **Rótulo do Totem.** O texto "O morador também compra no totem, informando o CPF" parece dizer que a chave liga o CPF. Trocar por algo como "Esta loja tem totem de autoatendimento".
12. **Limiar de estoque.** Manter 5 como limiar único (Últimas unidades: 1 a 5), igual ao FR-4.1.1.
13. **Cadastro de morador pelo administrador do condomínio.** O administrador do condomínio também cadastra moradores já aprovados; a unidade fica travada na dele. Trocar o condomínio de um morador existente é só da Equipe Pertin.
14. **Painel Início.** Marcar as medidas como dados fictícios até o backend entregar os relatórios (FR-4.9.1) e acrescentar o estado de carga, erro e vazio.
15. **Telas ausentes.** Auditoria visível, avisos de falta de produto, [FAQ](https://pt.wikipedia.org/wiki/FAQ) e white-label por condomínio, compras, relatos e PDVs ainda não têm tela.

## Necessidades de integração com o backend

O backend é mantido por outro desenvolvedor. Estas são pendências a alinhar com ele, sem alterar `pertin-backend`. A revisão consultada é `a32684d` de `openapi/v1.json`.

| Necessidade | Situação atual |
| --- | --- |
| Convite por e-mail para contas de equipe (Equipe Pertin e administrador do condomínio), com reenvio. | `POST backoffice/admin/staff` cria a conta **com senha temporária** exibida uma vez. |
| Redefinição de senha da equipe por link. | Só existe `POST backoffice/admin/staff/{userId}/temporary-password`. |
| Estado "Convite enviado" e remoção de acesso. | Há apenas `deactivate` e `reactivate`. |
| Excluir e reativar moradores pela equipe, com carência de 15 dias. | Há apenas aprovar e rejeitar moradores. A exclusão existe só no app. |
| Login separado para Equipe Pertin e administrador do condomínio, com o mesmo erro genérico. | A decidir. |
| [CPF](https://pt.wikipedia.org/wiki/Cadastro_de_Pessoas_Físicas) sempre mascarado nas respostas do backoffice. | A conferir. O app recebe `cpfMasked`. |
| Ordem das sugestões (não atendidas primeiro) e as situações Nova, Em análise, Adicionada e Descartada. | A conferir em `PATCH backoffice/stores/{storeId}/suggestions/{id}`. |
| Origem da exclusão (morador ou equipe). Quando a equipe exclui, o login do morador é recusado como conta indisponível (sem oferecer cancelar) e o cancelamento é recusado. | Não existe. Hoje o backend permite o cancelamento em qualquer exclusão. |
| Limiar de estoque baixo igual a 5. | O padrão do backend era 3 por oferta. Alterado para 5 no código local do backend a pedido do responsável pelo produto (sem commit); precisa ser revisado pelo responsável do backend. |
| Relatórios do painel de Início (vendas, compras, ticket médio, moradores que compraram, vendas por dia, app × totem, recargas, Pix, vendas por unidade, estoque para repor e contagens de atenção), com escopo por unidade e variação contra o período anterior. | Os relatórios do backoffice existentes precisam ser comparados com a lista. Não confirmado. |
| Administrador do condomínio cadastra moradores aprovados e exclui e reativa contas. | Só há aprovar e rejeitar moradores. |
| Atributo "tem totem" por unidade. | A conferir. |
| Ambientes DEV, HOMOLOG e PROD isolados, com os dois logins por ambiente. | A cargo da hospedagem e do backend. |

## Segunda rodada (19/12)

| Tema | Decisão |
| --- | --- |
| Equipe Pertin | Administração geral do sistema (desenvolvimento, direção e donos). Não pertence a um condomínio. |
| Administrador do condomínio | Opera uma única unidade. |
| Troca de condomínio | Só a Equipe Pertin troca o condomínio de um morador. |
| Cadastro de morador aprovado | Equipe Pertin e administrador do condomínio cadastram. |
| Excluir e reativar moradores | Equipe Pertin e administrador do condomínio (com permissão) fazem as duas ações. |
| Exclusão feita pela equipe | Definitiva para o morador: ele perde o acesso ao app e não pode revertê-la. O morador só reverte a exclusão que ele mesmo iniciou. Só a equipe reativa. Exige a origem da exclusão no backend; o app não muda. |
| Logins e ambientes | Dois logins em [URLs](https://pt.wikipedia.org/wiki/URL) separadas. DEV, HOMOLOG e PROD nunca se misturam. |
| Totem por unidade | É o atributo "a loja tem totem" e não liga nem desliga o [CPF](https://pt.wikipedia.org/wiki/Cadastro_de_Pessoas_Físicas). Sem conflito com o RDY-03. |
| Tipos de sugestão | Não existem, nem prioridades. A solicitação do administrador do condomínio é uma sugestão comum. |
| Limiar de estoque | Últimas unidades de 1 a 5 (0 é Esgotado). Registrado no FR-4.1.1. |
| Painel de Início | Documentado no FR-4.9.1. Os dados virão do backend, quando ele estiver pronto. |

## Impacto no app Android

Nenhuma mudança. Quando a equipe exclui uma conta, o morador deixa de ter acesso ao app, e o backend recusa o login. O app só oferece cancelar a exclusão que o morador iniciou.

## Notificações e tutorial (RDY-09)

- O tutorial segue a ordem do design: uma vez, depois do primeiro login e antes da Home.
- A notificação tem tipos (`PURCHASE`, `CATALOG`, `STORE`), visíveis ao morador pelo ícone do cartão. Decisão revertida: o responsável havia dito que os tipos eram internos e voltou atrás ao ver os ícones.
- As notificações nascem de gatilhos automáticos do backend. Exemplo: um pedido de sugestão passa para Adicionada e o backend avisa os moradores relacionados a ele ("Chegou o que você sugeriu").
- Manutenção: o backend é considerado sempre disponível; não há mensagem de manutenção por ora.

## Decisões ainda abertas

- **Endereços dos logins.** Só os nomes exatos (por exemplo, um prefixo por tipo de conta e um sufixo por ambiente) dependem do domínio e da hospedagem.
- **Exclusão feita pela equipe.** A premissa 6 mantém os 15 dias com reativação pela equipe. Confirmar.
- **Definição dos indicadores do painel.** Fechar com o backend (por exemplo, "Pagas com Pix" e "Moradores que compraram").
