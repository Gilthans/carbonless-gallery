import { fetchJson } from "../http/fetchJson";
import type { Webhook } from "../types";

export function listWebhooks(): Promise<Webhook[]> {
  return fetchJson("/api/webhooks");
}

export function getWebhook(id: string): Promise<Webhook> {
  return fetchJson("/api/webhooks/" + encodeURIComponent(id));
}

export function deleteWebhook(id: string): Promise<void> {
  return fetchJson("/api/webhooks/" + encodeURIComponent(id), { method: "DELETE" });
}
