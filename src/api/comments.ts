import { http } from "../http/client";
import type { Comment, NewComment } from "../types";

export function listComments(): Promise<Comment[]> {
  return http.get<Comment[]>("/api/comments");
}

export function getComment(id: string): Promise<Comment> {
  return http.get<Comment>("/api/comments/" + encodeURIComponent(id));
}

export function createComment(input: NewComment): Promise<Comment> {
  return http.post<Comment>("/api/comments", input);
}

export function deleteComment(id: string): Promise<void> {
  return http.delete("/api/comments/" + encodeURIComponent(id));
}
