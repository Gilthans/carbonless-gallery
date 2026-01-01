import { http } from "../http/client";
import type { Store } from "../types";

export function listStores(): Promise<Store[]> {
  return http.get<Store[]>("/api/stores");
}

export function getStore(id: string): Promise<Store> {
  return http.get<Store>("/api/stores/" + encodeURIComponent(id));
}

export function updateStore(id: string, patch: Partial<Store>): Promise<Store> {
  return http.patch<Store>("/api/stores/" + encodeURIComponent(id), patch);
}
