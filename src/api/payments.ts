import { fetchJson } from "../http/fetchJson";
import type { Payment, NewPayment } from "../types";

export function listPayments(): Promise<Payment[]> {
  return fetchJson("/api/payments");
}

export function getPayment(id: string): Promise<Payment> {
  return fetchJson("/api/payments/" + encodeURIComponent(id));
}

export function createPayment(input: NewPayment): Promise<Payment> {
  return fetchJson("/api/payments", { method: "POST", body: JSON.stringify(input) });
}
