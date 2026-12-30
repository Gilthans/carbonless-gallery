/**
 * The API client: JSON in and out, a timeout on every request, and a
 * retry for a GET that meets a 502, 503 or 504 (a deploy rolling
 * through). A failed request throws an HttpError with its status, so a
 * caller can tell "not found" from "the server is down".
 */
export class HttpError extends Error {
  constructor(
    readonly status: number,
    readonly url: string,
    readonly body: unknown,
  ) {
    super("HTTP " + status + " for " + url);
  }
}

export interface ClientOptions {
  baseUrl?: string;
  timeoutMs?: number;
  retries?: number;
  fetch?: typeof fetch;
}

const RETRYABLE = new Set([502, 503, 504]);

export function createClient(options: ClientOptions = {}) {
  const {
    baseUrl = "",
    timeoutMs = 10_000,
    retries = 2,
    fetch: doFetch = fetch,
  } = options;

  async function request<T>(method: string, url: string, body?: unknown): Promise<T> {
    const attempts = method === "GET" ? retries + 1 : 1;
    let last: unknown;
    for (let attempt = 0; attempt < attempts; attempt++) {
      const res = await doFetch(baseUrl + url, {
        method,
        headers: body === undefined ? {} : { "content-type": "application/json" },
        body: body === undefined ? undefined : JSON.stringify(body),
        signal: AbortSignal.timeout(timeoutMs),
      });
      if (res.ok) {
        if (res.status === 204) return undefined as T;
        return (await res.json()) as T;
      }
      last = new HttpError(res.status, url, await res.json().catch(() => null));
      if (!RETRYABLE.has(res.status)) break;
    }
    throw last;
  }

  return {
    get: <T>(url: string) => request<T>("GET", url),
    post: <T>(url: string, body: unknown) => request<T>("POST", url, body),
    patch: <T>(url: string, body: unknown) => request<T>("PATCH", url, body),
    delete: (url: string) => request<void>("DELETE", url),
  };
}

export const http = createClient();
