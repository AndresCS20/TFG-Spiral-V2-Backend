# ---- Builder stage ----
FROM node:20-alpine AS builder
WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY tsconfig.json paths.json ./
COPY src/ src/

RUN npx tsc

# Generate a minimal tsconfig.json for runtime path resolution
# tsconfig-paths/register reads tsconfig.json automatically
RUN node -e " \
  const p = JSON.parse(require('fs').readFileSync('paths.json','utf8')); \
  require('fs').writeFileSync( \
    'runtime-tsconfig.json', \
    JSON.stringify({ compilerOptions: { baseUrl: './dist', paths: p } }) \
  )"

# ---- Dev stage ----
FROM node:20-alpine AS dev
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY tsconfig.json paths.json ./
COPY src/ src/
EXPOSE 3000
CMD ["npx", "ts-node-dev", "-r", "tsconfig-paths/register", "--respawn", "src/server.ts"]

# ---- Runtime stage ----
FROM node:20-alpine
WORKDIR /app

COPY package*.json ./
RUN npm ci --only=production

COPY --from=builder /app/dist dist/
COPY --from=builder /app/runtime-tsconfig.json tsconfig.json

USER node
EXPOSE 3000

HEALTHCHECK --interval=10s --timeout=3s --start-period=20s --retries=3 \
  CMD wget --spider http://localhost:3000/health || exit 1

CMD ["node", "-r", "tsconfig-paths/register", "dist/server.js"]
