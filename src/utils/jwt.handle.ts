import { sign, verify } from "jsonwebtoken";
import { env } from "../config/env.config";

const generateToken = (id: string): string => {
  if (!env.JWT_SECRET) {
    throw new Error("JWT_SECRET is not configured");
  }
  return sign({ id }, env.JWT_SECRET, { expiresIn: "2h" });
};

const verifyToken = (jwt: string) => {
  if (!env.JWT_SECRET) {
    throw new Error("JWT_SECRET is not configured");
  }
  return verify(jwt, env.JWT_SECRET);
};

export { generateToken, verifyToken };
