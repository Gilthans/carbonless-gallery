import { fetchJson } from "../http/fetchJson";
import type { Task } from "../types";

export function listTasks(): Promise<Task[]> {
  return fetchJson("/api/tasks");
}

export function getTask(id: string): Promise<Task> {
  return fetchJson("/api/tasks/" + encodeURIComponent(id));
}
