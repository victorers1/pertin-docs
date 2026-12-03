# Switch

Liga/desliga uma configuração com efeito **imediato** (sem botão de salvar).

## Anatomia
Trilho 52×32dp (`switch-track` desligado, `primary` ligado), thumb 24dp com `shadow-sm` e ícone de check quando ligado. Pressionado, o thumb alarga. Com rótulo: rótulo 16/24 médio e descrição opcional 12/16 `text-muted` à esquerda, switch à direita, 16dp entre eles.

## Regras
- Em telas de configuração: label (e descrição) à esquerda, switch à direita, linha inteira tocável.
- O label descreve o que fica ligado: “Notificações push”, não “Ativar/desativar notificações”.
- Se a mudança precisar de confirmação ou salvar depois, use `Checkbox`.
- Sem label visível, passe `aria-label`.
