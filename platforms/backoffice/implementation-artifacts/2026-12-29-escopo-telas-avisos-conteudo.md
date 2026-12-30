# BO-08 — Escopo de telas, avisos e conteúdo do app

Data: 2026-12-29. Não altera `pertin-backend` nem `pertin-design`.

## Decisões

- **Auditoria, Entradas e Relatos** saem do backoffice por enquanto. O backend continua registrando tudo para controle interno. Substitui, para essas três telas, a entrega do [BO-06](2026-12-27-telas-sem-desenho.md).
- **Avisos:** o administrador do condomínio notifica os moradores do próprio condomínio; a Equipe Pertin notifica os moradores de todos os condomínios.
- **Conteúdo do app:** o que o administrador do condomínio publica vale só para o condomínio dele; o que a Equipe Pertin publica vale para todos.

## Suporte no backend (revisão `3e96dc2`)

| Necessidade | Situação |
| --- | --- |
| Aviso do condomínio para os próprios moradores | **Atende.** `POST /backoffice/stores/:storeId/notices`, com a permissão `CMS_MANAGE` (fora do perfil padrão). |
| Aviso da Equipe Pertin para todos | **Não há rota única.** O backoffice publica um aviso por loja, em sequência, na opção "Todas as unidades"; se alguma falhar, a nova tentativa envia só às que faltaram. |
| Conteúdo da Equipe Pertin para todos | **Atende.** Perguntas frequentes, termos e política são globais. |
| Conteúdo por condomínio | **Não atende.** `faq_entries` e `legal_documents` não têm loja, e as rotas de escrita exigem o papel `ADMIN`. |

## Pendências para o backend

- Rota de aviso para todas as lojas, numa só operação.
- Rota que liste os avisos publicados, também para o administrador do condomínio.
- Perguntas frequentes por condomínio: vínculo opcional com a loja (vazio = todas), rotas de escrita para o administrador do condomínio e leitura pública filtrada pela loja. Exige ajuste no app Android.
- Definir se termos de uso e política de privacidade continuam só globais.
