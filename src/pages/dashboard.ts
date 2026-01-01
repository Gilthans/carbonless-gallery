import { fetchJson } from "../http/fetchJson";
import type { Order, Report, Ticket } from "../types";

export async function loadDashboard() {
  const [orders, tickets, summary] = await Promise.all([
    fetchJson<Order[]>("/api/orders?status=open"),
    fetchJson<Ticket[]>("/api/tickets?assignee=me"),
    fetchJson<Report>("/api/reports/summary"),
  ]);
  return { orders, tickets, summary };
}
