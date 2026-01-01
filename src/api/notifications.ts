import { fetchJson } from "../http/fetchJson";
import type { Notification, NewNotification } from "../types";

export function listNotifications(): Promise<Notification[]> {
  return fetchJson("/api/notifications");
}

export function getNotification(id: string): Promise<Notification> {
  return fetchJson("/api/notifications/" + encodeURIComponent(id));
}

export function createNotification(input: NewNotification): Promise<Notification> {
  return fetchJson("/api/notifications", { method: "POST", body: JSON.stringify(input) });
}

export function updateNotification(id: string, patch: Partial<Notification>): Promise<Notification> {
  return fetchJson("/api/notifications/" + encodeURIComponent(id), { method: "PATCH", body: JSON.stringify(patch) });
}
