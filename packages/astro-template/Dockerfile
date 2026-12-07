# syntax=docker/dockerfile:1.18

FROM node:24.22.3-bookworm-slim@sha256:873f586f3794f52281bd039bf02c048a0be08fde619338f9941bad1eb6b34530 AS base

ENV HUSKY=0
WORKDIR /workspace

RUN npm install --global pnpm@12.15.0

FROM base AS dependencies

COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
COPY packages/astro-template/package.json packages/astro-template/package.json

RUN --mount=type=cache,id=pnpm,target=/pnpm/store \
  pnpm install --filter . --filter @newjersey/astro-template... --frozen-lockfile --store-dir=/pnpm/store

FROM dependencies AS development

COPY packages/astro-template packages/astro-template

WORKDIR /workspace/packages/astro-template
EXPOSE 3000
CMD ["pnpm", "dev", "--host", "0.0.0.0"]

FROM dependencies AS builder

ARG SITE_URL
ENV SITE_URL=${SITE_URL}

COPY packages/astro-template packages/astro-template

RUN pnpm --filter @newjersey/astro-template build

FROM nginxinc/nginx-unprivileged:1.31.7-alpine@sha256:b5047b9b76845eac124358373c6852377c52e4b05834a47647e955dd91cb8f1e AS production

COPY packages/astro-template/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=builder --chown=101:101 /workspace/packages/astro-template/dist /usr/share/nginx/html

EXPOSE 3000
