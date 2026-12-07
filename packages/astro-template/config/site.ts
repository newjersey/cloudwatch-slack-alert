export const DEFAULT_SITE_ORIGIN = "http://localhost:3000";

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

// biome-ignore lint/style/noProcessEnv: Site configuration is a process boundary.
export const SITE_ORIGIN = resolveSiteOrigin(process.env.SITE_URL);
