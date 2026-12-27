# ScanFrame

Moldura do leitor de [QR](https://pt.wikipedia.org/wiki/Código_QR) Code da porta da quitanda, para usar sobre a câmera em `inverse-surface`.

## Anatomia
Quadro de 256dp com quatro cantos de 48dp, traço 4dp e raio 24dp.
- `searching`: cantos `on-inverse` e uma linha que varre de cima a baixo em 2,4s. Sem animação com `prefers-reduced-motion`.
- `reading`: cantos em `accent` (Lima) e, no centro, um círculo `bg` de 72dp com `Progress` circular.

## Regras
- Título e instrução acima (“Escaneie o [QR](https://pt.wikipedia.org/wiki/Código_QR) Code da porta”), status abaixo com `role=status`.
- O erro de leitura abre um `BottomSheet` com Tentar de novo e Voltar para o início; a moldura não muda de cor para erro.
- O fechar fica no topo, à esquerda, com `IconButton` `inverse`.

## Props
`state` (`searching` | `reading`), `size`, `label`, `children`.
