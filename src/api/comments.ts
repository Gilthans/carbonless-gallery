import { fetchJson } from "../http/fetchJson";
import type { Comment, NewComment } from "../types";

export function listComments(): Promise<Comment[]> {
  return fetchJson("/api/comments");
}

export function getComment(id: string): Promise<Comment> {
  return fetchJson("/api/comments/" + encodeURIComponent(id));
}

export function createComment(input: NewComment): Promise<Comment> {
  return fetchJson("/api/comments", { method: "POST", body: JSON.stringify(input) });
}

export function deleteComment(id: string): Promise<void> {
  return fetchJson("/api/comments/" + encodeURIComponent(id), { method: "DELETE" });
}
