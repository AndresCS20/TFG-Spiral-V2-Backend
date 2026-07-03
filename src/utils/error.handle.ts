import { Response } from "express";

const handleHttp = (
  res: Response,
  error: string,
  errorRaw: unknown,
  statusCode: number = 500
): void => {
  if (res.headersSent) {
    console.warn(
      `[handleHttp] headers already sent — cannot send error response for: ${error}`
    );
    return;
  }

  console.error(errorRaw);

  res.status(statusCode).json({
    status: "error",
    error: error,
  });
};

export { handleHttp };
