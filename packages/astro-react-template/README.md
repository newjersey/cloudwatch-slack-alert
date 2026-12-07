# Astro React Server Template

This package is the template's server-rendered Astro application. It demonstrates React Islands,
Trussworks React-USWDS, Grove's standard page shell, locale-aware content, a production API route,
unit tests, and browser accessibility checks on the same server artifact deployed to AWS Amplify.

## Package Structure

- `src/pages` defines the server-rendered home, About, and 404 pages, and `/api/health`.
- `src/layouts` defines the document and Grove assets.
- `src/components/PageShell.astro` composes the page shell and its React hydration boundary.
- `components` contains the React views, rendered to HTML without hydration.
- `controllers` contains the React islands that own browser state.
- `content/<locale>` contains the `common`, `home`, `about`, and `notfound` JSON messages.
- `i18n` defines supported locales, the i18next configuration, and path utilities.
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

The language link goes to the equivalent page. Unknown paths render the localized not-found page.

To add a locale, update `i18n/locales.ts` and `i18n/config.ts`, add a content directory under
`content`, add the locale's route under `src/pages`, and add its slug to each entry in
`LOCALIZED_PATHS`.

## Sitemap and Language Alternates

`/sitemap.xml` lists every page in every locale with `hreflang` alternates, and `/robots.txt`
points crawlers to it. Both are generated from `LOCALIZED_PATHS` by the prerendered endpoints `src/pages/sitemap.xml.ts` and `src/pages/robots.txt.ts` at build time, so adding a page to
`LOCALIZED_PATHS` adds it to the sitemap. The page markup does not carry alternates, so the sitemap is the only source.

Set `SITE_URL` to the deployed origin, for example `https://innovation.nj.gov`, in the build
environment. When it is unset, URLs use `http://localhost:3000`, which search engines ignore. A
value that is not an absolute http or https URL fails the build. To bake the origin into a
container image, pass `--build-arg SITE_URL=<origin>` to `docker build`.

## React Islands and Grove

`@newjersey/njwds` supplies Grove's compiled CSS, images, fonts, and icon sprite. Before
development, builds, and accessibility tests, `scripts/syncGroveAssets.ts` copies the installed
distribution into `public/assets/grove`, so the assets always match the pinned version. The
generated directory is ignored by Git.

Astro renders every React component to HTML. Only `BannerController`, which owns the banner's
"Here's how you know" disclosure, and `HeaderController`, which owns the mobile menu, are hydrated.
The application does not load Grove or USWDS JavaScript.

## Commands

Run commands from the repository root:

```bash
pnpm --filter @newjersey/astro-react-template dev
pnpm --filter @newjersey/astro-react-template test:watch
pnpm check
pnpm test
pnpm build
pnpm test:accessibility
```

Build and run this package's production container from the repository root:

```bash
docker build --file packages/astro-react-template/Dockerfile --target production --tag innovation-astro-react-template:local .
docker run --rm --publish 3000:3000 innovation-astro-react-template:local
```

Start its bind-mounted development container with the package-owned Compose file:

```bash
docker compose --file packages/astro-react-template/compose.yaml up --build
```
