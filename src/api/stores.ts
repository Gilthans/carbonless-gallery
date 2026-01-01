import { fetchJson } from "../http/fetchJson";
import type { Store } from "../types";

export function listStores(): Promise<Store[]> {
  return fetchJson("/api/stores");
}

export function getStore(id: string): Promise<Store> {
  return fetchJson("/api/stores/" + encodeURIComponent(id));
}

export function updateStore(id: string, patch: Partial<Store>): Promise<Store> {
  return fetchJson("/api/stores/" + encodeURIComponent(id), { method: "PATCH", body: JSON.stringify(patch) });
}
