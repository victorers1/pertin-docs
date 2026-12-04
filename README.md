# Pertin Docs

Documentação compartilhada do Pertin. Android e backoffice usam este repositório como **submódulo Git**: um repositório dentro de outro.

Nas duas aplicações, essa pasta é `_bmad-output/planning-artifacts`. Cada aplicação guarda uma referência a um commit específico de `pertin-docs`. Por isso, publicar uma alteração aqui **não atualiza automaticamente as aplicações**: é preciso atualizar e salvar essa referência em cada uma.

Para os passos abaixo, tenha uma chave SSH configurada no GitHub, com acesso aos repositórios privados envolvidos.

## 1. Clonar

**Para trabalhar só na documentação**, faça um clone separado:

```bash
git clone git@github.com:victorers1/pertin-docs.git
cd pertin-docs
```

**Para trabalhar em uma aplicação com a documentação incluída**, escolha o repositório desejado:

```bash
# Android
git clone --recurse-submodules git@github.com:victorers1/pertin-android.git app

# Backoffice
git clone --recurse-submodules git@github.com:victorers1/pertin-backoffice.git backoffice
```

A opção `--recurse-submodules` também baixa a documentação. Se você já clonou a aplicação sem essa opção, entre na pasta dela e execute:

```bash
git submodule update --init --recursive
```

Os arquivos estarão em `_bmad-output/planning-artifacts`.

## 2. Atualizar a documentação

Abra a pasta na sua IDE e altere como um repositório normal. Dentro dele, atualize `main` e crie uma branch para sua alteração:

```bash
git checkout main
git pull --ff-only
git checkout -b docs/ajuste-planejamento
```

Edite os arquivos e confira as alterações antes de publicá-las:

```bash
git add NOMEARQUIVO.md
git commit -m "docs: esclarece uso da documentação"
git push -u origin docs/ajuste-planejamento
```

No GitHub, abra um **pull request** da sua branch para `main` e aguarde a revisão e o merge.

## 3. Baixar atualização da documentação em um projeto

Depois do merge da documentação, entre na **raiz da aplicação**, fora de `_bmad-output/planning-artifacts`. Com suas alterações locais salvas, crie uma branch e baixe a versão aprovada:

```bash
git checkout -b docs/atualiza-planejamento
git submodule update --init --recursive
git -C _bmad-output/planning-artifacts fetch origin
git -C _bmad-output/planning-artifacts checkout --detach origin/main
```

`git -C` executa o comando dentro da pasta indicada sem você precisar entrar nela. O `checkout` seleciona a versão publicada em `main` da documentação.

Agora salve essa escolha **no repositório da aplicação**:

```bash
git add _bmad-output/planning-artifacts
git commit -m "docs: atualiza revisão do planejamento Pertin"
git push -u origin docs/atualiza-planejamento
```

Abra um pull request dessa branch para `main` da aplicação. Esse commit registra qual versão da documentação ela usa; os arquivos continuam pertencendo a `pertin-docs`.

Faça isso para o App, o backoffice e backend.

## 4. Pull do projeto com a documentação junto

Depois que o pull request da aplicação for integrado, quem já tem um clone deve executar na **raiz da aplicação**, com suas alterações locais salvas:

```bash
git checkout main
git pull --ff-only
git submodule update --init --recursive
```

O `git pull` recebe a referência registrada pela equipe; o segundo comando atualiza os arquivos da documentação para essa referência. Ele não escolhe a versão mais recente de `pertin-docs`: usa a versão aprovada e salva na aplicação.
