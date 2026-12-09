# Checkout design

The checkout flow:

```mermaid
graph TD
  Cart --> SignIn[Sign in]
  SignIn --> Payment
  Payment --> Confirm
```

The payment call:

```mermaid
sequenceDiagram
  Shop->>Bank: Charge card
  Bank-->>Shop: Approved
```

Order states, unchanged:

```mermaid
stateDiagram-v2
  [*] --> Placed
  Placed --> Shipped
  Shipped --> [*]
```

Steps:

- Refunds

  ```mermaid
  graph LR
    Request --> Review
  ```
