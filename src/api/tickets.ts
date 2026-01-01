import { fetchJson } from "../http/fetchJson";
import type { Ticket, NewTicket } from "../types";

export function listTickets(): Promise<Ticket[]> {
  return fetchJson("/api/tickets");
}

export function getTicket(id: string): Promise<Ticket> {
  return fetchJson("/api/tickets/" + encodeURIComponent(id));
}

export function createTicket(input: NewTicket): Promise<Ticket> {
  return fetchJson("/api/tickets", { method: "POST", body: JSON.stringify(input) });
}
