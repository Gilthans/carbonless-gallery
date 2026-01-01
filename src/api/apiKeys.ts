import { http } from "../http/client";
import type { ApiKey, NewApiKey } from "../types";

export function listApiKeys(): Promise<ApiKey[]> {
  return http.get<ApiKey[]>("/api/api-keys");
}

export function getApiKey(id: string): Promise<ApiKey> {
  return http.get<ApiKey>("/api/api-keys/" + encodeURIComponent(id));
}

export function createApiKey(input: NewApiKey): Promise<ApiKey> {
  return http.post<ApiKey>("/api/api-keys", input);
}
