# Checkout design

The checkout keeps one page per step.

```mermaid
flowchart LR
    Cart --> Address --> Pay --> Done
```

Payments go through the card provider only.
