import { http } from "../http/client";
import type { AuditLog, NewAuditLog } from "../types";

export function listAuditLogs(): Promise<AuditLog[]> {
  return http.get<AuditLog[]>("/api/audit-logs");
}

export function getAuditLog(id: string): Promise<AuditLog> {
  return http.get<AuditLog>("/api/audit-logs/" + encodeURIComponent(id));
}

export function createAuditLog(input: NewAuditLog): Promise<AuditLog> {
  return http.post<AuditLog>("/api/audit-logs", input);
}
