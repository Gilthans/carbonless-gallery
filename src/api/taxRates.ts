import { http } from "../http/client";
import type { TaxRate, NewTaxRate } from "../types";

export function listTaxRates(): Promise<TaxRate[]> {
  return http.get<TaxRate[]>("/api/tax-rates");
}

export function getTaxRate(id: string): Promise<TaxRate> {
  return http.get<TaxRate>("/api/tax-rates/" + encodeURIComponent(id));
}

export function createTaxRate(input: NewTaxRate): Promise<TaxRate> {
  return http.post<TaxRate>("/api/tax-rates", input);
}
