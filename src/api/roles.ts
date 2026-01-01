import { fetchJson } from "../http/fetchJson";
import type { Role, NewRole } from "../types";

export function listRoles(): Promise<Role[]> {
  return fetchJson("/api/roles");
}

export function getRole(id: string): Promise<Role> {
  return fetchJson("/api/roles/" + encodeURIComponent(id));
}

export function createRole(input: NewRole): Promise<Role> {
  return fetchJson("/api/roles", { method: "POST", body: JSON.stringify(input) });
}

export function deleteRole(id: string): Promise<void> {
  return fetchJson("/api/roles/" + encodeURIComponent(id), { method: "DELETE" });
}
