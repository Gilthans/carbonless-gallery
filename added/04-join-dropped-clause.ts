export function quote(order: Order, isMember: boolean): Quote {
  const freeShipping = isMember && qualifiesFor(order);
  return { order, freeShipping };
}
