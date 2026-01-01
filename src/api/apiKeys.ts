import { fetchJson } from "../http/fetchJson";
import type { ApiKey, NewApiKey } from "../types";

export function listApiKeys(): Promise<ApiKey[]> {
  return fetchJson("/api/api-keys");
}

export function getApiKey(id: string): Promise<ApiKey> {
  return fetchJson("/api/api-keys/" + encodeURIComponent(id));
}

export function createApiKey(input: NewApiKey): Promise<ApiKey> {
  return fetchJson("/api/api-keys", { method: "POST", body: JSON.stringify(input) });
}
