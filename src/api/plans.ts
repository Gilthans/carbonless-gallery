import { http } from "../http/client";
import type { Plan } from "../types";

export function listPlans(): Promise<Plan[]> {
  return http.get<Plan[]>("/api/plans");
}

export function getPlan(id: string): Promise<Plan> {
  return http.get<Plan>("/api/plans/" + encodeURIComponent(id));
}
