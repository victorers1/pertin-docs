# BO-01 — Telas da PoC TanStack

> Substituída em 2026-12-19 pela [BO-03](2026-12-19-telas-backoffice-tres-frameworks.md): este código saiu das PoCs. O registro abaixo fica como histórico.

Data: 2026-12-13. Estado: concluída no escopo de interface e demonstração local. Solicitação: completar o aplicativo de backoffice na PoC existente em TanStack Start, tomando as decisões de implementação sem consultas adicionais.

## Entrega

Foram adicionadas 14 rotas às dez existentes de conta e administração:

| Área | Rotas |
| --- | --- |
| Visão da operação | `/visao-geral` |
| Moradores e visitas | `/moradores`, `/visitas` |
| Produtos e financeiro | `/catalogo`, `/compras`, `/carteira` |
| Equipamentos e serviços | `/pdvs`, `/monitoramento` |
| Atendimento | `/atendimento`, `/sugestoes`, `/incidentes` |
| Conteúdo | `/conteudo`, `/notificacoes`, `/faq` |

Há navegação lateral por grupo, seletor de loja compartilhado, buscas, filtros, estados vazios, detalhes e formulários em diálogos com foco contido e fechamento por Escape. A composição usa marca e fontes locais, cores verde/lima/bege, tabelas para operação e adaptação a celular. Catálogo inclui ilustrações vetoriais locais, sem depender de imagens remotas.

Ações demonstráveis: aprovar/rejeitar cadastro; editar produtos e estoque em rascunho e publicar; consultar compra, preservar itens e total, atribuir por CPF fictício com motivo e obter comprovante demonstrativo; acompanhar carteira e simular recarga; registrar visitas; gerar/resgatar/revogar ativação de PDV; responder relatos; agrupar sugestões; concluir incidente por revisão humana; salvar/publicar conteúdo, avisos e FAQ com histórico.

Os campos monetários apresentam reais ao administrador do condomínio; os registros internos preservam centavos inteiros. RDY-02 e RDY-03 são respeitados: estoque é exibido e a identificação no totem usa o CPF informado, separada da confirmação financeira.

## Decisões de implementação

- Ampliação somente de TanStack. Next.js e React Router preservam o escopo anterior; o pacote visual compartilhado recebe opções de navegação, loja e destino inicial, com o comportamento antigo como padrão para as demais PoCs.
- A autenticação, a equipe e suas permissões continuam usando Redux Toolkit e a API simulada existente. Os novos registros operacionais ficam no navegador, separados por usuário e loja, sem armazenar credenciais ou tokens nesse mecanismo.
- Trocar loja ou conta remonta o conteúdo, descartando formulário, seleção e modal temporários antes de carregar o novo escopo.
- Aprovação de moradores é exclusiva de administrador nesta demonstração. Consulta, atendimento, conteúdo e PDVs usam as permissões já disponíveis. Registro manual de visita usa a permissão de atendimento. Essas convenções locais precisam de contratos próprios na integração real.
- Auditoria administrativa permanece na API simulada. As ações de revisão, atribuição e publicação registram seus históricos locais nos respectivos detalhes; não existe agregação de toda a atividade operacional no endpoint de auditoria.
- `npm run dev:tanstack` e a tarefa **Pertin: TanStack completo** iniciam apenas os dois processos necessários, nas portas 4100 e 4101.

## Validação necessária

- Build de produção de TanStack e checagem TypeScript aprovados.
- Navegador: login administrativo e renderização das 14 novas áreas, sem erros JavaScript.
- Aprovação de morador preservada após recarregar; troca de loja descarta edição temporária; catálogo em janela de 390 px sem transbordamento horizontal.
- Inspeção visual da visão geral desktop e do catálogo móvel. Capturas locais ignoradas pelo Git em `.local/previews/` no repositório web.
- Um seletor da conferência foi corrigido para o texto real do botão **Aprovar morador**; somente a etapa restante foi repetida. Não foram executadas as suítes dos três frameworks nem uma matriz de aparelhos/temas.

## Limites e andamento

Os dados são fictícios. Publicar aviso não envia comunicação externa; recarga não cobra valores; PDV não emite credencial real; visitas não acionam a porta; monitoramento não consulta infraestrutura. Não foram implementados gateway real, e-mail, controladora, câmeras, página externa de status ou backend de produção.

Esta entrega não encerra histórias integradas E1–E9 nem reexecuta o gate de [readiness](2026-12-12-prontidao-de-implementacao.md). As decisões RDY-04 a RDY-11 e hospedagem continuam com seus estados anteriores. O acompanhamento está centralizado nos [épicos](../andamento.md#tarefas-do-backoffice).
