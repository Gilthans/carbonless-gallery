import { fetchJson } from "../http/fetchJson";
import type { Review } from "../types";

export function listReviews(): Promise<Review[]> {
  return fetchJson("/api/reviews");
}

export function getReview(id: string): Promise<Review> {
  return fetchJson("/api/reviews/" + encodeURIComponent(id));
}
