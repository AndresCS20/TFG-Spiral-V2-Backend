import { Response, NextFunction } from "express";
import jwt, { JwtPayload } from "jsonwebtoken";
import { env } from "../config/env.config";
import { RequestExt } from "../interfaces/req-ext.interface";

const extractBearerToken = (authHeader: string | undefined): string | null => {
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return null;
  }
  return authHeader.split(" ").pop() || null;
};

export const checkJwt = (
  req: RequestExt,
  res: Response,
  next: NextFunction
): void => {
  try {
    const token =
      (req.signedCookies.token as string | undefined) ||
      extractBearerToken(req.headers.authorization);

    if (!token) {
      res.status(401).json({ error: "unauthorized" });
      return;
    }

    const decoded = jwt.verify(token, env.JWT_SECRET) as JwtPayload;
    const id = (decoded.id as string) || (decoded.sub as string);

    if (!id) {
      res.status(401).json({ error: "unauthorized" });
      return;
    }

    req.user = { id };
    next();
  } catch {
    res.status(401).json({ error: "unauthorized" });
  }
};
