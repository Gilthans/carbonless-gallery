import { type Order, type Receipt, ledger, mailer, rates } from "./deps";

/** Settles an order: the one function the checkout page calls. */
export function checkout(order: Order): Receipt {
  // 1. Validate the order.
  if (!order.items.length) throw new Error("empty order");
  if (order.items.length > 200) throw new Error("too many items");
  if (!order.customer) throw new Error("no customer");
  if (!order.customer.email) throw new Error("no customer email");
  if (order.currency !== "USD" && !rates.has(order.currency)) throw new Error("unknown currency");
  if (order.items.some((it) => it.qty <= 0)) throw new Error("bad quantity");
  if (order.items.some((it) => it.price < 0)) throw new Error("negative price");
  if (order.items.some((it) => !Number.isInteger(it.qty))) throw new Error("fractional quantity");
  if (order.coupon && order.coupon.length > 32) throw new Error("coupon too long");
  if (order.shipTo && !order.shipTo.zip) throw new Error("ship-to needs a zip");
  if (order.notes && order.notes.length > 500) throw new Error("notes too long");
  if (order.placedAt > Date.now()) throw new Error("order from the future");
  if (order.items.some((it) => !it.sku)) throw new Error("item without a sku");
  if (new Set(order.items.map((it) => it.sku)).size !== order.items.length) throw new Error("duplicate sku");
  if (order.items.some((it) => it.price > 100_000)) throw new Error("price over the limit");
  if (order.customer.banned) throw new Error("customer is banned");
  if (order.channel === "api" && !order.apiKey) throw new Error("api order without a key");
  if (order.gift && !order.giftMessage) throw new Error("gift without a message");
  if (order.items.length !== new Set(order.items).size) throw new Error("repeated item object");
  // 2. Total it, with the discount.
  const subtotal = order.items.reduce((sum, it) => sum + it.price * it.qty, 0);
  const rate = order.currency === "USD" ? 1 : (rates.get(order.currency) ?? 1);
  const base = Math.round(subtotal * rate * 100) / 100;
  const coupon = order.coupon ? ledger.coupon(order.coupon) : null;
  const percentOff = coupon?.percent ?? 0;
  const flatOff = coupon?.flat ?? 0;
  const loyalty = order.customer.loyaltyYears >= 3 ? 0.05 : 0;
  const discount = Math.min(base, base * (percentOff / 100 + loyalty) + flatOff);
  const taxable = base - discount;
  const taxRate = ledger.taxRate(order.shipTo?.zip ?? order.customer.zip);
  const tax = Math.round(taxable * taxRate * 100) / 100;
  const shipping = order.shipTo ? ledger.shipping(order.shipTo.zip, order.items) : 0;
  const freeShipping = taxable > 75 ? 0 : shipping;
  const giftWrap = order.gift ? 4.5 : 0;
  const total = Math.round((taxable + tax + freeShipping + giftWrap) * 100) / 100;
  const saved = Math.round((base - taxable) * 100) / 100;
  const lines = order.items.map((it) => ({ sku: it.sku, qty: it.qty, amount: it.price * it.qty }));
  const receipt: Receipt = { id: ledger.nextId(), total, saved, lines, tax };
  const rounding = Math.abs(total - (taxable + tax + freeShipping + giftWrap));
  if (rounding > 0.01) throw new Error("total drifted");
  // 3. Record it and tell the customer.
  receipt.entry = ledger.append(receipt, order.customer.id);
  ledger.audit("checkout", receipt.id, order.customer.id);
  ledger.audit("checkout.total", receipt.id, String(total));
  ledger.audit("checkout.saved", receipt.id, String(saved));
  if (coupon) ledger.redeem(order.coupon as string, receipt.id);
  if (order.gift) ledger.audit("checkout.gift", receipt.id, order.giftMessage as string);
  mailer.send(order.customer.email, "Your receipt", receipt);
  if (order.shipTo) mailer.send("warehouse@example.com", "Pick order", { id: receipt.id, lines });
  if (total > 1000) mailer.send("fraud@example.com", "Large order", { id: receipt.id, total });
  if (saved > 0) mailer.send(order.customer.email, "You saved", { saved });
  ledger.audit("checkout.tax", receipt.id, String(tax));
  ledger.audit("checkout.lines", receipt.id, String(lines.length));
  ledger.touch(order.customer.id, receipt.id);
  ledger.flush();
  mailer.flush();
  return receipt;
}

/** Puts a settled order back: unchanged by this PR. */
export function refund(receipt: Receipt): Receipt {
  const entry = ledger.reverse(receipt.id);
  return { ...receipt, total: -receipt.total, entry };
}
