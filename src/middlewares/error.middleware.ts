import type { Request, Response, NextFunction } from "express";
import { config } from "../config.js";
import { AppError } from "../errors.js";

export function errorHandler(
  err: Error,
  _req: Request,
  res: Response,
  _next: NextFunction,
): void {
  const statusCode = err instanceof AppError ? err.statusCode : 500;
  const message = err.message || "Internal Server Error";

  console.error(`[ERROR] ${statusCode} — ${message}`);

  res.status(statusCode).json({
    error: {
      message,
      ...(config.server.nodeEnv === "development" && { stack: err.stack }),
    },
  });
}
