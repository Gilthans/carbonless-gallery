import { http } from "../http/client";
import type { Session } from "../types";

export function listSessions(): Promise<Session[]> {
  return http.get<Session[]>("/api/sessions");
}

export function getSession(id: string): Promise<Session> {
  return http.get<Session>("/api/sessions/" + encodeURIComponent(id));
}
