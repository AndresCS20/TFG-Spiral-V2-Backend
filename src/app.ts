import "./config/env.config";
import express from "express";
import cors from "cors";
import helmet from "helmet";
import cookieParser from "cookie-parser";
import morgan from "morgan";
import mongoSanitize from "express-mongo-sanitize";
import { env } from "./config/env.config";
import { router } from "./routes/index.routes";
import mongoose, { Error } from "mongoose";
import { globalRateLimiter } from "./middleware/rateLimiter.middleware";
import { errorHandler } from "./middleware/errorHandler.middleware";

const app = express();

// 1. Helmet — security headers (must be first)
app.use(
  helmet({
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'self'"],
        scriptSrc: ["'self'"],
        styleSrc: ["'self'", "'unsafe-inline'"],
        imgSrc: ["'self'", "data:", "blob:"],
        connectSrc: ["'self'"],
        fontSrc: ["'self'"],
        objectSrc: ["'none'"],
        frameAncestors: ["'none'"],
        upgradeInsecureRequests: [],
      },
    },
  })
);

// 2. CORS — restrictive callback
const allowedOrigin = env.CORS_ORIGIN;

const corsOptions: cors.CorsOptions = {
  credentials: true,
  origin: (origin, callback) => {
    if (!origin) {
      // No Origin header (curl, mobile, server-to-server) — allow
      return callback(null, true);
    }
    if (origin === allowedOrigin) {
      return callback(null, origin);
    }
    return callback(new Error("Origin not allowed"));
  },
};

app.use(cors(corsOptions));

// 3. Global rate limiter — 100 requests / 15 min
app.use(globalRateLimiter);

// 4. Cookie parser — uses JWT_SECRET for signature verification
app.use(cookieParser(env.JWT_SECRET));

// 5. Body parsers
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// 6. NoSQL injection sanitization
app.use(mongoSanitize());

// 7. Request logging
app.use(morgan("dev"));

// 8. Health endpoint — before any route mounts
app.get("/health", (_req, res) => {
  const dbState = mongoose.connection.readyState;
  // 0 = disconnected, 1 = connected, 2 = connecting, 3 = disconnecting
  if (dbState === 1) {
    res.status(200).json({ status: "ok", uptime: process.uptime(), db: "connected" });
  } else {
    res.status(503).json({ status: "error", uptime: process.uptime(), db: "disconnected" });
  }
});

// 9. Route mounts
app.use("/api", router);

// 10. Error handler (Express error middleware — 4 params)
app.use(errorHandler);

export default app;
