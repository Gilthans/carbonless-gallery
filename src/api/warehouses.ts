import { http } from "../http/client";
import type { Warehouse } from "../types";

export function listWarehouses(): Promise<Warehouse[]> {
  return http.get<Warehouse[]>("/api/warehouses");
}

export function getWarehouse(id: string): Promise<Warehouse> {
  return http.get<Warehouse>("/api/warehouses/" + encodeURIComponent(id));
}
