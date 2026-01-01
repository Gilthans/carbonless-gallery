import { fetchJson } from "../http/fetchJson";
import type { Plan } from "../types";

export function listPlans(): Promise<Plan[]> {
  return fetchJson("/api/plans");
}

export function getPlan(id: string): Promise<Plan> {
  return fetchJson("/api/plans/" + encodeURIComponent(id));
}
