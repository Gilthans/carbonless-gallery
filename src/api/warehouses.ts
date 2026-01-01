import { fetchJson } from "../http/fetchJson";
import type { Warehouse } from "../types";

export function listWarehouses(): Promise<Warehouse[]> {
  return fetchJson("/api/warehouses");
}

export function getWarehouse(id: string): Promise<Warehouse> {
  return fetchJson("/api/warehouses/" + encodeURIComponent(id));
}
