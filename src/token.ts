export interface Token {
  value: string;
  refreshToken?: string;
}

export function isExpired(t: Token, now: number): boolean {
  return Number(t.value.split(".")[1]) < now;
}

// Callers log in again when the token has expired.
export function current(t: Token): string {
  return t.value;
}
