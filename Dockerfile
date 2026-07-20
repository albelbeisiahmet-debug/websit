# syntax=docker/dockerfile:1
# ──────────────────────────────────────────────────────────────
# Stage 1: install dependencies
# ──────────────────────────────────────────────────────────────
FROM node:20-alpine AS deps
RUN apk add --no-cache libc6-compat openssl
WORKDIR /app
COPY package.json package-lock.json* ./
RUN npm ci --ignore-scripts

# ──────────────────────────────────────────────────────────────
# Stage 2: build the application
# ──────────────────────────────────────────────────────────────
FROM node:20-alpine AS builder
RUN apk add --no-cache libc6-compat openssl
WORKDIR /app

COPY --from=deps /app/node_modules ./node_modules
COPY . .

ENV NEXT_TELEMETRY_DISABLED=1

# Generate Prisma client from schema (no DB connection needed)
RUN npx prisma generate

# Accept build-time env vars (Vercel/CI injects these)
ARG DATABASE_URL
ARG DATABASE_URL_UNPOOLED
ARG AUTH_SECRET
ARG NEXT_PUBLIC_SITE_URL=https://targetagency.com.tr
ARG RESEND_API_KEY
ARG CLOUDINARY_CLOUD_NAME
ARG CLOUDINARY_API_KEY
ARG CLOUDINARY_API_SECRET
ARG ANTHROPIC_API_KEY

ENV DATABASE_URL=$DATABASE_URL \
    DATABASE_URL_UNPOOLED=$DATABASE_URL_UNPOOLED \
    AUTH_SECRET=$AUTH_SECRET \
    NEXT_PUBLIC_SITE_URL=$NEXT_PUBLIC_SITE_URL \
    RESEND_API_KEY=$RESEND_API_KEY \
    CLOUDINARY_CLOUD_NAME=$CLOUDINARY_CLOUD_NAME \
    CLOUDINARY_API_KEY=$CLOUDINARY_API_KEY \
    CLOUDINARY_API_SECRET=$CLOUDINARY_API_SECRET \
    ANTHROPIC_API_KEY=$ANTHROPIC_API_KEY

RUN npm run build

# ──────────────────────────────────────────────────────────────
# Stage 3: minimal production runner
# ──────────────────────────────────────────────────────────────
FROM node:20-alpine AS runner
RUN apk add --no-cache curl
WORKDIR /app

ENV NODE_ENV=production \
    NEXT_TELEMETRY_DISABLED=1 \
    PORT=3000 \
    HOSTNAME="0.0.0.0"

RUN addgroup --system --gid 1001 nodejs && \
    adduser  --system --uid 1001 nextjs

# Copy standalone output + static assets
COPY --from=builder /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs
EXPOSE 3000

HEALTHCHECK --interval=30s --timeout=10s --start-period=30s --retries=3 \
  CMD curl -sf http://localhost:3000/api/health || exit 1

CMD ["node", "server.js"]
