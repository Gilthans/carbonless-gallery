import { http } from "../http/client";
import type { Review } from "../types";

export function listReviews(): Promise<Review[]> {
  return http.get<Review[]>("/api/reviews");
}

export function getReview(id: string): Promise<Review> {
  return http.get<Review>("/api/reviews/" + encodeURIComponent(id));
}
