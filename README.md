# Planejamento compartilhado do Pertin

Este repositório é a fonte oficial dos artefatos de planejamento do produto Pertin. Android, PDV e backoffice compartilham requisitos, regras de negócio, arquitetura e épicos. Cada aplicação inclui este repositório como submódulo em `_bmad-output/planning-artifacts`.

O [design system](design-system/README.md) também é compartilhado: diretrizes, especificações de componentes e tokens de referência. Imagens, ícones SVG, fontes, folhas de estilo, bundles e protótipos executáveis ficam em cada aplicação que os utiliza. O pacote Android permanece integralmente no repositório Android; o backoffice manterá seus próprios assets. Os builds não devem depender de assets deste submódulo. As convenções Android do pacote precisam de adaptação explícita para a web.

## Fontes oficiais

- [PRD](prds/prd-Pertin-2026-10-28/prd.md) e [complemento](prds/prd-Pertin-2026-10-28/addendum.md).
- [Stack técnica](architecture/architecture-Pertin-2026-11-28/stack-tecnica.md), [acesso ao backoffice](architecture/architecture-Pertin-2026-11-28/acesso-backoffice.md), [carrinho do PDV](architecture/architecture-Pertin-2026-11-28/carrinho-pdv.md), [hospedagem](architecture/architecture-Pertin-2026-11-28/hospedagem.md) e [monitoramento](architecture/architecture-Pertin-2026-11-28/monitoramento.md).
- [Épicos e histórias integrados](epics.md).
- [Pesquisa de integrações](research/technical-integracoes-v1-2026-12-01/research.md).
- [Experiência Android](ux-designs/ux-Pertin-2026-11-05/EXPERIENCE.md) e [design Android](ux-designs/ux-Pertin-2026-11-05/DESIGN.md), preservados como referência para o produto. Não representam uma UX web já definida.

## Compartilhado e específico de cada aplicação

Neste repositório ficam requisitos, decisões compartilhadas, épicos integrados e referências de experiência. Complementos de planejamento específicos podem ser organizados em `platforms/android/` e `platforms/backoffice/`, preservando os identificadores FR e E existentes. Mudanças de regra de negócio devem atualizar a fonte oficial, sem criar PRDs concorrentes.

A instalação BMAD (`_bmad/` e skills), o código, o acompanhamento de sprint, as histórias de implementação e as evidências de testes ficam no repositório de cada aplicação. Saídas de implementação usam `_bmad-output/implementation-artifacts`. Não copie o estado de sprint entre aplicações. Uma história integrada só está concluída quando há evidência das partes e integrações aplicáveis.

## Primeiro clone

Cada desenvolvedor precisa de acesso ao repositório da aplicação e a `victorers1/pertin-docs`. Exemplos:

```bash
git clone --recurse-submodules git@github.com:victorers1/pertin-android.git app
git clone --recurse-submodules git@github.com:victorers1/pertin-backoffice.git backoffice
```

Em um clone já existente, execute na raiz da aplicação:

```bash
git submodule update --init --recursive
```

## Receber a revisão registrada pela aplicação

Na raiz de cada aplicação:

```bash
git pull --ff-only
git submodule update --init --recursive
git submodule status
```

O submódulo fica em um commit fixo, normalmente com HEAD destacado. Esse estado é esperado para consulta. `git submodule update` recebe a revisão registrada pela aplicação, não necessariamente a mais recente de `main` da documentação. Preserve alterações locais antes de atualizar.

## Alterar os artefatos

Preferencialmente use um clone próprio de `pertin-docs`. Também é possível trabalhar no submódulo, criando uma branch antes de editar:

```bash
git -C _bmad-output/planning-artifacts switch -c docs/ajuste-prd
```

Faça commit e push da branch no repositório de documentação e abra um pull request para `main`. Alterações que afetam Android e web devem ser revisadas pelos responsáveis das duas aplicações. O push da aplicação não publica os commits do submódulo.

## Adotar uma revisão aprovada

Depois do merge do pull request de documentação, em cada aplicação:

```bash
git -C _bmad-output/planning-artifacts fetch origin
git -C _bmad-output/planning-artifacts checkout --detach origin/main
git add _bmad-output/planning-artifacts
git commit -m "docs: atualiza revisão do planejamento Pertin"
git push
```

Para ambos usarem exatamente a mesma revisão, anote o SHA aprovado e use esse SHA no `checkout --detach` dos dois projetos, em vez de `origin/main`. Confira com:

```bash
git -C _bmad-output/planning-artifacts rev-parse HEAD
```

Publique primeiro o commit da documentação e depois os commits das aplicações que o referenciam. Nunca registre em uma aplicação um commit de documentação que só existe localmente.

## Uso com BMAD

Abra a conversa na aplicação em que vai trabalhar e carregue os documentos compartilhados relevantes antes de executar o workflow. Configure `planning_artifacts` como `{project-root}/_bmad-output/planning-artifacts` e `implementation_artifacts` como `{project-root}/_bmad-output/implementation-artifacts` na instalação BMAD de cada aplicação. O backoffice precisa instalar o BMAD separadamente; este submódulo contém os artefatos, não os workflows.

O BMAD pode editar o submódulo ao alterar planejamento: crie antes uma branch de documentação e publique as alterações pelo fluxo acima. O PRD final prevalece conforme a decisão registrada nos épicos. Preserve decisões confirmadas e sinalize inconsistências ou pendências sem tratá-las como implementação concluída.

## Futuro repositório do backend

O backend também deve incluir este repositório como submódulo em `_bmad-output/planning-artifacts`, mantendo instalação BMAD e acompanhamento de implementação próprios. Ele pode estar na conta de qualquer membro da equipe: é necessário conceder aos desenvolvedores e ao CI acesso ao repositório de documentação. O proprietário do backend não precisa ser o proprietário de `pertin-docs`.

Na raiz do futuro repositório, com o caminho de destino vazio:

```bash
git submodule add --name pertin-docs git@github.com:victorers1/pertin-docs.git _bmad-output/planning-artifacts
git add .gitmodules _bmad-output/planning-artifacts
git commit -m "docs: vincula planejamento compartilhado do Pertin"
```

A especificação OpenAPI e seus artefatos versionados continuam sob responsabilidade do backend, conforme a arquitetura. O planejamento compartilhado referencia esses contratos; os clientes fixam a revisão usada. Complementos de planejamento do backend podem usar `platforms/backend/`.

## CI e repositório privado

Pipelines que precisam consultar o planejamento devem fazer checkout dos submódulos. Em GitHub Actions, `submodules: recursive` no checkout precisa de uma credencial com leitura também neste repositório privado; o token padrão do repositório da aplicação pode não ter esse acesso. Configure a credencial nos secrets, sem versioná-la. Jobs que não precisam da documentação podem dispensar seu checkout.

## Origem da migração

Os artefatos foram extraídos de `victorers1/market`, a partir da árvore de trabalho de 2026-12-03, cujo HEAD era `d72194a90219550e5643733a90dbea4fdca5f1a8`. A extração inclui as alterações locais do PRD, do complemento e dos épicos, além da pesquisa ainda não versionada. Arquivos `.memlog.md` foram preservados. O histórico anterior continua no repositório Android.

Referências a testes Android apontam para aquele commit do repositório Android. As diretrizes e os tokens de referência do design system foram extraídos de `Pertin - Design System/` para `design-system/`, neste repositório. O pacote completo e os assets utilizados pelo Android permanecem no repositório Android, com o caminho original de empacotamento. Mudanças de tokens aprovadas precisam ser aplicadas e validadas em cada plataforma; a inclusão do submódulo não atualiza automaticamente os temas e assets das aplicações. A referência antiga ao inventário `pertin-inventario-impacto-android.md` não tinha arquivo correspondente na origem e foi registrada como indisponível na documentação de experiência.
