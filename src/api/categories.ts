import { fetchJson } from "../http/fetchJson";
import type { Category, NewCategory } from "../types";

export function listCategories(): Promise<Category[]> {
  return fetchJson("/api/categories");
}

export function getCategory(id: string): Promise<Category> {
  return fetchJson("/api/categories/" + encodeURIComponent(id));
}

export function createCategory(input: NewCategory): Promise<Category> {
  return fetchJson("/api/categories", { method: "POST", body: JSON.stringify(input) });
}

export function deleteCategory(id: string): Promise<void> {
  return fetchJson("/api/categories/" + encodeURIComponent(id), { method: "DELETE" });
}
