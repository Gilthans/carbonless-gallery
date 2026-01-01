import { fetchJson } from "../http/fetchJson";
import type { Subscription, NewSubscription } from "../types";

export function listSubscriptions(): Promise<Subscription[]> {
  return fetchJson("/api/subscriptions");
}

export function getSubscription(id: string): Promise<Subscription> {
  return fetchJson("/api/subscriptions/" + encodeURIComponent(id));
}

export function createSubscription(input: NewSubscription): Promise<Subscription> {
  return fetchJson("/api/subscriptions", { method: "POST", body: JSON.stringify(input) });
}

export function updateSubscription(id: string, patch: Partial<Subscription>): Promise<Subscription> {
  return fetchJson("/api/subscriptions/" + encodeURIComponent(id), { method: "PATCH", body: JSON.stringify(patch) });
}

export function deleteSubscription(id: string): Promise<void> {
  return fetchJson("/api/subscriptions/" + encodeURIComponent(id), { method: "DELETE" });
}
