# Componentes do handoff no Android — 2026-12-13

Entrega delimitada de [UI](https://pt.wikipedia.org/wiki/Interface_do_utilizador): implementar os quatro componentes já incorporados ao design system oficial em 2026-12-12. Apoia o catálogo de E2.1 e a carteira de E5, sem concluir essas histórias nem alterar o veredito da [prontidão integrada](../../../historico/2026-12-12-prontidao-de-implementacao.md).

## Implementação

| Componente | Uso no Android |
| --- | --- |
| [CardBrand](../../../design-system/components/CardBrand/README.md) | Bandeira em texto nos cartões salvos e nas opções de recarga. Medida mínima de 56×36 dp e largura intrínseca do texto para respeitar fonte ampliada. A bandeira decorativa não duplica a identificação acessível do cartão. |
| [CategoryItem](../../../design-system/components/CategoryItem/README.md) | Substitui a composição local das categorias. Imagem inteira, nome em uma linha, contagem com plural e ação única na linha. |
| [CalloutCard](../../../design-system/components/CalloutCard/README.md) | Substitui a composição local do convite à sugestão, com botão secundário pequeno e superfície adaptada ao tema. |
| [PageIndicator](../../../design-system/components/PageIndicator/README.md) | Disponível no showcase para sequências de dois a seis passos; sequências maiores usam texto. Expõe uma descrição de etapa e não cria ações de navegação. Não altera a sequência de onboarding, ainda pendente de decisão. |

O showcase passa de 40 para 44 componentes. Para visualizar, abra **Perfil → Showcase de componentes → Componentes**. O exemplo de PageIndicator permite avançar com um botão separado.

Os componentes têm previews locais em tema claro e escuro com fonte ampliada. As telas consumidoras mantêm seus previews compactos e grandes e a infraestrutura de adaptação existente. Recursos de execução continuam no repositório Android, sem dependência de build nos repositórios de design ou documentação.

`PaymentOption` e `OptionCard` recebem um slot visual opcional para permitir CardBrand no lugar do ícone. Esta entrega não reconcilia as demais diferenças de seleção 500/700, radio visual, tom destrutivo ou truncamento de produtos registradas no [changelog](../../../design-system/CHANGELOG.md).

## Validação

- Compilação de debug e dos testes instrumentados concluída; 12 testes unitários passaram.
- [XML](https://pt.wikipedia.org/wiki/XML) sem nomes de recurso duplicados; recursos referenciados pelos componentes conferidos.
- Inventário do showcase alinhado aos 44 nomes e à ordem da suíte E2E.
- Sete testes instrumentados passaram no emulador Small Phone, [API](https://pt.wikipedia.org/wiki/Interface_de_programação_de_aplicações) 37: quatro de componentes e três do showcase, sem falhas ou testes ignorados. A suíte percorreu os 44 componentes e arquivou as capturas no repositório Android.
- Capturas dos quatro novos componentes inspecionadas visualmente.
- A primeira validação identificou recorte da bandeira com fonte a 200%; o componente foi ajustado para medir a largura intrínseca do texto.

Comandos executados na raiz do repositório Android:

```bash
./gradlew :app:assembleDebug :app:compileDebugAndroidTestKotlin :app:testDebugUnitTest --offline
./gradlew :app:connectedDebugAndroidTest \
  -Pandroid.testInstrumentationRunnerArguments.class=com.app.pertin.PertinHandoffComponentsTest,com.app.pertin.PertinShowcaseE2ETest \
  --offline
```

## Limites

A entrega não executa pagamentos reais, não integra serviços externos e não altera regras funcionais, status dos épicos ou acompanhamento de sprint. O backoffice não foi alterado. Transições de dobrável e a matriz completa de limites de largura não foram exercitadas nesta tarefa.
