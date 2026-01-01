import { http } from "../http/client";
import type { Import } from "../types";

export function listImports(): Promise<Import[]> {
  return http.get<Import[]>("/api/imports");
}

export function getImport(id: string): Promise<Import> {
  return http.get<Import>("/api/imports/" + encodeURIComponent(id));
}
