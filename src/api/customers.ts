import { fetchJson } from "../http/fetchJson";
import type { Customer } from "../types";

export function listCustomers(): Promise<Customer[]> {
  return fetchJson("/api/customers");
}

export function getCustomer(id: string): Promise<Customer> {
  return fetchJson("/api/customers/" + encodeURIComponent(id));
}
