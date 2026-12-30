import { http } from "../http/client";
import type { Webhook } from "../types";

export function listWebhooks(): Promise<Webhook[]> {
  return http.get<Webhook[]>("/api/webhooks");
}

export function getWebhook(id: string): Promise<Webhook> {
  return http.get<Webhook>("/api/webhooks/" + encodeURIComponent(id));
}

export function deleteWebhook(id: string): Promise<void> {
  return http.delete("/api/webhooks/" + encodeURIComponent(id));
}
