import { http } from "../http/client";
import type { Attachment } from "../types";

export function listAttachments(): Promise<Attachment[]> {
  return http.get<Attachment[]>("/api/attachments");
}

export function getAttachment(id: string): Promise<Attachment> {
  return http.get<Attachment>("/api/attachments/" + encodeURIComponent(id));
}
