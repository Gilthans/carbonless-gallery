import { fetchJson } from "../http/fetchJson";
import type { Region, NewRegion } from "../types";

export function listRegions(): Promise<Region[]> {
  return fetchJson("/api/regions");
}

export function getRegion(id: string): Promise<Region> {
  return fetchJson("/api/regions/" + encodeURIComponent(id));
}

export function createRegion(input: NewRegion): Promise<Region> {
  return fetchJson("/api/regions", { method: "POST", body: JSON.stringify(input) });
}
