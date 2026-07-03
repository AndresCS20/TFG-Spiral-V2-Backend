import { defineConfig } from "vitest/config";
import path from "path";

// Set test environment variables BEFORE any test module is evaluated.
// env.config.ts calls process.exit(1) if required vars are missing,
// so we must set them here at config load time.
process.env.MONGODB_URI = process.env.MONGODB_URI || "mongodb://localhost:27017/test";
process.env.JWT_SECRET = process.env.JWT_SECRET || "test-jwt-secret-key";
process.env.CORS_ORIGIN = process.env.CORS_ORIGIN || "http://localhost:5173";
process.env.NODE_ENV = process.env.NODE_ENV || "test";

export default defineConfig({
  test: {
    globals: true,
    environment: "node",
    coverage: {
      provider: "v8",
    },
  },
  resolve: {
    alias: {
      "@config": path.resolve(__dirname, "src/config"),
      "@controllers": path.resolve(__dirname, "src/controllers"),
      "@interfaces": path.resolve(__dirname, "src/interfaces"),
      "@models": path.resolve(__dirname, "src/models"),
      "@services": path.resolve(__dirname, "src/services"),
      "@utils": path.resolve(__dirname, "src/utils"),
    },
  },
});
