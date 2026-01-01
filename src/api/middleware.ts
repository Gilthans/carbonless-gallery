import type { NextFunction, Request, Response } from "express";
import { logger } from "../log";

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
