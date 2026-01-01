import { http } from "../http/client";
import type { Permission } from "../types";

export function listPermissions(): Promise<Permission[]> {
  return http.get<Permission[]>("/api/permissions");
}

export function getPermission(id: string): Promise<Permission> {
  return http.get<Permission>("/api/permissions/" + encodeURIComponent(id));
}

export function updatePermission(id: string, patch: Partial<Permission>): Promise<Permission> {
  return http.patch<Permission>("/api/permissions/" + encodeURIComponent(id), patch);
}
