import { fetchJson } from "../http/fetchJson";
import type { Currency } from "../types";

export function listCurrencies(): Promise<Currency[]> {
  return fetchJson("/api/currencies");
}

export function getCurrency(id: string): Promise<Currency> {
  return fetchJson("/api/currencies/" + encodeURIComponent(id));
}

export function deleteCurrency(id: string): Promise<void> {
  return fetchJson("/api/currencies/" + encodeURIComponent(id), { method: "DELETE" });
}
