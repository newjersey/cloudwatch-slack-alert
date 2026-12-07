# syntax=docker/dockerfile:1.18

FROM node:24.22.3-bookworm-slim@sha256:873f586f3794f52281bd039bf02c048a0be08fde619338f9941bad1eb6b34530 AS base

ENV HUSKY=0
WORKDIR /workspace

RUN npm install --global pnpm@12.15.0

FROM base AS dependencies

COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
COPY packages/astro-react-template/package.json packages/astro-react-template/package.json

RUN --mount=type=cache,id=pnpm,target=/pnpm/store \
  pnpm install --filter . --filter @newjersey/astro-react-template... --frozen-lockfile --store-dir=/pnpm/store

FROM dependencies AS development

COPY packages/astro-react-template packages/astro-react-template

WORKDIR /workspace/packages/astro-react-template
EXPOSE 3000
CMD ["pnpm", "dev", "--host", "0.0.0.0"]

FROM dependencies AS builder

ARG SITE_URL
ENV SITE_URL=${SITE_URL}

COPY packages/astro-react-template packages/astro-react-template

RUN pnpm --filter @newjersey/astro-react-template build

FROM node:24.22.3-bookworm-slim@sha256:873f586f3794f52281bd039bf02c048a0be08fde619338f9941bad1eb6b34530 AS production

ENV HOST=0.0.0.0
ENV NODE_ENV=production
ENV PORT=3000
WORKDIR /app

RUN groupadd --system --gid 1001 nodejs \
  && useradd --system --uid 1001 --gid nodejs astro

COPY --from=builder --chown=astro:nodejs /workspace/packages/astro-react-template/.amplify-hosting ./.amplify-hosting

USER astro
EXPOSE 3000
CMD ["node", ".amplify-hosting/compute/default/entry.mjs"]
