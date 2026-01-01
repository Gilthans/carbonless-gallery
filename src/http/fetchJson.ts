/** Fetches `url` and parses its JSON body; throws on a status over 299. */
export async function fetchJson<T>(url: string, init?: RequestInit): Promise<T> {
  const res = await fetch(url, {
    ...init,
    headers: { "content-type": "application/json", ...init?.headers },
  });
  if (!res.ok) {
    throw new Error("HTTP " + res.status + " for " + url);
  }
  if (res.status === 204) return undefined as T;
  return (await res.json()) as T;
}
