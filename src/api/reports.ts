import { http } from "../http/client";
import type { Report } from "../types";

export function listReports(): Promise<Report[]> {
  return http.get<Report[]>("/api/reports");
}

export function getReport(id: string): Promise<Report> {
  return http.get<Report>("/api/reports/" + encodeURIComponent(id));
}

export function deleteReport(id: string): Promise<void> {
  return http.delete("/api/reports/" + encodeURIComponent(id));
}
