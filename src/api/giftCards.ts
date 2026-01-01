import { fetchJson } from "../http/fetchJson";
import type { GiftCard, NewGiftCard } from "../types";

export function listGiftCards(): Promise<GiftCard[]> {
  return fetchJson("/api/gift-cards");
}

export function getGiftCard(id: string): Promise<GiftCard> {
  return fetchJson("/api/gift-cards/" + encodeURIComponent(id));
}

export function createGiftCard(input: NewGiftCard): Promise<GiftCard> {
  return fetchJson("/api/gift-cards", { method: "POST", body: JSON.stringify(input) });
}

export function deleteGiftCard(id: string): Promise<void> {
  return fetchJson("/api/gift-cards/" + encodeURIComponent(id), { method: "DELETE" });
}
