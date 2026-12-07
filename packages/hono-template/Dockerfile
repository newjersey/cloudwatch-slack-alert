# syntax=docker/dockerfile:1.18

FROM node:24.23.0-bookworm-slim@sha256:f3690d9da7fcdea20facb2f14f08cbd0f6e442164d8b4bae44f11e850597b48f AS base

ENV HUSKY=0
WORKDIR /workspace

RUN npm install --global pnpm@12.15.0

FROM base AS dependencies

COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
COPY packages/hono-template/package.json packages/hono-template/package.json

RUN --mount=type=cache,id=pnpm,target=/pnpm/store \
  pnpm install --filter . --filter @newjersey/hono-template... --frozen-lockfile --store-dir=/pnpm/store

FROM dependencies AS development

COPY packages/hono-template packages/hono-template

WORKDIR /workspace/packages/hono-template
EXPOSE 3000
CMD ["pnpm", "dev"]

FROM dependencies AS builder

COPY packages/hono-template packages/hono-template

RUN pnpm --filter @newjersey/hono-template build

FROM node:24.23.0-bookworm-slim@sha256:f3690d9da7fcdea20facb2f14f08cbd0f6e442164d8b4bae44f11e850597b48f AS production

ENV HOST=0.0.0.0
ENV NODE_ENV=production
ENV PORT=3000
WORKDIR /app

RUN groupadd --system --gid 1001 nodejs \
  && useradd --system --uid 1001 --gid nodejs hono

COPY --from=builder --chown=hono:nodejs /workspace/packages/hono-template/dist/server.mjs ./dist/server.mjs

USER hono
EXPOSE 3000
CMD ["node", "dist/server.mjs"]
