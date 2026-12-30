# Ajustes de aderência ao design — 30/12/2026

Decisões de Victor sobre as diferenças entre o app Android e o protótipo. Valem para o app; os desenhos que faltam estão em [pendências do designer](../../../ux-designs/ux-Pertin-2026-11-05/pendencias-designer-2026-12-30.md).

## O que mudou no app

- Showcase de componentes só em builds de debug, com a seção **Telas** (atualização disponível e manutenção).
- Removidos: seletor de contas de exemplo, "Reportar um problema", avisos de falta, cards de retomada na Home e os avisos de compra sem desenho.
- Pix na compra (P-06, P-07, pagamento duplicado, troca de forma e código expirado), **só no modo demonstração**.
- Notificações com os cinco tipos do design e imagem ilustrativa.
- Recarga de R$ 10 a R$ 500, textos de exclusão de conta e de busca vazia iguais ao design.

## Necessidades no backend

| Necessidade | Hoje |
| --- | --- |
| Pix na compra, com código, validade, situação e marca de "pago com Pix" no pedido e no histórico | Sem rotas de compra; o app só oferece no modo demonstração |
| Aviso de versão nova opcional | A API só responde versão não aceita (426) |
| Aviso de manutenção programada, com horário de volta | Sem sinal; a tela abre só pelo showcase |
| Notificações dos tipos cadastro e campanha, e imagem (`imageUrl`) | `kind` só tem `PURCHASE`, `CATALOG` e `STORE`; o app trata `STORE` como aviso do sistema |
| Recarga limitada a R$ 10–500 no servidor | Aceita R$ 5–1.000 |
| Data da última atualização de preços do catálogo | Não informada; "preços atualizados agora" é fixo |

O texto de manutenção do design traz o horário "até as 6h" fixo; a API precisa informar o horário real.

## Perguntas frequentes

- O modo demo do app traz exatamente as 10 perguntas de `Faq.dc.html`, na mesma ordem e com o mesmo texto.
- Exceção ao design: a resposta de "Como excluo minha conta?" traz o caminho real, Perfil › Configurações › Excluir conta (no app e no servidor de testes).
- As 8 perguntas que só existiam no app foram apagadas do servidor de testes, que ficou com as 10.
- Para o designer: ajustar essa resposta em `Faq.dc.html`, que diz apenas "Em Perfil".
