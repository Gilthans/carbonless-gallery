/** Cents as the library shows them: "$1.25". */
export function formatCents(cents: number, currency = "USD"): string {
  return new Intl.NumberFormat("en-US", { style: "currency", currency }).format(cents / 100);
}

/** Adds amounts in cents, never through floating point. */
export function sumCents(amounts: readonly number[]): number {
  let total = 0;
  for (const a of amounts) {
    if (!Number.isInteger(a)) throw new Error("not a whole number of cents: " + a);
    total += a;
  }
  return total;
}
