import { http } from "../http/client";
import type { Notification, NewNotification } from "../types";

export function listNotifications(): Promise<Notification[]> {
  return http.get<Notification[]>("/api/notifications");
}

export function getNotification(id: string): Promise<Notification> {
  return http.get<Notification>("/api/notifications/" + encodeURIComponent(id));
}

export function createNotification(input: NewNotification): Promise<Notification> {
  return http.post<Notification>("/api/notifications", input);
}

export function updateNotification(id: string, patch: Partial<Notification>): Promise<Notification> {
  return http.patch<Notification>("/api/notifications/" + encodeURIComponent(id), patch);
}
