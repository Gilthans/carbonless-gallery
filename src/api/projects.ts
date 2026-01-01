import { http } from "../http/client";
import type { Project, NewProject } from "../types";

export function listProjects(): Promise<Project[]> {
  return http.get<Project[]>("/api/projects");
}

export function getProject(id: string): Promise<Project> {
  return http.get<Project>("/api/projects/" + encodeURIComponent(id));
}

export function createProject(input: NewProject): Promise<Project> {
  return http.post<Project>("/api/projects", input);
}
