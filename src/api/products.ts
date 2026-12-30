import { http } from "../http/client";
import type { Product } from "../types";

export function listProducts(): Promise<Product[]> {
  return http.get<Product[]>("/api/products");
}

export function getProduct(id: string): Promise<Product> {
  return http.get<Product>("/api/products/" + encodeURIComponent(id));
}

export function deleteProduct(id: string): Promise<void> {
  return http.delete("/api/products/" + encodeURIComponent(id));
}
