import { fetchJson } from "../http/fetchJson";
import type { Invoice, NewInvoice } from "../types";

export function listInvoices(): Promise<Invoice[]> {
  return fetchJson("/api/invoices");
}

export function getInvoice(id: string): Promise<Invoice> {
  return fetchJson("/api/invoices/" + encodeURIComponent(id));
}

export function createInvoice(input: NewInvoice): Promise<Invoice> {
  return fetchJson("/api/invoices", { method: "POST", body: JSON.stringify(input) });
}

export function updateInvoice(id: string, patch: Partial<Invoice>): Promise<Invoice> {
  return fetchJson("/api/invoices/" + encodeURIComponent(id), { method: "PATCH", body: JSON.stringify(patch) });
}

export function deleteInvoice(id: string): Promise<void> {
  return fetchJson("/api/invoices/" + encodeURIComponent(id), { method: "DELETE" });
}
