# DS-11 — Margens laterais dos avisos modais

**Estado:** concluída no escopo de [UI](https://pt.wikipedia.org/wiki/Interface_do_utilizador) em 2026-12-13. [Andamento](../../../andamento.md#tarefas-de-apoio-e-design-system) · [Contrato](../../../design-system/components/BottomSheet/README.md).

## Alteração

A base compartilhada dos avisos de autenticação, perfil, carteira, scan e showcase limita a largura visível à largura atual da janela menos 16 dp por lado e os insets horizontais de segurança. O cálculo reage a redimensionamento pela informação da janela Compose, sem depender do tipo físico de aparelho.

Os limites máximos existentes continuam em vigor: 640 dp na base e 480 dp no scan. Assim, as telas pequenas recebem margem externa, enquanto o painel das telas grandes mantém a largura anterior. Os cantos inferiores retos e a saída animada de DS-10 foram preservados. Alertas inline já inseridos em contêineres com margem não receberam padding duplicado.

## Verificação

- Compilação de debug e dos testes instrumentados concluída; 12 testes unitários passaram.
- A suíte FeedbackMarginsTest + BottomSheetMotionTest, com três testes, passou na janela original de 2076×2152 e na janela redimensionada para 1080×2364. Verificou largura efetiva, centralização, margens mínimas e preservação dos cantos e da animação.
- O cenário de margens percorre os limites de 640 e 480 dp e os temas claro e escuro.
- A checagem de fonte foi reforçada para aplicar a escala dentro da janela modal e conferir o valor efetivo no resultado de layout do texto. Essa versão passou com fonte a 200% na janela grande; a repetição adicional na janela compacta não foi autorizada. Não se registra validação final de fonte a 200% no formato compacto.
- Capturas da janela compacta, com margens externas visíveis, foram arquivadas no repositório Android e inspecionadas. As primeiras variações de escala dessas capturas não comprovavam fonte ampliada; a verificação posterior do layout é a evidência de escala efetiva.

Comandos na raiz do repositório Android:

```bash
./gradlew :app:assembleDebug :app:compileDebugAndroidTestKotlin :app:testDebugUnitTest --offline
./gradlew :app:connectedDebugAndroidTest \
  -Pandroid.testInstrumentationRunnerArguments.class=com.app.pertin.FeedbackMarginsTest,com.app.pertin.BottomSheetMotionTest \
  --offline
```

## Ambiente de teste

As tentativas de usar a postura fechada do emulador entraram em repouso e não produziram validação de [UI](https://pt.wikipedia.org/wiki/Interface_do_utilizador). A janela compacta foi validada por redimensionamento com a postura aberta. A postura original aberta foi restaurada.

A resolução original chegou a ser restaurada após a suíte compacta. Uma nova redução para a checagem adicional de fonte foi autorizada, mas a execução e a restauração seguinte foram recusadas. O emulador pode permanecer com o override de 1080×2364. Para limpar somente esse override:

```bash
adb -s emulator-5556 shell wm size reset
```

Esta entrega não altera requisitos funcionais, backend, artefatos do designer ou o aceite das histórias integradas.
