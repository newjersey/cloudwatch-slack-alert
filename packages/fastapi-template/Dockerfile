# syntax=docker/dockerfile:1.18

FROM ghcr.io/astral-sh/uv:0.13.13@sha256:b22461f453ec935bce4a4c3f81f6a0b108868936a28d19ba268187a561bb27af AS uv

FROM python:3.14.10-slim-bookworm@sha256:e60ad028afdcdd14772a3d46decf0eaf616720f9102aeb4397a2045ff6718c3d AS base

ENV UV_COMPILE_BYTECODE=1
ENV UV_LINK_MODE=copy
WORKDIR /workspace/packages/fastapi-template

COPY --from=uv /uv /uvx /bin/
COPY packages/fastapi-template/pyproject.toml packages/fastapi-template/uv.lock ./

FROM base AS dependencies

RUN --mount=type=cache,target=/root/.cache/uv \
  uv sync --locked --no-install-project

FROM dependencies AS development

COPY packages/fastapi-template ./

EXPOSE 3000
CMD ["uv", "run", "--locked", "uvicorn", "fastapi_template.app:app", "--host", "0.0.0.0", "--port", "3000", "--reload"]

FROM base AS production-dependencies

RUN --mount=type=cache,target=/root/.cache/uv \
  uv sync --locked --no-dev --no-install-project

FROM production-dependencies AS production

ENV HOST=0.0.0.0
ENV PATH="/workspace/packages/fastapi-template/.venv/bin:$PATH"
ENV PORT=3000
ENV PYTHONPATH="/workspace/packages/fastapi-template/src"

COPY packages/fastapi-template/src ./src
COPY packages/fastapi-template/README.md ./

RUN groupadd --system --gid 1001 python \
  && useradd --system --uid 1001 --gid python fastapi \
  && chown --recursive fastapi:python /workspace/packages/fastapi-template

USER fastapi
EXPOSE 3000
CMD ["python", "-m", "fastapi_template.server"]
