import { Request, Response, NextFunction } from "express";
import { AppError } from "../utils/AppError";

export const errorHandler = (
  err: Error,
  _req: Request,
  res: Response,
  _next: NextFunction
): void => {
  console.error(`[ErrorHandler]`, err);

  if (err instanceof AppError) {
    res.status(err.statusCode).json({
      status: "error",
      error: err.message,
    });
    return;
  }

  // Unknown/unexpected error — don't leak details
  res.status(500).json({
    status: "error",
    error: "INTERNAL_SERVER_ERROR",
  });
};
