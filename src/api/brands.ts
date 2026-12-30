import { http } from "../http/client";
import type { Brand } from "../types";

export function listBrands(): Promise<Brand[]> {
  return http.get<Brand[]>("/api/brands");
}

export function getBrand(id: string): Promise<Brand> {
  return http.get<Brand>("/api/brands/" + encodeURIComponent(id));
}
