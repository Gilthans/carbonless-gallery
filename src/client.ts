import { check, Unauthorized } from "./errors";
import { get } from "./http";
import { current, refresh, type Token } from "./token";

export async function orders(t: Token, retried = false): Promise<unknown> {
  try {
    const res = check(await get("/orders", current(t)));
    return await res.json();
  } catch (error) {
    if (retried || !(error instanceof Unauthorized)) throw error;
    return orders(await refresh(t), true);
  }
}
