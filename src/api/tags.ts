import { http } from "../http/client";
import type { Tag } from "../types";

export function listTags(): Promise<Tag[]> {
  return http.get<Tag[]>("/api/tags");
}

export function getTag(id: string): Promise<Tag> {
  return http.get<Tag>("/api/tags/" + encodeURIComponent(id));
}

export function deleteTag(id: string): Promise<void> {
  return http.delete("/api/tags/" + encodeURIComponent(id));
}
