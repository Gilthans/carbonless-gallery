import { fetchJson } from "../http/fetchJson";
import type { TaxRate, NewTaxRate } from "../types";

export function listTaxRates(): Promise<TaxRate[]> {
  return fetchJson("/api/tax-rates");
}

export function getTaxRate(id: string): Promise<TaxRate> {
  return fetchJson("/api/tax-rates/" + encodeURIComponent(id));
}

export function createTaxRate(input: NewTaxRate): Promise<TaxRate> {
  return fetchJson("/api/tax-rates", { method: "POST", body: JSON.stringify(input) });
}
