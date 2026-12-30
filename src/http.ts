export async function get(url: string, token: string): Promise<Response> {
  return fetch(url, { headers: { authorization: `Bearer ${token}` } });
}

export async function post(url: string, body: string): Promise<Response> {
  return fetch(url, { method: "POST", body });
}
