import type { Request } from "express";

/**
 * Who a request counts against: the API key when there is one, else the
 * client's address. Behind a proxy the address is the first one in
 * x-forwarded-for, which only a trusted proxy may set.
 */
export function clientKey(req: Request, trustProxy: boolean): string {
  const apiKey = req.header("x-api-key");
  if (apiKey) return "key:" + apiKey;
  if (trustProxy) {
    const forwarded = req.header("x-forwarded-for")?.split(",")[0]?.trim();
    if (forwarded) return "ip:" + forwarded;
  }
  return "ip:" + (req.socket.remoteAddress ?? "unknown");
}
