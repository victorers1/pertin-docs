# Responsividade do app do morador — Android

- **Data:** 27/12/2026
- **Tarefa:** DS-08 ([andamento](../../../andamento.md))
- **Código:** [pertin-android#5](https://github.com/victorers1/pertin-android/pull/5)
- **Contrato:** [Adaptação à janela](../../../design-system/DESIGN.md#adaptação-à-janela)

## Formatos conferidos

Medidas em dp (largura × altura).

| Grupo | Formatos |
| --- | --- |
| Celular | 320 (pequeno), 360 (compacto), 411 (médio), 640 e 891 (deitados) |
| Letra ampliada | 320 e 360 de largura, com letra acima do tamanho padrão |
| Dobrável | 344 (fechado), 673 (aberto), 673 e 841 (livro), 411 e 841 (mesa) |
| Tablet | 600, 800, 1280 e 1600 |

## O que foi corrigido

| Problema | Correção |
| --- | --- |
| Com o dobrável meio aberto, metade da janela ficava vazia | Menu, foto, marca ou câmera ocupam o outro lado |
| Avisos cruzavam a dobradiça | Ficam de um lado só |
| No celular deitado, a barra inferior e a foto tomavam a altura | Trilho lateral e foto ao lado do formulário |
| Avisos abriam pela metade e escondiam os botões | Abrem inteiros |
| Textos do tutorial saíam da tela em celulares pequenos | Ilustração reduzida ou ao lado do texto |
| Com letra ampliada, rótulos quebravam letra a letra | Rótulo e valor passam para linhas diferentes |
| Em tablets, listas e formulários ocupavam até 900 dp | Limite de 640 dp; Home, catálogo e categoria com mais colunas |

## Validação

- As telas foram desenhadas no computador com Robolectric nos 17 formatos, com verificação automática de textos cortados e de elementos sobre a dobradiça, e conferência visual por amostragem.
- Os testes unitários passaram. `AdaptiveDashboardTest` foi atualizado para o trilho e para o modo livro.

## Limites

- Nada foi testado em aparelho ou emulador, e a imagem da câmera não aparece nessa verificação.
- Nomes de produtos no carrinho continuam em uma linha com reticências, e as mensagens da lista de notificações em duas, como já era.
- O trilho lateral, as larguras e o painel com a marca ainda não têm desenho do designer.
