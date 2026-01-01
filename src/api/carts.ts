import { fetchJson } from "../http/fetchJson";
import type { Cart, NewCart } from "../types";

export function listCarts(): Promise<Cart[]> {
  return fetchJson("/api/carts");
}

export function getCart(id: string): Promise<Cart> {
  return fetchJson("/api/carts/" + encodeURIComponent(id));
}

export function createCart(input: NewCart): Promise<Cart> {
  return fetchJson("/api/carts", { method: "POST", body: JSON.stringify(input) });
}

export function updateCart(id: string, patch: Partial<Cart>): Promise<Cart> {
  return fetchJson("/api/carts/" + encodeURIComponent(id), { method: "PATCH", body: JSON.stringify(patch) });
}
