# Checkout design

The checkout keeps one page per step, and guests can buy without an account.

```mermaid
flowchart LR
    Cart --> Address --> Method{Pay with}
    Method --> Card --> Done
    Method --> Wallet --> Done
```

Payments go through the card provider or a wallet.

```mermaid
pie title Expected payment mix
    "Card" : 70
    "Wallet" : 30
```
