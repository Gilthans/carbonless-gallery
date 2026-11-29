export function quote(order: Order, isMember: boolean): Quote {
  const freeShipping =
    (
      order.total > 100 &&
      order.country !== "remote"
    ) ||
    (
      isMember &&
      qualifiesFor(order)
    );
  return { order, freeShipping };
}
