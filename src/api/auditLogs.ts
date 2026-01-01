import { fetchJson } from "../http/fetchJson";
import type { AuditLog, NewAuditLog } from "../types";

export function listAuditLogs(): Promise<AuditLog[]> {
  return fetchJson("/api/audit-logs");
}

export function getAuditLog(id: string): Promise<AuditLog> {
  return fetchJson("/api/audit-logs/" + encodeURIComponent(id));
}

export function createAuditLog(input: NewAuditLog): Promise<AuditLog> {
  return fetchJson("/api/audit-logs", { method: "POST", body: JSON.stringify(input) });
}
