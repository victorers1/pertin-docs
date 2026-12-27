# Animações do app do morador — Android

- **Data:** 27/12/2026
- **Tarefa:** DS-12 ([andamento](../../../andamento.md))
- **Código:** [pertin-android#4](https://github.com/victorers1/pertin-android/pull/4)
- **Regra visual:** [Movimento](../../../design-system/README.md#movimento)

## Como estava

- Todas as trocas de tela usavam o mesmo esmaecimento de 160 ms, sem diferença entre avançar, voltar e mudar de aba. As duas telas ficavam translúcidas ao mesmo tempo.
- Barra inferior, itens do pedido, avisos da compra, etapas do tutorial, dígitos da senha e a passagem do skeleton para o conteúdo mudavam sem transição.
- Cada ícone era lido e interpretado do [SVG](https://pt.wikipedia.org/wiki/SVG) toda vez que uma tela abria. As telas de câmera reliam o arquivo de tokens inteiro.
- A câmera abria durante a transição.
- O build de release saía sem R8.

## O que mudou

| Onde | Agora |
| --- | --- |
| Entre telas | Avançar vem da direita, voltar vem da esquerda, abas só esmaecem. A tela que sai ignora toques, para um toque duplo em Voltar não pular uma tela. |
| Barra inferior | Entra e sai deslizando. O fundo da aba selecionada se abre. |
| Pedido | Produto adicionado abre espaço, produto removido fecha. A quantidade desliza e o aviso abre e fecha. |
| Senha | Os dígitos crescem. Uma senha errada balança os campos uma vez. |
| Tutorial | Ilustração, texto e indicador acompanham a etapa. |
| Sucesso | O ícone de recarga, compra ou senha alterada aparece com destaque, uma vez. |
| Leitura do [QR](https://pt.wikipedia.org/wiki/Código_QR) | A linha percorre a moldura em 2,4 s, como no [ScanFrame](../../../design-system/components/ScanFrame/README.md). |
| Botões | Reduzem para 97% enquanto pressionados. |
| Conteúdo carregado | Aparece gradualmente no lugar do skeleton. |

## Desempenho

- As transições mudam só opacidade e posição, sem medir a tela a cada quadro, e nunca desenham duas telas translúcidas juntas.
- Ícones e tokens são lidos uma vez e ficam na memória.
- O brilho do skeleton usa um gradiente pronto, em vez de criar um por forma a cada quadro.
- A câmera abre quando a transição termina.
- O R8 reduziu o [APK](https://pt.wikipedia.org/wiki/APK) de release de homologação de 30,4 [MB](https://pt.wikipedia.org/wiki/Megabyte) para 5,6 MB.
- Com “Remover animações” ligado no sistema, tudo muda sem movimento, e skeleton e linha de leitura ficam parados.

O código fica em `ui/pertin/PertinMotion.kt`. Telas novas devem usar `PertinScreenTransition`.

## Validação

- Os testes unitários e os instrumentados foram executados no computador com Robolectric, antes e depois da mudança: 99 de 107 passaram antes e 104 de 112 depois, com cinco testes novos. Um é ignorado sem backend, e os mesmos sete falham nas duas versões nesse ambiente. `RemoteScreensTest` ficou de fora, porque depende do backend.
- Transições de telas, barra inferior, tutorial e pedido conferidas quadro a quadro em imagens.

## Pendências

- Medir a fluidez em um aparelho modesto. Não há emulador na nuvem, então nenhuma taxa de quadros foi medida.
- Abrir o [APK](https://pt.wikipedia.org/wiki/APK) de release em um aparelho e percorrer login, leitura do [QR](https://pt.wikipedia.org/wiki/Código_QR) e compra. O R8 foi validado só pelo build.
