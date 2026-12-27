# DS-09 — Espaçamento das barras do sistema Android

**Estado:** concluída em 2026-12-13 no escopo de [UI](https://pt.wikipedia.org/wiki/Interface_do_utilizador). [Andamento centralizado](../../../andamento.md#tarefas-de-apoio-e-design-system) · [Contrato visual](../../../design-system/DESIGN.md#barras-do-sistema-android).

## Alteração

- Acrescentados 16 dp de respiro superior no contêiner comum das telas de conteúdo e no showcase. A splash mantém a centralização na área segura.
- Welcome/Login preservam a foto atrás da status bar. Na composição de dois painéis, o painel de texto agora consome o inset superior real antes do respiro, mantendo a logo fora do gradiente.
- O botão de voltar sobre a foto considera `safeDrawing`, incluindo recortes e barras de janela. A foto tem altura mínima suficiente para acomodar esse controle.
- Em altura compacta, foto, conteúdo e ações rolam juntos. Isso evita que foto e rodapé fixos retirem todo o espaço da logo ou do formulário.
- Mantidos os insets inferiores e de teclado existentes. O showcase consome os insets aplicados pelo Scaffold para evitar reaplicação nos filhos.
- A configuração de transparência da Activity foi preservada e verificada pelo teste. Não há mudança de textos nem de regras funcionais.

## Validação

| Verificação | Resultado |
| --- | --- |
| [APK](https://pt.wikipedia.org/wiki/APK) de debug e compilação dos testes instrumentados | Passaram. |
| Testes unitários | 12 passaram, sem falhas. |
| SystemBarsLayoutTest e AdaptiveDashboardTest | Três testes passaram no Pixel 10 Pro Fold, [API](https://pt.wikipedia.org/wiki/Interface_de_programação_de_aplicações) 37, sem falhas ou testes ignorados. |
| Matriz de Welcome/Login | Áreas de teste de 360, 599, 600, 839, 840, 1.199, 1.200, 1.599, 1.600 e 1.601 dp de largura; alturas compactas de 400 dp com larguras de 360 e 700 dp. |
| Texto ampliado | Reexecução focada da matriz passou com fonte a 200% em áreas de 360 e 840 dp de largura. |
| Barras reais | Logo, voltar e ações em Welcome/Login; título e envio da recuperação; logo e navegação da Home fora das barras. Status bar transparente. |
| Evidência visual | Capturas de Welcome, Login, recuperação e Home arquivadas no repositório Android. Capturas reais de Welcome/Login conferidas visualmente. |

A matriz usa contêineres redimensionados no teste. O teste adaptável cobre também a simulação de dobradiça e preservação de seleção. Não foi alterada a configuração de navegação do emulador nem realizada uma transição física de postura nesta execução.

A primeira execução identificou a logo escondida em altura compacta; a composição com rolagem conjunta corrigiu o caso antes da validação final.

Comandos executados na raiz do repositório Android:

```bash
./gradlew :app:assembleDebug :app:compileDebugAndroidTestKotlin :app:testDebugUnitTest --offline
./gradlew :app:connectedDebugAndroidTest \
  -Pandroid.testInstrumentationRunnerArguments.class=com.app.pertin.SystemBarsLayoutTest,com.app.pertin.AdaptiveDashboardTest \
  --offline
./gradlew :app:connectedDebugAndroidTest \
  '-Pandroid.testInstrumentationRunnerArguments.class=com.app.pertin.SystemBarsLayoutTest#logoRespeitaTopoAoRedimensionarWelcomeELogin' \
  --offline
```

O build mantém o aviso preexistente de recursos Gradle descontinuados. Esta entrega não conclui as histórias funcionais nem substitui a validação integrada da V1.
