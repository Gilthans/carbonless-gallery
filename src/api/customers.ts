import { http } from "../http/client";
import type { Customer } from "../types";

export function listCustomers(): Promise<Customer[]> {
  return http.get<Customer[]>("/api/customers");
}

export function getCustomer(id: string): Promise<Customer> {
  return http.get<Customer>("/api/customers/" + encodeURIComponent(id));
}
