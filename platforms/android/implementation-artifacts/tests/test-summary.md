# Testes do showcase Pertin

Os testes instrumentados abrem o app e percorrem a interface Compose no aparelho ou emulador. A suíte tem três cenários.

| Cenário | O que verifica |
| --- | --- |
| `apresentaShowcaseDaPaletaAoDialogo` | Abre a paleta, tipografia e medidas. Alterna o tema, abre a aba Componentes, recolhe uma resposta, altera um checkbox e confirma um diálogo. |
| `exibeOsQuarentaComponentesAoPercorrerAGrade` | Percorre a grade lazy e verifica que o título de cada uma das 40 demonstrações fica visível. |
| `recuperaBuscaVaziaEMostraProdutoSemEstoque` | Busca um termo inexistente, troca a busca para ProductCard e verifica as ações habilitada e desabilitada conforme o estoque. |

## Apresentação ao vivo

Abra a janela do emulador no Android Studio ou conecte um aparelho. Na raiz do projeto, rode todos os testes com pausas de cinco segundos **dentro** dos testes E2E do showcase.

```sh
./gradlew :app:testDebugUnitTest :app:connectedDebugAndroidTest \
  -Pandroid.testInstrumentationRunnerArguments.presentationDelayMs=5000
```

As pausas dão tempo para comentar a troca de seção e tema, o resultado de uma busca, a abertura e confirmação de um diálogo e as mudanças de estado. Na rolagem da grade, cada um dos 40 componentes fica em exibição por cinco segundos. Só essa parte acrescenta 3 minutos e 20 segundos.

## Suíte sem pausas

```sh
./gradlew :app:testDebugUnitTest :app:connectedDebugAndroidTest
```

O relatório [HTML](https://pt.wikipedia.org/wiki/HTML) do Gradle fica em `app/build/reports/androidTests/connected/debug/index.html`.

## Capturas dos testes E2E

O comando `:app:connectedDebugAndroidTest` arquiva os [PNGs](https://pt.wikipedia.org/wiki/PNG) em `captures/e2e/`, na raiz do repositório. As pastas identificam o dispositivo, a execução, a classe e o método de teste. Os arquivos seguem a ordem da captura e incluem os pontos de verificação das jornadas, os recortes dos cartões do showcase e a tela do fim do teste, inclusive em caso de falha.

As execuções anteriores ficam na pasta para consulta. O Git ignora `captures/`. Para copiar capturas de uma execução manual com `adb shell am instrument`, use:

```sh
mkdir -p captures/e2e/manual
adb pull /sdcard/Android/data/com.app.pertin/files/e2e/. captures/e2e/manual/
```

## Validação

Os três testes E2E passaram na tela interna e na tela externa do Pixel Fold emulado. Os [APKs](https://pt.wikipedia.org/wiki/APK) de debug e de teste compilaram, e os testes unitários passaram.

## Protótipo de login, cadastro, Home, catálogo, FAQ e Perfil

A classe `ResidentPrototypeE2ETest` abre o protótipo Android e cobre nove jornadas.

| Cenário | O que verifica |
| --- | --- |
| Login e categoria | Home com saldo e compras, navegação para o catálogo, categoria Bebidas e produto sem estoque. |
| Busca e sugestão | Resultado para leite, busca vazia, preenchimento automático do nome do produto, edição da sugestão e confirmação de envio. |
| Cadastro pendente | Busca de condomínio, complemento, digitação do [CPF](https://pt.wikipedia.org/wiki/Cadastro_de_Pessoas_Físicas) dígito a dígito, dica de [PIN](https://pt.wikipedia.org/wiki/Número_de_identificação_pessoal) que desaparece ao corrigir o padrão, aceite dos termos, confirmação do PIN, acesso ao catálogo e envio de sugestão. |
| Conta aprovada sem compras | Home com saldo e estado vazio para uma conta aprovada. |
| Correção de senha | Botão de avanço desativado com e-mail vazio, rejeição de PIN repetido e entrada com e-mail válido arbitrário após nova tentativa. |
| Condomínio sem resultado | Negativa de localização simulada, busca sem correspondência e avanço desativado. |
| Perguntas frequentes | Abre pela Home, busca sem acentos, expande a resposta, trata busca vazia e retorna à Home. |
| Perfil e configurações | Edita nome e e-mail, bloqueia e-mail inválido, alterna uma preferência e solicita o link de senha simulado. |
| Exclusão de conta | Exige aceite do aviso e PIN da sessão. Verifica erro, retry e saída após confirmação simulada. |

Para executar essa classe isoladamente:

```sh
./gradlew :app:connectedDebugAndroidTest \
  -Pandroid.testInstrumentationRunnerArguments.class=com.app.pertin.ResidentPrototypeE2ETest
```

A suíte foi executada em emuladores com janelas de 360 dp e 840 dp. A transição de fechado para aberto também foi verificada com a categoria Bebidas em exibição.

O fluxo de login também foi validado durante a abertura do dobrável. A etapa de senha e o dígito já informado foram preservados.

## Scan de entrada

Quatro testes foram adicionados a `ResidentPrototypeE2ETest` e o teste da câmera ao vivo foi ampliado. Os cinco passaram no tablet Samsung SM-P615 com Android 13, sem falhas ou testes ignorados.

| Cenário | O que verifica |
| --- | --- |
| [QR](https://pt.wikipedia.org/wiki/Código_QR) desconhecido | Os atalhos começam recolhidos, podem ser expandidos e recolhidos, e o QR inválido apresenta a mensagem de rejeição com retorno à Home. |
| QR de outro condomínio | A tentativa é recusada e uma nova leitura válida confirma a entrada. |
| QR que informa porta aberta | A tela confirma a visita simulada e dá acesso ao catálogo. |
| Serviço indisponível | A tela exibe a falha e permite uma segunda leitura que confirma a entrada. |
| Câmera e porta já aberta | A prévia ao vivo funciona. A ação de porta já aberta leva ao catálogo sem solicitar autorização ao repositório. |

Os resultados de QR e a falha de serviço usam o repositório de testes. QR impresso, negativa permanente de permissão e integração com a porta física continuam fora desta execução.
