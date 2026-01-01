import { fetchJson } from "../http/fetchJson";
import type { Session } from "../types";

export function listSessions(): Promise<Session[]> {
  return fetchJson("/api/sessions");
}

export function getSession(id: string): Promise<Session> {
  return fetchJson("/api/sessions/" + encodeURIComponent(id));
}
