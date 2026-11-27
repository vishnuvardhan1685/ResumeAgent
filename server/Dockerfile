# ─── Stage 1: install dependencies ─────────────────────────────────
FROM node:20-alpine AS deps

WORKDIR /app

# Only copy manifest files first so this layer is cached unless
# package.json/package-lock.json actually change — avoids re-running
# npm install on every source code edit.
COPY package.json package-lock.json ./
RUN npm ci --omit=dev

# ─── Stage 2: runtime image ─────────────────────────────────────────
FROM node:20-alpine

WORKDIR /app

# curl for the HEALTHCHECK below (alpine doesn't ship it by default)
RUN apk add --no-cache curl

COPY --from=deps /app/node_modules ./node_modules
COPY . .

# run as the non-root user node ships with, rather than root
USER node

EXPOSE 5000

HEALTHCHECK --interval=15s --timeout=5s --start-period=15s --retries=5 \
    CMD curl -f http://localhost:5000/health || exit 1

CMD ["node", "server.js"]
