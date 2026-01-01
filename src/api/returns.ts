import { http } from "../http/client";
import type { Return } from "../types";

export function listReturns(): Promise<Return[]> {
  return http.get<Return[]>("/api/returns");
}

export function getReturn(id: string): Promise<Return> {
  return http.get<Return>("/api/returns/" + encodeURIComponent(id));
}
