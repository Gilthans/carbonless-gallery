import { http } from "../http/client";
import type { Order, Report, Ticket } from "../types";

export async function loadDashboard() {
  const [orders, tickets, summary] = await Promise.all([
    http.get<Order[]>("/api/orders?status=open"),
    http.get<Ticket[]>("/api/tickets?assignee=me"),
    http.get<Report>("/api/reports/summary"),
  ]);
  return { orders, tickets, summary };
}
