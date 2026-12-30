import { get } from "./http";
import { current, type Token } from "./token";

export async function orders(t: Token): Promise<unknown> {
  const res = await get("/orders", current(t));
  return res.json();
}
