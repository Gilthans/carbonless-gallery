import { http } from "../http/client";
import type { Payment, NewPayment } from "../types";

export function listPayments(): Promise<Payment[]> {
  return http.get<Payment[]>("/api/payments");
}

export function getPayment(id: string): Promise<Payment> {
  return http.get<Payment>("/api/payments/" + encodeURIComponent(id));
}

export function createPayment(input: NewPayment): Promise<Payment> {
  return http.post<Payment>("/api/payments", input);
}
