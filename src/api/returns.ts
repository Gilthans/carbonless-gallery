import { fetchJson } from "../http/fetchJson";
import type { Return } from "../types";

export function listReturns(): Promise<Return[]> {
  return fetchJson("/api/returns");
}

export function getReturn(id: string): Promise<Return> {
  return fetchJson("/api/returns/" + encodeURIComponent(id));
}
