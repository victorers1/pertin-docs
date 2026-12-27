# DS-10 — Cantos e fechamento dos bottom sheets

**Estado:** concluída em 2026-12-13 no escopo de [UI](https://pt.wikipedia.org/wiki/Interface_do_utilizador). [Andamento](../../../andamento.md#tarefas-de-apoio-e-design-system) · [Contrato de BottomSheet](../../../design-system/components/BottomSheet/README.md).

## Implementação

- Autenticação, perfil, carteira, scan e showcase passam a compartilhar a mesma base nativa de bottom sheet.
- Os cantos superiores mantêm o raio do tema Pertin (`radius-2xl`, 18 dp); os dois cantos inferiores usam raio zero. As formas dos diálogos e dos demais componentes não foram alteradas.
- O botão de dispensar chama a animação nativa de ocultação. O estado do destino e a ação de fechamento só mudam após o painel chegar à posição oculta.
- Solicitações repetidas durante a saída são ignoradas. O estado é liberado se a animação for interrompida.
- Arraste, toque no scrim e botão Voltar continuam sob controle do ModalBottomSheet nativo. Insets, conteúdo e limites de largura dos painéis foram preservados.
- A demonstração de BottomSheet recebe a ação de dispensar fornecida pelo componente, para não remover a folha antes da animação.

## Validação

- [APK](https://pt.wikipedia.org/wiki/APK) de debug e testes instrumentados compilaram; 12 testes unitários passaram.
- Sete testes instrumentados passaram no Pixel 10 Pro Fold, [API](https://pt.wikipedia.org/wiki/Interface_de_programação_de_aplicações) 37, sem falhas ou testes ignorados: dois de forma/movimento, quatro da carteira e um de carência da exclusão.
- A geometria verificada preserva os raios superiores do tema e zera os inferiores.
- O teste de movimento abre cada um dos cinco tipos, clica duas vezes no botão, avança o relógio da animação e verifica descida antes da remoção e uma única execução do callback.
- As regressões de carteira cobrem remoção de cartão, Pix expirado, recarga com cartão novo e nova tentativa com cartão salvo após falha. O teste de carência cobre os limites de cancelamento da exclusão; não é uma nova validação de integração de autenticação.
- Capturas das folhas abertas e durante a descida foram arquivadas no repositório Android. As capturas de carteira foram conferidas visualmente.

Comandos executados na raiz do repositório Android:

```bash
./gradlew :app:assembleDebug :app:compileDebugAndroidTestKotlin :app:testDebugUnitTest --offline
./gradlew :app:connectedDebugAndroidTest \
  -Pandroid.testInstrumentationRunnerArguments.class=com.app.pertin.BottomSheetMotionTest,com.app.pertin.WalletE2ETest,com.app.pertin.DeletionDeadlineTest \
  --offline
```

Referência técnica: [controle de estado de bottom sheets no Android Developers](https://developer.android.com/develop/ui/compose/components/bottom-sheets#control-sheet-state-programmatically).

O build mantém os avisos preexistentes de anotações Kotlin do showcase e recursos Gradle descontinuados. Esta entrega não altera requisitos funcionais nem conclui histórias integradas da V1.
