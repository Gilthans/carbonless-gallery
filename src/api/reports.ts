import { fetchJson } from "../http/fetchJson";
import type { Report } from "../types";

export function listReports(): Promise<Report[]> {
  return fetchJson("/api/reports");
}

export function getReport(id: string): Promise<Report> {
  return fetchJson("/api/reports/" + encodeURIComponent(id));
}

export function deleteReport(id: string): Promise<void> {
  return fetchJson("/api/reports/" + encodeURIComponent(id), { method: "DELETE" });
}
