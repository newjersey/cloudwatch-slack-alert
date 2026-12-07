# Vite Template

This package is the template's Vite React and TypeScript single-page application. It demonstrates
Grove's standard page shell, locale-aware React Router routes, i18next translations, Trussworks
React-USWDS components, unit tests, and focused browser accessibility checks.

## Package Structure

- `src/main.tsx` bootstraps the React app, initializes i18next, and mounts the router.
- `src/App.tsx` renders the page shell and sets the document language for the active route.
- `src/components` contains stateless Grove and Trussworks presentation components.
- `src/controllers` contains the components that own interaction state.
- `src/pages` contains page-level components rendered by the route tree.
- `src/routes` defines the locale routes.
- `src/i18n` defines supported locales, the i18next configuration, and locale-aware path utilities.
- `content/<locale>` contains JSON message files per locale: `common`, `home`, `about`, `pages`,
  and `notfound`.
- `scripts` copies Grove's images from the installed `@newjersey/njwds` package.
- `e2e` contains the Playwright accessibility and behavior checks.

## Locales and Routing

Supported locales are defined in `src/i18n/locales.ts`. English is the default and has no route
prefix; Spanish lives under `/es-US`.

| Locale                  | Route prefix |
| ----------------------- | ------------ |
| English (United States) | none         |
| Spanish (United States) | `/es-US`     |

Page slugs are translated through `LOCALIZED_PATHS` in `src/i18n/locales.ts`, and the language link
goes to the equivalent page:

| Page  | English  | Spanish                |
| ----- | -------- | ---------------------- |
| About | `/about` | `/es-US/quienes-somos` |

Unknown paths render the localized not-found page.

Adding a locale requires one entry in `SUPPORTED_LOCALES`, a content directory under
`content/<locale>`, its resources in `src/i18n/config.ts`, and its slug in each entry of
`LOCALIZED_PATHS`.

## Sitemap and Language Alternates

`/sitemap.xml` lists every page in every locale with `hreflang` alternates, and `/robots.txt`
points crawlers to it. Both are generated from `LOCALIZED_PATHS` by `scripts/writeSitemap.ts`, which `pnpm build` runs after `vite build` at build time, so adding a page to
`LOCALIZED_PATHS` adds it to the sitemap. Every route serves the same `index.html`, so the page cannot carry per-route alternates and the sitemap is the only source.

Set `SITE_URL` to the deployed origin, for example `https://innovation.nj.gov`, in the build
environment. When it is unset, URLs use `http://localhost:3000`, which search engines ignore. A
value that is not an absolute http or https URL fails the build. To bake the origin into a
container image, pass `--build-arg SITE_URL=<origin>` to `docker build`.

## Internationalization

Components read translations through `useTranslation` from `react-i18next`. Each locale route
wraps its page in `LocaleProvider`, which supplies an i18next instance for that locale so the first
render is already in the right language.

## Design Decisions

**Locale codes use BCP 47 region tags (`en-US`, not `en`).** This distinguishes regional variants,
matches the `lang` attribute format expected by browsers and assistive technology, and keeps locale
codes consistent across content files, i18next configuration, route prefixes, and `hreflang`.

**Content is stored in JSON files.** All user-facing copy lives in `content/<locale>/*.json`. JSON
is intentionally chosen for future compatibility with a CMS.

## Grove and Trussworks

`@newjersey/njwds` supplies Grove's compiled CSS. Its images and icon sprite are copied from the
installed package into the ignored `public/assets/grove` directory before development, builds, and
browser tests, so they always match the pinned version.

Components render Grove's markup. The banner's "Here's how you know" disclosure uses Trussworks
React-USWDS components with state owned by `BannerController`. `HeaderController` owns the mobile
menu. The application does not load USWDS JavaScript.

## Commands

Run commands from the repository root:

```bash
pnpm --filter @newjersey/vite-template dev
pnpm --filter @newjersey/vite-template test:watch
pnpm --filter @newjersey/vite-template preview
pnpm check
pnpm test
pnpm build
pnpm test:accessibility
```

Vite's preview server is for local verification, not production hosting. Amplify publishes `dist`
as static files and requires a 200 rewrite from extensionless application routes to `index.html`.
The production Docker image serves the same build through an unprivileged nginx process.

Build and run the production container from the repository root:

```bash
docker build --file packages/vite-template/Dockerfile --target production --tag innovation-vite-template:local .
docker run --rm --publish 3000:3000 innovation-vite-template:local
```

Start its bind-mounted development container with:

```bash
docker compose --file packages/vite-template/compose.yaml up --build
```
