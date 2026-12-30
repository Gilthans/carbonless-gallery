import { post } from "./http";

export interface Token {
  value: string;
  refreshToken?: string;
}

export function isExpired(t: Token, now: number): boolean {
  return Number(t.value.split(".")[1]) < now;
}

export async function refresh(t: Token): Promise<Token> {
  if (!t.refreshToken) throw new Error("log in again");
  const res = await post("/token", t.refreshToken);
  return res.json();
}

export function current(t: Token): string {
  return t.value;
}
