# syntax=docker/dockerfile:1.18

FROM node:24.23.0-bookworm-slim@sha256:f3690d9da7fcdea20facb2f14f08cbd0f6e442164d8b4bae44f11e850597b48f AS base

ENV HUSKY=0
ENV NEXT_TELEMETRY_DISABLED=1
WORKDIR /workspace

RUN npm install --global pnpm@12.15.0

FROM base AS dependencies

COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
COPY packages/nextjs-template/package.json packages/nextjs-template/package.json

RUN --mount=type=cache,id=pnpm,target=/pnpm/store \
  pnpm install --filter . --filter @newjersey/nextjs-template... --frozen-lockfile --store-dir=/pnpm/store

FROM dependencies AS development

COPY packages/nextjs-template packages/nextjs-template

WORKDIR /workspace/packages/nextjs-template
EXPOSE 3000
CMD ["pnpm", "dev", "--hostname", "0.0.0.0"]

FROM dependencies AS builder

ARG SITE_URL
ENV SITE_URL=${SITE_URL}

COPY packages/nextjs-template packages/nextjs-template

RUN pnpm --filter @newjersey/nextjs-template build

FROM base AS production

ENV HOSTNAME=0.0.0.0
ENV NODE_ENV=production
ENV PORT=3000

RUN groupadd --system --gid 1001 nodejs \
  && useradd --system --uid 1001 --gid nodejs nextjs

COPY --from=builder --chown=nextjs:nodejs /workspace/packages/nextjs-template/public ./packages/nextjs-template/public
COPY --from=builder --chown=nextjs:nodejs /workspace/packages/nextjs-template/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /workspace/packages/nextjs-template/.next/static ./packages/nextjs-template/.next/static

USER nextjs
EXPOSE 3000
CMD ["node", "packages/nextjs-template/server.js"]
