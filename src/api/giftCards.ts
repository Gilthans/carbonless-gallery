import { http } from "../http/client";
import type { GiftCard, NewGiftCard } from "../types";

export function listGiftCards(): Promise<GiftCard[]> {
  return http.get<GiftCard[]>("/api/gift-cards");
}

export function getGiftCard(id: string): Promise<GiftCard> {
  return http.get<GiftCard>("/api/gift-cards/" + encodeURIComponent(id));
}

export function createGiftCard(input: NewGiftCard): Promise<GiftCard> {
  return http.post<GiftCard>("/api/gift-cards", input);
}

export function deleteGiftCard(id: string): Promise<void> {
  return http.delete("/api/gift-cards/" + encodeURIComponent(id));
}
