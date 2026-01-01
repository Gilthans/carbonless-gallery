import { http } from "../http/client";
import type { Task } from "../types";

export function listTasks(): Promise<Task[]> {
  return http.get<Task[]>("/api/tasks");
}

export function getTask(id: string): Promise<Task> {
  return http.get<Task>("/api/tasks/" + encodeURIComponent(id));
}
