import { http } from "../http/client";
import type { Ticket, NewTicket } from "../types";

export function listTickets(): Promise<Ticket[]> {
  return http.get<Ticket[]>("/api/tickets");
}

export function getTicket(id: string): Promise<Ticket> {
  return http.get<Ticket>("/api/tickets/" + encodeURIComponent(id));
}

export function createTicket(input: NewTicket): Promise<Ticket> {
  return http.post<Ticket>("/api/tickets", input);
}
