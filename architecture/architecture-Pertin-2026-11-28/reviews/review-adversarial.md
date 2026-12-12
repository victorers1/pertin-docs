# Reviewer Gate — lente adversarial

Data: 2026-12-12. Escopo: RDY-01 e adoção da base existente. Veredito atual: **PASS para a lente adversarial deste escopo; AA-01 fechado após verificação da correção**. O parecer inicial exigiu ajuste em AD-1, sem nova decisão de produto. Foram inspecionados a [arquitetura central](../ARCHITECTURE-SPINE.md) e os cinco documentos companheiros após o lint; a reverificação final limitou-se ao ajuste de AD-1/stack e aos dois contraexemplos originais.

Foi aplicada a lente: construir duas unidades um nível abaixo que cumpram literalmente todas as ADs e ainda possam resultar em dados compartilhados incompatíveis, propriedade duplicada ou caminhos conflitantes de alteração. Os exemplos abaixo são contraexemplos de projeto permitidos pela redação, não acusações de defeitos já implementados.

## AA-01 — A fronteira pública não define autoridade canônica nem restringe os reexports de tabelas (histórico; fechado)

**Severidade: média. Ação: estreitar AD-1.** AD-1 permite comunicação pelo `index.ts` e diz que cada módulo controla as gravações sob sua responsabilidade. Entretanto não estabelece um único proprietário para cada fato compartilhado, nem limita o uso dos objetos de tabela reexportados publicamente. A linha “Catálogo e publicação” do mapa combina catalog/CMS sem resolver essa fronteira. O contrato OpenAPI de AD-4 resolve a forma HTTP, não a propriedade dos fatos entre dois módulos.

### Par adversarial A — catálogo e publicação com dois nomes oficiais

- **Unidade A, evolução de catalog:** mantém o nome oficial do produto em seu agregado e o expõe no catálogo e para o PDV. Domínio puro, aplicação com portas, gravações privadas e HTTP gerado dos schemas.
- **Unidade B, evolução de CMS:** mantém um campo próprio de título publicado para o mesmo produto, editável pelo fluxo de publicação, e o trata como nome oficial do produto no app. A unidade modifica somente seus próprios dados e expõe seu próprio contrato público.
- **Conformidade literal:** A e B usam APIs públicas, possuem suas próprias gravações, autorizam e auditam operações no mesmo escopo, usam transações quando necessário e publicam schemas corretos para o que cada uma efetivamente devolve. Preservam AD-2 a AD-6. Nenhuma AD manda classificar o segundo título como projeção/snapshot ou encaminhar a alteração ao proprietário existente.
- **Incompatibilidade:** uma edição de título pode atualizar só uma autoridade. App e PDV exibem nomes diferentes para o mesmo fato do produto, embora ambos consumam contratos válidos. O problema é a duplicação da autoridade de escrita, não a existência legítima de uma projeção ou snapshot histórico.
- **Âncora na base adotada:** o produto e seu nome já pertencem ao schema de catalog; o CMS atual possui seus próprios conteúdos. Preservar essa propriedade evita que a centralização documental autorize implicitamente um segundo catálogo. Não é necessário decidir novas regras de publicação nesta revisão.

### Par adversarial B — leitura pública de tabela e leitura pública de negócio

- **Unidade A, catalog:** evolui a leitura autorizada do catálogo por seu serviço público, preservando suas regras de seleção e o contrato HTTP compatível.
- **Unidade B, consumidor de catálogo:** seu adaptador importa `productsTable` de `catalog/index.ts` e implementa uma leitura direta, com autorização e filtro de loja, reconstruindo o objeto do produto por conta própria. Não acessa repositório privado e não grava dados de catalog.
- **Conformidade literal:** a importação passa pela API pública exigida por AD-1; as camadas permanecem corretas, o consumidor usa os próprios casos de uso, AD-2 é aplicado e a leitura não interfere em AD-3. Os schemas HTTP de ambos podem estar corretos e permanecer compatíveis. AD-4 não exige que toda leitura interna passe pela semântica do proprietário.
- **Incompatibilidade:** o consumidor fica acoplado à representação persistida e pode divergir das regras da leitura de negócio, mesmo quando a versão HTTP continua compatível. A existência do schema compartilhado não estabelece a mesma semântica para a reconstrução local.
- **Âncora na base adotada:** [identity/index.ts](https://github.com/EricksonMoura45/pertin-backend/blob/a32684dbc241940e8403c4141d23ee9d0cbd96bb/src/modules/identity/index.ts) já restringe seus reexports de tabelas à declaração de FKs e proíbe consultas diretas por outros módulos; [catalog/index.ts](https://github.com/EricksonMoura45/pertin-backend/blob/a32684dbc241940e8403c4141d23ee9d0cbd96bb/src/modules/catalog/index.ts) remete à mesma restrição. A AD deve incorporar essa restrição adotada, em vez de deixar “API pública” significar permissão geral de acesso ao banco de outro módulo.

### Fechamento recomendado

Adicionar a AD-1 uma regra equivalente a:

> Cada entidade ou fato de negócio compartilhado tem um único módulo proprietário e contrato canônico. Novos módulos preservam a propriedade já estabelecida pelos schemas e serviços da base adotada; mudanças de propriedade exigem reconciliação explícita. Os demais módulos consultam ou solicitam alterações pela API de negócio do proprietário. Reexports de tabelas destinados a FKs não autorizam consultas ou mutações diretas. Projeções e snapshots são identificados como derivados, com fonte e regra de atualização explícitas; não constituem um segundo caminho independente de escrita do mesmo fato.

Não é necessário criar um inventário completo de entidades na arquitetura central. A AD fixa a obrigação; a propriedade detalhada e os contratos continuam no código e nos documentos de cada módulo. Na primeira história que criar uma nova fronteira, a revisão deve verificar o proprietário e as projeções envolvidas.

## Ataques que não produziram novo achado no escopo

| Ataque | Por que não constitui novo buraco nesta revisão |
| --- | --- |
| Dois módulos confirmarem transações independentes em um fluxo que exige atomicidade | A redação atual de AD-3 exige portas vinculadas ao mesmo contexto e proíbe o commit independente. As assinaturas para futuros fluxos financeiros estão explicitamente em Deferred. |
| Cliente assumir suporte a uma função apenas porque seu SDK contém a chamada | AD-4 agora condiciona a ativação ao anúncio de capacidade em produção e mantém a função desativada sem o anúncio. O mecanismo ainda precisa ser implementado, sem reabrir a política de produto. |
| Carteira adotar `*Cents` numérico e outro módulo adotar `MoneyDto` sem reconciliação | A convenção vigente e a divergência estão explícitas. A reconciliação é condição anterior à conclusão das histórias financeiras afetadas; não é uma permissão de coexistência indefinida. |
| Confundir privilégios DML por tabela com isolamento entre lojas | AD-2 exige autorização vigente, escopo por operação, FKs compostas e testes reais; a stack afirma que grants não filtram linhas. |
| Provedor simulado comprovar confirmação de pagamento de produção | A stack identifica o fake e os módulos ainda a implementar; Deferred exige contratos e homologação para aceite. |
| Interpretar suporte a contêiner/MySQL ou configuração de CA como AWS aprovado | Hospedagem distingue decisão histórica, proposta e recursos observados. A resposta do usuário continua necessária; nenhuma escolha cloud foi feita nesta revisão. |
| Interpretar as variantes futuras Android como novo escopo V1 | A arquitetura explicita origem da diretriz, caráter futuro das variantes e ausência de nova entrega V1. |

## Condição para fechar o gate

Reforçar AD-1 para excluir os dois pares acima e verificar a redação resultante. O achado exige uma restrição de arquitetura coerente com a base adotada, sem mudar código, requisitos funcionais, contrato monetário ou provedor cloud. Após esse ajuste, não foi encontrado outro contraexemplo acionável dentro do escopo RDY-01 e dos limites explícitos de Deferred. Esse resultado não substitui o readiness integrado da V1.

## Verificação de fechamento — 2026-12-12

Foi conferida a redação atual de AD-1 na [arquitetura central](../ARCHITECTURE-SPINE.md) e da seção Organização interna do backend na [stack](../stack-tecnica.md). Ambas agora exigem proprietário canônico único por fato, leitura/alteração pela API de negócio do proprietário, reexports de tabelas restritos a FKs e projeções/snapshots explicitamente derivados.

| Contraexemplo original | Resultado após a correção |
| --- | --- |
| Par A: catalog e CMS mantêm dois nomes oficiais independentes para o mesmo produto | Não cumpre mais AD-1: o segundo nome não pode constituir autoridade independente para o mesmo fato. Uma projeção ou um snapshot continua permitido como derivado, sem substituir a autoridade original. A alteração do fato deve passar pelo proprietário. |
| Par B: consumidor consulta `productsTable` reexportado e reconstrói uma leitura de negócio independente | Não cumpre mais AD-1: a regra proíbe expressamente consultas e gravações diretas por consumidores de tabelas reexportadas para FKs e exige a API de negócio do proprietário. A passagem pelo `index.ts` deixou de ser permissão suficiente. |

**AA-01 fechado.** A correção exclui os dois pares sem alterar regra funcional, contrato monetário, implementação ou destino cloud. O texto original do achado foi preservado acima como histórico. Não há pendência adversarial restante desses contraexemplos; o PASS é restrito ao Reviewer Gate de RDY-01 e não concede prontidão integrada à V1 nem encerra os itens de Deferred.
