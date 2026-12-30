import { http } from "../http/client";
import type { Refund } from "../types";

export function listRefunds(): Promise<Refund[]> {
  return http.get<Refund[]>("/api/refunds");
}

export function getRefund(id: string): Promise<Refund> {
  return http.get<Refund>("/api/refunds/" + encodeURIComponent(id));
}

export function updateRefund(id: string, patch: Partial<Refund>): Promise<Refund> {
  return http.patch<Refund>("/api/refunds/" + encodeURIComponent(id), patch);
}
