import type { Request, Response, NextFunction } from "express";

export function errorHandler(
  err: any,
  req: Request,
  res: Response,
  next: NextFunction
) {
  console.error("[ERROR]:", err);

  const currentStatus = res.statusCode;

  const status = currentStatus !== 200 ? currentStatus : err.status ?? 500;

  res.status(status).json({
    error: true,
    message: err.message ?? "Internal server error",
  });
}
