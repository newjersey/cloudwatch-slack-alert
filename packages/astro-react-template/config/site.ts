/**
 * Resolves the public origin that absolute URLs, such as sitemap entries, are built from.
 */

/** Origin used when SITE_URL is not set, matching the local development server. */
export const DEFAULT_SITE_ORIGIN = "http://localhost:3000";

/**
 * Resolves the public origin from the SITE_URL setting.
 *
 * @param value Configured SITE_URL, if any.
 * @returns The origin of the configured URL, or the local development origin when unset.
 * @throws When the value is not an absolute http or https URL.
 */
export const resolveSiteOrigin = (value: string | undefined): string => {
  if (!value) {
    return DEFAULT_SITE_ORIGIN;
  }

  const url = URL.canParse(value) ? new URL(value) : null;

  if (url?.protocol !== "http:" && url?.protocol !== "https:") {
    throw new Error(`SITE_URL must be an absolute http or https URL, received "${value}".`);
  }

  return url.origin;
};

/** Public origin of the deployed application. */
// biome-ignore lint/style/noProcessEnv: Site configuration is a process boundary.
export const SITE_ORIGIN = resolveSiteOrigin(process.env.SITE_URL);
