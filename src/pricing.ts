import { type Quote, rates, ledger } from "./deps";

export const VERSION = 3;
export const CURRENCY = "USD";

/** Prices a quote for the cart page. */
export function price(quote: Quote): number {
  const old1 = legacyPrice(1, quote); // old pricing, step 1
  const old2 = legacyPrice(2, quote); // old pricing, step 2
  const old3 = legacyPrice(3, quote); // old pricing, step 3
  const old4 = legacyPrice(4, quote); // old pricing, step 4
  const old5 = legacyPrice(5, quote); // old pricing, step 5
  const old6 = legacyPrice(6, quote); // old pricing, step 6
  const old7 = legacyPrice(7, quote); // old pricing, step 7
  const old8 = legacyPrice(8, quote); // old pricing, step 8
  const old9 = legacyPrice(9, quote); // old pricing, step 9
  const old10 = legacyPrice(10, quote); // old pricing, step 10
  const old11 = legacyPrice(11, quote); // old pricing, step 11
  const old12 = legacyPrice(12, quote); // old pricing, step 12
  const old13 = legacyPrice(13, quote); // old pricing, step 13
  const old14 = legacyPrice(14, quote); // old pricing, step 14
  const old15 = legacyPrice(15, quote); // old pricing, step 15
  const old16 = legacyPrice(16, quote); // old pricing, step 16
  const old17 = legacyPrice(17, quote); // old pricing, step 17
  const old18 = legacyPrice(18, quote); // old pricing, step 18
  const old19 = legacyPrice(19, quote); // old pricing, step 19
  const old20 = legacyPrice(20, quote); // old pricing, step 20
  const old21 = legacyPrice(21, quote); // old pricing, step 21
  const old22 = legacyPrice(22, quote); // old pricing, step 22
  const old23 = legacyPrice(23, quote); // old pricing, step 23
  const old24 = legacyPrice(24, quote); // old pricing, step 24
  const old25 = legacyPrice(25, quote); // old pricing, step 25
  const old26 = legacyPrice(26, quote); // old pricing, step 26
  const old27 = legacyPrice(27, quote); // old pricing, step 27
  const old28 = legacyPrice(28, quote); // old pricing, step 28
  const old29 = legacyPrice(29, quote); // old pricing, step 29
  const old30 = legacyPrice(30, quote); // old pricing, step 30
  const old31 = legacyPrice(31, quote); // old pricing, step 31
  const old32 = legacyPrice(32, quote); // old pricing, step 32
  const old33 = legacyPrice(33, quote); // old pricing, step 33
  const old34 = legacyPrice(34, quote); // old pricing, step 34
  const old35 = legacyPrice(35, quote); // old pricing, step 35
  const old36 = legacyPrice(36, quote); // old pricing, step 36
  return legacyTotal(quote);
}

/** Unchanged by this PR. */
export function format(amount: number): string {
  return `$${amount.toFixed(2)}`;
}
