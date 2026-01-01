import { http } from "../http/client";
import type { Currency } from "../types";

export function listCurrencies(): Promise<Currency[]> {
  return http.get<Currency[]>("/api/currencies");
}

export function getCurrency(id: string): Promise<Currency> {
  return http.get<Currency>("/api/currencies/" + encodeURIComponent(id));
}

export function deleteCurrency(id: string): Promise<void> {
  return http.delete("/api/currencies/" + encodeURIComponent(id));
}
