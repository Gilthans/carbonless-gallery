import { fetchJson } from "../http/fetchJson";
import type { Project, NewProject } from "../types";

export function listProjects(): Promise<Project[]> {
  return fetchJson("/api/projects");
}

export function getProject(id: string): Promise<Project> {
  return fetchJson("/api/projects/" + encodeURIComponent(id));
}

export function createProject(input: NewProject): Promise<Project> {
  return fetchJson("/api/projects", { method: "POST", body: JSON.stringify(input) });
}
