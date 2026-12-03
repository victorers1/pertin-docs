# TransactionRow

Linha de compra (Home, Histórico) ou de movimentação (Extrato da carteira).

## Anatomia
Padding vertical 16dp, gap 12dp. Ícone 20dp, título `label-lg`, meta `body-sm` `text-muted`, valor `label-lg` com algarismos tabulares, chevron 20dp `text-muted` (opcional).

## Tipos
| `kind` | Ícone | Cor do ícone | Cor do valor |
| --- | --- | --- | --- |
| `app` | `cart` | `primary` | `text` |
| `totem` | `tag` | `text-muted` | `text` |
| `topup` | `plus-circle` | `primary-text` | `primary-text` |
| `debit` | `minus-circle` | `danger` | `danger` |
