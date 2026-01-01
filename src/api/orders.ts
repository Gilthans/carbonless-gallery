import { http } from "../http/client";
import type { Order, NewOrder } from "../types";

export function listOrders(): Promise<Order[]> {
  return http.get<Order[]>("/api/orders");
}

export function getOrder(id: string): Promise<Order> {
  return http.get<Order>("/api/orders/" + encodeURIComponent(id));
}

export function createOrder(input: NewOrder): Promise<Order> {
  return http.post<Order>("/api/orders", input);
}
