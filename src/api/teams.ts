import { fetchJson } from "../http/fetchJson";
import type { Team } from "../types";

export function listTeams(): Promise<Team[]> {
  return fetchJson("/api/teams");
}

export function getTeam(id: string): Promise<Team> {
  return fetchJson("/api/teams/" + encodeURIComponent(id));
}

export function updateTeam(id: string, patch: Partial<Team>): Promise<Team> {
  return fetchJson("/api/teams/" + encodeURIComponent(id), { method: "PATCH", body: JSON.stringify(patch) });
}

export function deleteTeam(id: string): Promise<void> {
  return fetchJson("/api/teams/" + encodeURIComponent(id), { method: "DELETE" });
}
