import { fetchJson } from "../http/fetchJson";
import type { Order, NewOrder } from "../types";

export function listOrders(): Promise<Order[]> {
  return fetchJson("/api/orders");
}

export function getOrder(id: string): Promise<Order> {
  return fetchJson("/api/orders/" + encodeURIComponent(id));
}

export function createOrder(input: NewOrder): Promise<Order> {
  return fetchJson("/api/orders", { method: "POST", body: JSON.stringify(input) });
}
