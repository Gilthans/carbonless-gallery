import { http } from "../http/client";
import type { Invoice, NewInvoice } from "../types";

export function listInvoices(): Promise<Invoice[]> {
  return http.get<Invoice[]>("/api/invoices");
}

export function getInvoice(id: string): Promise<Invoice> {
  return http.get<Invoice>("/api/invoices/" + encodeURIComponent(id));
}

export function createInvoice(input: NewInvoice): Promise<Invoice> {
  return http.post<Invoice>("/api/invoices", input);
}

export function updateInvoice(id: string, patch: Partial<Invoice>): Promise<Invoice> {
  return http.patch<Invoice>("/api/invoices/" + encodeURIComponent(id), patch);
}

export function deleteInvoice(id: string): Promise<void> {
  return http.delete("/api/invoices/" + encodeURIComponent(id));
}
