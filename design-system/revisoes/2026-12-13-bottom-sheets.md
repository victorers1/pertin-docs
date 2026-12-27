# 2026-12-13 — Cantos e fechamento dos bottom sheets

Por solicitação do usuário, fica explícito no [contrato de BottomSheet](../components/BottomSheet/README.md) que apenas os cantos superiores são arredondados; os inferiores usam raio zero. O fechamento por botão deve aguardar a animação nativa de descida antes de remover a folha ou mudar o destino. A mesma regra vale para autenticação, perfil, carteira, scan e showcase.
