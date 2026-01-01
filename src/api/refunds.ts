import { fetchJson } from "../http/fetchJson";
import type { Refund } from "../types";

export function listRefunds(): Promise<Refund[]> {
  return fetchJson("/api/refunds");
}

export function getRefund(id: string): Promise<Refund> {
  return fetchJson("/api/refunds/" + encodeURIComponent(id));
}

export function updateRefund(id: string, patch: Partial<Refund>): Promise<Refund> {
  return fetchJson("/api/refunds/" + encodeURIComponent(id), { method: "PATCH", body: JSON.stringify(patch) });
}
