import { post } from "./http";

/** A signed value, and what gets the next one. */
export interface Token {
  value: string;
  refreshToken?: string;
}

/** Nothing to renew a token with: the user logs in. */
export class LoginNeeded extends Error {}

export function isExpired(t: Token, now: number): boolean {
  return Number(t.value.split(".")[1]) < now;
}

export async function renew(t: Token): Promise<Token> {
  if (!t.refreshToken) throw new LoginNeeded();
  const res = await post("/token", t.refreshToken);
  return res.json();
}

export function current(t: Token): string {
  return t.value;
}
