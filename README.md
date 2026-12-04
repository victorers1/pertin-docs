# Planejamento compartilhado do Pertin

Fonte oficial de requisitos, regras de negócio, arquitetura, épicos e referências de design do Pertin.

## Organização

Android (`pertin-android`) e backoffice (`pertin-backoffice`) incluem este repositório como submódulo Git em `_bmad-output/planning-artifacts`. Cada aplicação registra seu próprio commit da documentação; atualizar uma não atualiza a outra.

- [prds/](prds/): requisitos e regras de negócio.
- [architecture/](architecture/): stack e decisões técnicas.
- [epics.md](epics.md): épicos e histórias integrados.
- [briefs/](briefs/) e [research/](research/): contexto e pesquisas.
- [ux-designs/](ux-designs/): referências de experiência Android; a UX web exige adaptação.
- [design-system/](design-system/README.md): diretrizes, especificações e tokens de referência.

Código, assets de execução, instalação BMAD e acompanhamento de implementação ficam em cada aplicação. Os builds não devem depender de assets deste repositório. Preserve os identificadores de requisitos e histórias; o PRD final prevalece conforme registrado nos épicos.

## Preparar para uso

Este repositório contém documentação e não precisa de build nem de servidor.

1. Instale Git e configure uma chave SSH no GitHub com acesso ao repositório privado `pertin-docs`.
2. Para editar a documentação em um clone independente:

   ```bash
   git clone git@github.com:victorers1/pertin-docs.git
   cd pertin-docs
   ```

3. Abra os arquivos Markdown no editor. Comece pelo [PRD](prds/prd-Pertin-2026-10-28/prd.md), pelo [complemento](prds/prd-Pertin-2026-10-28/addendum.md), pela [stack técnica](architecture/architecture-Pertin-2026-11-28/stack-tecnica.md) e pelos [épicos](epics.md).

Para consultar a documentação em um clone existente do Android ou do backoffice, execute na raiz da aplicação:

```bash
git submodule update --init --recursive
```

Esse comando recupera a revisão registrada pela aplicação. O HEAD destacado no submódulo é esperado para consulta.

## Alterar e compartilhar

No clone independente, crie uma branch antes de editar:

```bash
git switch -c docs/ajuste-planejamento
```

Se estiver trabalhando dentro do submódulo, execute esse comando em `_bmad-output/planning-artifacts`. Faça commit e push da branch e abra um pull request para `main`. Mudanças que afetam Android e web devem ser revisadas pelos responsáveis das duas aplicações.

Depois do merge, execute na raiz de cada aplicação, substituindo `SHA_APROVADO` pelo commit publicado da documentação:

```bash
git -C _bmad-output/planning-artifacts fetch origin
git -C _bmad-output/planning-artifacts checkout --detach SHA_APROVADO
git add _bmad-output/planning-artifacts
git commit -m "docs: atualiza revisão do planejamento Pertin"
git push
```

Use o mesmo SHA nas aplicações para adotar a mesma revisão. Publique primeiro a documentação: o push da aplicação não publica commits do submódulo. Preserve alterações locais antes de atualizar.

## BMAD e CI

Na instalação BMAD de cada aplicação, configure:

```yaml
planning_artifacts: "{project-root}/_bmad-output/planning-artifacts"
implementation_artifacts: "{project-root}/_bmad-output/implementation-artifacts"
```

Sprint, histórias de implementação e evidências de testes permanecem na aplicação responsável. Complementos de planejamento podem usar `platforms/android/` e `platforms/backoffice/`, sem duplicar requisitos oficiais.

No CI, jobs que consultam a documentação precisam inicializar os submódulos com uma credencial de leitura de `pertin-docs`. No GitHub Actions, use `submodules: recursive` e guarde a credencial nos secrets.

## Origem

Documentação extraída de `victorers1/market` em 2026-12-03, a partir da árvore de trabalho com HEAD `d72194a90219550e5643733a90dbea4fdca5f1a8`, incluindo alterações locais. O histórico anterior permanece no repositório Android; referências a testes da migração apontam para esse commit. O design system compartilhado veio de `Pertin - Design System/`; o pacote completo e seus assets permanecem no Android. Alterações de tokens precisam ser aplicadas e validadas em cada plataforma.
