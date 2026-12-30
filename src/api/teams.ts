import { http } from "../http/client";
import type { Team } from "../types";

export function listTeams(): Promise<Team[]> {
  return http.get<Team[]>("/api/teams");
}

export function getTeam(id: string): Promise<Team> {
  return http.get<Team>("/api/teams/" + encodeURIComponent(id));
}

export function updateTeam(id: string, patch: Partial<Team>): Promise<Team> {
  return http.patch<Team>("/api/teams/" + encodeURIComponent(id), patch);
}

export function deleteTeam(id: string): Promise<void> {
  return http.delete("/api/teams/" + encodeURIComponent(id));
}
