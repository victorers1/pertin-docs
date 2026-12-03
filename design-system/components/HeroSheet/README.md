# HeroSheet

Layout de topo com foto e uma folha de conteúdo sobreposta. Usado nas boas-vindas e na etapa do código.

## Anatomia
- Foto com `object-fit: cover`, altura definida por `mediaHeight` (boas-vindas 440dp, código 228dp).
- Folha em `bg` que sobe sobre a foto (`overlap`, 40dp por padrão), com cantos superiores `radius-2xl` 18dp e padding 28/16/24dp.
- `overlay`: um botão Voltar sobre a foto, a 16dp da borda, num círculo `bg`.

## Regras
- Fotos da página Assets do Figma: moradores olhando o celular, sem mostrar a tela e sem alimentos perecíveis.
- `imagePosition` enquadra o rosto (ex.: `center 20%`).
- O conteúdo da folha segue a margem lateral da tela; a ação principal vai no rodapé da folha.
- `imageAlt` descreve a cena, não “foto”.

## Props
`image`, `imageAlt`, `imagePosition`, `mediaHeight`, `overlap`, `overlay`, `children`.
