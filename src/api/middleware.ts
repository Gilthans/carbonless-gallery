import type { NextFunction, Request, Response } from "express";
import { logger } from "../log";
import { TokenBucket } from "../limit/bucket";
import { clientKey } from "../limit/keys";

export function requestId(req: Request, res: Response, next: NextFunction) {
  const id = req.header("x-request-id") ?? crypto.randomUUID();
  res.setHeader("x-request-id", id);
  next();
}

export function accessLog(req: Request, res: Response, next: NextFunction) {
  const started = Date.now();
  res.on("finish", () => {
    logger.info("request", {
      method: req.method,
      path: req.path,
      status: res.statusCode,
      ms: Date.now() - started,
    });
  });
  next();
}

export function rateLimit(options: {
  capacity: number;
  refillPerSecond: number;
  trustProxy: boolean;
}) {
  const buckets = new Map<string, TokenBucket>();
  return (req: Request, res: Response, next: NextFunction) => {
    const key = clientKey(req, options.trustProxy);
    let bucket = buckets.get(key);
    if (!bucket) {
      bucket = new TokenBucket(options.capacity, options.refillPerSecond);
      buckets.set(key, bucket);
    }
    if (bucket.take()) {
      next();
      return;
    }
    res.status(429);
    res.json({ error: "too many requests" });
  };
}
