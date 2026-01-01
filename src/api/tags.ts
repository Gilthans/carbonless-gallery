import { fetchJson } from "../http/fetchJson";
import type { Tag } from "../types";

export function listTags(): Promise<Tag[]> {
  return fetchJson("/api/tags");
}

export function getTag(id: string): Promise<Tag> {
  return fetchJson("/api/tags/" + encodeURIComponent(id));
}

export function deleteTag(id: string): Promise<void> {
  return fetchJson("/api/tags/" + encodeURIComponent(id), { method: "DELETE" });
}
