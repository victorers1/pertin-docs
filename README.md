# Pertin Docs

Repositório oficial de toda documentação BMAD do Pertin: requisitos, arquitetura, [UX](https://pt.wikipedia.org/wiki/Experiência_do_usuário), histórias e registros de implementação. Toda documentação de design system fica em [design-system](design-system/README.md).

## Organização

- [prds](prds/): requisitos e decisões de produto.
- [andamento.md](andamento.md): estado de cada história e tarefa e próxima tarefa sugerida.
- [decisoes.md](decisoes.md): o que está decidido e o que está em aberto.
- [epics.md](epics.md): épicos, histórias e critérios de aceite.
- [architecture](architecture/): decisões técnicas compartilhadas.
- [ux-designs](ux-designs/): jornadas e experiência do produto.
- [design-system](design-system/README.md): guia, contrato visual, componentes, [APIs](https://pt.wikipedia.org/wiki/Interface_de_programação_de_aplicações) e tokens oficiais.
- [platforms](platforms/README.md): complementos e registros de implementação de cada plataforma.
- [research](research/): pesquisas que apoiam decisões.
- [historico](historico/README.md): registros superados, guardados como contexto.
- [_bmad](_bmad/): instalação BMAD centralizada; as integrações de skills ficam em `.agents/` e `.claude/`.

`pertin-design` guarda os artefatos de origem do Claude. Eles servem para comparar e atualizar o design system oficial; as diferenças incorporadas estão no [changelog](design-system/CHANGELOG.md). Código, assets de execução, bundles e relatórios gerados permanecem nas aplicações.

## Clonar e atualizar

Na pasta que contém os repositórios do Pertin, clone a documentação como repositório independente:

```bash
git clone git@github.com:victorers1/pertin-docs.git pertin-docs
```

Mantenha `app/`, `backoffice/` e `pertin-docs/` lado a lado. Android e backoffice consultam este clone, sem submódulos nem cópias internas da documentação. A documentação não precisa de build ou servidor.

Dentro de `pertin-docs`, com suas alterações locais salvas:

```bash
git switch main
git pull --ff-only
git switch -c docs/ajuste-documentacao
```

Edite, revise e publique os arquivos desejados:

```bash
git diff --check
git add CAMINHO_DO_ARQUIVO
git commit -m "docs: atualiza documentação Pertin"
git push -u origin docs/ajuste-documentacao
```

Abra um pull request para `main`. Depois do merge, atualize este clone com `git switch main` e `git pull --ff-only`. Não há referência de submódulo para atualizar em Android ou backoffice.

## Usar BMAD

Execute os workflows a partir deste repositório. O planejamento usa a própria raiz; os registros de implementação usam `platforms/<plataforma>/implementation-artifacts/`. A configuração padrão aponta para Android. Para backoffice, selecione explicitamente seu diretório de implementação antes de gerar artefatos. Código e comandos de build/teste devem usar o repositório da aplicação correspondente.
