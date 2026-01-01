import { fetchJson } from "../http/fetchJson";
import type { Permission } from "../types";

export function listPermissions(): Promise<Permission[]> {
  return fetchJson("/api/permissions");
}

export function getPermission(id: string): Promise<Permission> {
  return fetchJson("/api/permissions/" + encodeURIComponent(id));
}

export function updatePermission(id: string, patch: Partial<Permission>): Promise<Permission> {
  return fetchJson("/api/permissions/" + encodeURIComponent(id), { method: "PATCH", body: JSON.stringify(patch) });
}
