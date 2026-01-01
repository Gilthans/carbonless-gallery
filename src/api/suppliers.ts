import { fetchJson } from "../http/fetchJson";
import type { Supplier, NewSupplier } from "../types";

export function listSuppliers(): Promise<Supplier[]> {
  return fetchJson("/api/suppliers");
}

export function getSupplier(id: string): Promise<Supplier> {
  return fetchJson("/api/suppliers/" + encodeURIComponent(id));
}

export function createSupplier(input: NewSupplier): Promise<Supplier> {
  return fetchJson("/api/suppliers", { method: "POST", body: JSON.stringify(input) });
}
