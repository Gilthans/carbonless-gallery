import { fetchJson } from "../http/fetchJson";
import type { Export, NewExport } from "../types";

export function listExports(): Promise<Export[]> {
  return fetchJson("/api/exports");
}

export function getExport(id: string): Promise<Export> {
  return fetchJson("/api/exports/" + encodeURIComponent(id));
}

export function createExport(input: NewExport): Promise<Export> {
  return fetchJson("/api/exports", { method: "POST", body: JSON.stringify(input) });
}
