import { fetchJson } from "../http/fetchJson";
import type { Attachment } from "../types";

export function listAttachments(): Promise<Attachment[]> {
  return fetchJson("/api/attachments");
}

export function getAttachment(id: string): Promise<Attachment> {
  return fetchJson("/api/attachments/" + encodeURIComponent(id));
}
