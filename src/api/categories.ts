import { http } from "../http/client";
import type { Category, NewCategory } from "../types";

export function listCategories(): Promise<Category[]> {
  return http.get<Category[]>("/api/categories");
}

export function getCategory(id: string): Promise<Category> {
  return http.get<Category>("/api/categories/" + encodeURIComponent(id));
}

export function createCategory(input: NewCategory): Promise<Category> {
  return http.post<Category>("/api/categories", input);
}

export function deleteCategory(id: string): Promise<void> {
  return http.delete("/api/categories/" + encodeURIComponent(id));
}
