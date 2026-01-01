import { fetchJson } from "../http/fetchJson";
import type { Product } from "../types";

export function listProducts(): Promise<Product[]> {
  return fetchJson("/api/products");
}

export function getProduct(id: string): Promise<Product> {
  return fetchJson("/api/products/" + encodeURIComponent(id));
}

export function deleteProduct(id: string): Promise<void> {
  return fetchJson("/api/products/" + encodeURIComponent(id), { method: "DELETE" });
}
