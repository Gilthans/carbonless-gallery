# Checkout design

The checkout flow:

```mermaid
graph TD
  Cart --> Shipping
  Shipping --> Payment
  Payment --> Confirm
```

The payment call:

```mermaid
sequenceDiagram
  Shop->>Bank: Authorize card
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
    Request --> Approve
  ```

Returns, added later:

```mermaid
graph LR
  Return --> Inspect
  Inspect --> Restock
```
