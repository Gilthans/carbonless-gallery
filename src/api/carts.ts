import { http } from "../http/client";
import type { Cart, NewCart } from "../types";

export function listCarts(): Promise<Cart[]> {
  return http.get<Cart[]>("/api/carts");
}

export function getCart(id: string): Promise<Cart> {
  return http.get<Cart>("/api/carts/" + encodeURIComponent(id));
}

export function createCart(input: NewCart): Promise<Cart> {
  return http.post<Cart>("/api/carts", input);
}

export function updateCart(id: string, patch: Partial<Cart>): Promise<Cart> {
  return http.patch<Cart>("/api/carts/" + encodeURIComponent(id), patch);
}
