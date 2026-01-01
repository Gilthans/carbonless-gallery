import { fetchJson } from "../http/fetchJson";
import type { Import } from "../types";

export function listImports(): Promise<Import[]> {
  return fetchJson("/api/imports");
}

export function getImport(id: string): Promise<Import> {
  return fetchJson("/api/imports/" + encodeURIComponent(id));
}
