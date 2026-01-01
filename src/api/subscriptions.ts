import { http } from "../http/client";
import type { Subscription, NewSubscription } from "../types";

export function listSubscriptions(): Promise<Subscription[]> {
  return http.get<Subscription[]>("/api/subscriptions");
}

export function getSubscription(id: string): Promise<Subscription> {
  return http.get<Subscription>("/api/subscriptions/" + encodeURIComponent(id));
}

export function createSubscription(input: NewSubscription): Promise<Subscription> {
  return http.post<Subscription>("/api/subscriptions", input);
}

export function updateSubscription(id: string, patch: Partial<Subscription>): Promise<Subscription> {
  return http.patch<Subscription>("/api/subscriptions/" + encodeURIComponent(id), patch);
}

export function deleteSubscription(id: string): Promise<void> {
  return http.delete("/api/subscriptions/" + encodeURIComponent(id));
}
