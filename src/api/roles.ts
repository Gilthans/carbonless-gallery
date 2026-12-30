import { http } from "../http/client";
import type { Role, NewRole } from "../types";

export function listRoles(): Promise<Role[]> {
  return http.get<Role[]>("/api/roles");
}

export function getRole(id: string): Promise<Role> {
  return http.get<Role>("/api/roles/" + encodeURIComponent(id));
}

export function createRole(input: NewRole): Promise<Role> {
  return http.post<Role>("/api/roles", input);
}

export function deleteRole(id: string): Promise<void> {
  return http.delete("/api/roles/" + encodeURIComponent(id));
}
