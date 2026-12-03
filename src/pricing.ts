import { type Quote, rates, ledger } from "./deps";

export const VERSION = 3;
export const CURRENCY = "USD";
export const MIN_ORDER = 1;
export const MAX_ORDER = 1_000_000;
export const NICKEL = 0.05;

/** Prices a quote for the cart page. */
export function price(quote: Quote): number {
  // Tax
  const region = quote.region ?? "US";
  const taxRate = ledger.taxRate(region);
  const taxable = quote.lines.filter((l) => l.taxable);
  const taxBase = taxable.reduce((s, l) => s + l.amount, 0);
  const exempt = quote.customer.exempt ? taxBase : 0;
  const reverse = quote.reverseCharge ? taxBase : 0;
  const tax = Math.round((taxBase - exempt) * taxRate * 100) / 100;
  const subtotal = quote.lines.reduce((s, l) => s + l.amount, 0);
  // Discount
  const volume = quote.lines.length >= 10 ? 0.03 : 0;
  const coupon = quote.coupon ? ledger.coupon(quote.coupon) : null;
  const percent = (coupon?.percent ?? 0) / 100 + volume;
  const flat = coupon?.flat ?? 0;
  const discount = Math.min(subtotal, subtotal * percent + flat);
  const net = subtotal - discount;
  const loyalty = quote.customer.years >= 3 ? net * 0.02 : 0;
  const afterLoyalty = net - loyalty;
  // Rounding, in the customer's currency
  const fx = rates.get(quote.currency) ?? 1;
  const gross = (afterLoyalty + tax) * fx;
  const cents = Math.round(gross * 100);
  const rounded = cents / 100;
  const nickel = Math.round(rounded * 20) / 20;
  const cash = quote.payment === "cash" ? nickel : rounded;
  const floor = Math.max(cash, 0);
  const capped = Math.min(floor, 1_000_000);
  const priced = capped;
  ledger.audit("price", quote.id, String(priced));
  return priced;
}

/** Unchanged by this PR. */
export function format(amount: number): string {
  return `$${amount.toFixed(2)}`;
}
