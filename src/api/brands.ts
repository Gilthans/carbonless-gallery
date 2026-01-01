import { fetchJson } from "../http/fetchJson";
import type { Brand } from "../types";

export function listBrands(): Promise<Brand[]> {
  return fetchJson("/api/brands");
}

export function getBrand(id: string): Promise<Brand> {
  return fetchJson("/api/brands/" + encodeURIComponent(id));
}
