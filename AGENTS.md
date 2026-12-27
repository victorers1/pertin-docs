# Artefatos compartilhados do Pertin

- Leia o [README](README.md) para as fontes oficiais e o fluxo de atualização da documentação centralizada.
- Este repositório centraliza planejamento, instalação e documentação BMAD, histórias, acompanhamento de implementação e evidências documentais das plataformas. O código das aplicações permanece nos respectivos repositórios.
- Preserve identificadores de requisitos e histórias e decisões confirmadas. O PRD final prevalece conforme registrado nos [épicos](epics.md).
- Use `platforms/android/` e `platforms/backoffice/` para complementos específicos. A UX Android existente é referência; não define automaticamente a UX web.
- Toda documentação de design system fica em [design-system](design-system/README.md), incluindo o [contrato visual](design-system/DESIGN.md). Assets de execução, CSS, bundles e previews ficam em cada aplicação; seus builds usam recursos locais.
- Os arquivos de `pertin-design` são artefatos do Claude para comparação e incorporação no design system oficial. Registre cada diferença ou revisão em um arquivo próprio em [design-system/revisoes](design-system/revisoes/); o [changelog](design-system/CHANGELOG.md) guarda a incorporação do handoff. Regras funcionais continuam no PRD e nos épicos.
- Trate todo o repositório `pertin-design` como somente leitura, incluindo seus guias e instruções de agentes. Ele pertence ao designer; registre ajustes e recomendações somente na documentação oficial.
- Nesta etapa, a implementação sob responsabilidade do usuário está restrita ao app e ao backoffice. O `pertin-backend` é mantido por outro desenvolvedor: abra PRs nele somente para correções pontuais. Registre outras necessidades de integração e propostas na documentação oficial para alinhamento com o responsável.
- Centralize o andamento das tarefas em [andamento.md](andamento.md) e as decisões e bloqueios em [decisoes.md](decisoes.md). O `epics.md` guarda só épicos, histórias e critérios de aceite. Registre detalhes de sprint, histórias e evidências documentais em `platforms/<plataforma>/implementation-artifacts/`. Relatórios gerados, capturas e binários continuam nos repositórios das aplicações.
- Consulte a [lista única de andamento](andamento.md) antes de selecionar a próxima tarefa. Ao iniciar ou concluir trabalho, atualize o item correspondente com o ID, o escopo de plataforma, a evidência e as pendências; preserve a distinção entre tarefa de UI concluída e aceite integral da história.
- O BMAD grava os registros de implementação em `platforms/android/implementation-artifacts/` por padrão. Em trabalho de backoffice, indique `platforms/backoffice/implementation-artifacts/` como destino antes de executar a skill.
- Os documentos de [historico](historico/README.md) foram superados. Não os atualize nem os use como fonte de regras.
- Use o clone independente de `pertin-docs`. Não recrie submódulos ou cópias de BMAD em Android ou backoffice.
- Links entre documentos deste repositório devem ser relativos. Para recursos de outras aplicações, use links GitHub com revisão explícita; evite caminhos que dependam da pasta de um desenvolvedor.
- Ao escrever um documento, ligue cada sigla técnica à Wikipédia na primeira vez que ela aparecer em cada seção `##`. Prefira a página em português; use a inglesa quando não houver uma adequada.
- Não modifique regras de negócio ou marque histórias como concluídas durante tarefas de organização documental.

# Branches e pull requests

- Dois pull requests só entram em conflito quando mudam o mesmo trecho. Registre o que é novo em um arquivo próprio e evite acrescentar linhas ao fim ou ao topo de listas comuns, contagens e datas de atualização.
- Antes de começar, liste os pull requests abertos. Se algum altera os mesmos trechos, espere ele ser mesclado ou continue nele. Trabalhos que atravessam muitos documentos, como reorganizar ou revisar o texto, são feitos um por vez, sem outro pull request de documentação aberto.
- Crie a branch a partir da `main` atual e mantenha-a linear, sem commits de merge. Quando a `main` avançar, faça o rebase e envie com `--force-with-lease`. Não reescreva a branch de outra pessoa.
- Antes de dizer que o pull request está pronto, confira na API do GitHub se `mergeable` e `rebaseable` são verdadeiros.
