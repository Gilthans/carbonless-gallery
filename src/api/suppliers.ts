import { http } from "../http/client";
import type { Supplier, NewSupplier } from "../types";

export function listSuppliers(): Promise<Supplier[]> {
  return http.get<Supplier[]>("/api/suppliers");
}

export function getSupplier(id: string): Promise<Supplier> {
  return http.get<Supplier>("/api/suppliers/" + encodeURIComponent(id));
}

export function createSupplier(input: NewSupplier): Promise<Supplier> {
  return http.post<Supplier>("/api/suppliers", input);
}
