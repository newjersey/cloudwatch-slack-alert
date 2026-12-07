# Next.js Template

This package is the template's Next.js App Router application. It demonstrates Grove's standard
page shell, locale-aware content, Trussworks React-USWDS components, React-owned interactions, unit
tests, and focused browser accessibility checks.

## Package Structure

- `app/[locale]` composes the locale layout, the home and About pages, and not-found handling.
- `components` contains the Grove presentation components.
- `controllers` contains the components that own interaction state.
- `content/<locale>` contains the `common`, `home`, `about`, and `notfound` JSON messages.
- `i18n` defines supported locales, next-intl routing, navigation, and message loading.
- `scripts` copies the installed Grove distribution into `public/assets/grove`.
- `tests/accessibility` contains the Playwright accessibility and behavior checks.

## Locales

English uses an unprefixed route; Spanish lives under `/es-US`:

| Language                | Route    |
| ----------------------- | -------- |
| English (United States) | `/`      |
| Spanish (United States) | `/es-US` |

Page slugs are translated. Register each page in `LOCALIZED_PATHS` in `i18n/locales.ts`; next-intl
serves the translated slug and the language link goes to the equivalent page:

| Page  | English  | Spanish                |
| ----- | -------- | ---------------------- |
| About | `/about` | `/es-US/quienes-somos` |

Unknown paths render the localized not-found page.

To add a locale, update `i18n/locales.ts` and `i18n/messages.ts`, add a content directory under
`content`, and add the locale's slug to each entry in `LOCALIZED_PATHS`.

## Sitemap and Language Alternates

`/sitemap.xml` lists every page in every locale with `hreflang` alternates, and `/robots.txt`
points crawlers to it. Both are generated from `routing.pathnames` through `app/sitemap.ts` and `app/robots.ts` at build time, so adding a page to
`LOCALIZED_PATHS` adds it to the sitemap. `alternateLinks` is off in `i18n/routing.ts` so the sitemap is the only source of alternates.

Set `SITE_URL` to the deployed origin, for example `https://innovation.nj.gov`, in the build
environment. When it is unset, URLs use `http://localhost:3000`, which search engines ignore. A
value that is not an absolute http or https URL fails the build. To bake the origin into a
container image, pass `--build-arg SITE_URL=<origin>` to `docker build`.

## Grove Assets

`@newjersey/njwds` is the source of Grove's compiled CSS, images, fonts, and icon sprite. Before
development, builds, production startup, and accessibility tests, `scripts/syncGroveAssets.ts`
copies the installed distribution into `public/assets/grove`, so the assets always match the pinned
version. The generated directory is ignored by Git.

The banner's "Here's how you know" disclosure uses Trussworks React-USWDS components with state
owned by `BannerController`. `HeaderController` owns the mobile menu. The application does not load
USWDS JavaScript.

## Commands

Run commands from the repository root:

```bash
pnpm --filter @newjersey/nextjs-template dev
pnpm --filter @newjersey/nextjs-template test:watch
pnpm check
pnpm test
pnpm build
pnpm test:accessibility
```

The production build uses Next.js standalone output. The Dockerfile installs the exact pnpm version
with npm because Node.js 26 does not bundle Corepack, then uses a BuildKit cache mount for pnpm's
store. The root Amplify build specification installs the same pnpm version and builds this package
from the workspace root.

Build and run this package's production container from the repository root:

```bash
docker build --file packages/nextjs-template/Dockerfile --target production --tag innovation-nextjs-template:local .
docker run --rm --publish 3000:3000 innovation-nextjs-template:local
```

Start its bind-mounted development container with the package-owned Compose file:

```bash
docker compose --file packages/nextjs-template/compose.yaml up --build
```
