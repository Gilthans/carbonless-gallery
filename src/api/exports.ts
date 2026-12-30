import { http } from "../http/client";
import type { Export, NewExport } from "../types";

export function listExports(): Promise<Export[]> {
  return http.get<Export[]>("/api/exports");
}

export function getExport(id: string): Promise<Export> {
  return http.get<Export>("/api/exports/" + encodeURIComponent(id));
}

export function createExport(input: NewExport): Promise<Export> {
  return http.post<Export>("/api/exports", input);
}
