import dotenv from "dotenv";

dotenv.config();

interface Env {
  MONGODB_URI: string;
  JWT_SECRET: string;
  CORS_ORIGIN: string;
  PORT: number;
  NODE_ENV: string;
}

const requiredVars: (keyof Env)[] = ["MONGODB_URI", "JWT_SECRET", "CORS_ORIGIN"];

const missing = requiredVars.filter(
  (key) => !process.env[key] || process.env[key]!.trim() === ""
);

if (missing.length > 0) {
  console.error(
    `Missing required environment variables: ${missing.join(", ")}`
  );
  process.exit(1);
}

const parsedPort = parseInt(process.env.PORT || "", 10);

export const env: Env = {
  MONGODB_URI: process.env.MONGODB_URI!,
  JWT_SECRET: process.env.JWT_SECRET!,
  CORS_ORIGIN: process.env.CORS_ORIGIN!,
  PORT: Number.isFinite(parsedPort) && parsedPort > 0 ? parsedPort : 3000,
  NODE_ENV: process.env.NODE_ENV || "development",
};
