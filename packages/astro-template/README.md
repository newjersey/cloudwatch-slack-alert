# Astro Template

This package is the template's static-first Astro application. It demonstrates Grove's standard
page shell, locale-aware content, official USWDS browser behavior, unit tests, and focused browser
accessibility checks without React or another client UI framework.

## Package Structure

- `src/pages` defines the English and Spanish home and About pages and the static 404 page.
- `src/layouts` defines the document, Grove assets, and Grove's browser scripts.
- `src/components` contains the server-rendered Astro components.
- `content/<locale>` contains the `common`, `home`, `about`, and `notfound` JSON messages and
  `catalog.ts`.
- `i18n` defines supported locales and path utilities.
- `scripts` copies the installed Grove distribution into `public/assets/grove`.
- `tests/accessibility` contains the Playwright accessibility and behavior checks.

## Locales

English uses an unprefixed route; Spanish lives under `/es-US`:

| Language                | Route    |
| ----------------------- | -------- |
| English (United States) | `/`      |
| Spanish (United States) | `/es-US` |

Page slugs are translated. Register each page in `LOCALIZED_PATHS` in `i18n/locales.ts` and name
its Spanish file after the translated slug, such as `src/pages/es-US/quienes-somos.astro`:

| Page  | English  | Spanish                |
| ----- | -------- | ---------------------- |
| About | `/about` | `/es-US/quienes-somos` |

The language link goes to the equivalent page. The static 404 page is English only.

To add a locale, update `i18n/locales.ts` and `content/catalog.ts`, add a content directory under
`content`, add the locale's route under `src/pages`, and add its slug to each entry in
`LOCALIZED_PATHS`.

## Sitemap and Language Alternates

`/sitemap.xml` lists every page in every locale with `hreflang` alternates, and `/robots.txt`
points crawlers to it. Both are generated from `LOCALIZED_PATHS` by the endpoints `src/pages/sitemap.xml.ts` and `src/pages/robots.txt.ts` at build time, so adding a page to
`LOCALIZED_PATHS` adds it to the sitemap. The page markup does not carry alternates, so the sitemap is the only source.

Set `SITE_URL` to the deployed origin, for example `https://innovation.nj.gov`, in the build
environment. When it is unset, URLs use `http://localhost:3000`, which search engines ignore. A
value that is not an absolute http or https URL fails the build. To bake the origin into a
container image, pass `--build-arg SITE_URL=<origin>` to `docker build`.

## Grove Assets and Behavior

`@newjersey/njwds` supplies Grove's compiled CSS, JavaScript, images, fonts, and icon sprite.
Before development and builds, `scripts/syncGroveAssets.ts` copies the installed distribution into
`public/assets/grove`, so the assets always match the pinned version. The generated directory is
ignored by Git.

The document loads Grove's `uswds-init.min.js` and `uswds.min.js`. These scripts are the sole owner
of the banner's "Here's how you know" disclosure and the mobile menu. The application ships no other
browser JavaScript.

## Commands

Run commands from the repository root:

```bash
pnpm --filter @newjersey/astro-template dev
pnpm --filter @newjersey/astro-template test:watch
pnpm check
pnpm test
pnpm build
pnpm test:accessibility
```

The production build emits static files to `dist`. Amplify publishes that directory directly, while
the production Docker image serves it from an unprivileged nginx process.

Build and run this package's production container from the repository root:

```bash
docker build --file packages/astro-template/Dockerfile --target production --tag innovation-astro-template:local .
docker run --rm --publish 3000:3000 innovation-astro-template:local
```

Start its bind-mounted development container with the package-owned Compose file:

```bash
docker compose --file packages/astro-template/compose.yaml up --build
```
