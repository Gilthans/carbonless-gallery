import { http } from "../http/client";
import type { Region, NewRegion } from "../types";

export function listRegions(): Promise<Region[]> {
  return http.get<Region[]>("/api/regions");
}

export function getRegion(id: string): Promise<Region> {
  return http.get<Region>("/api/regions/" + encodeURIComponent(id));
}

export function createRegion(input: NewRegion): Promise<Region> {
  return http.post<Region>("/api/regions", input);
}
