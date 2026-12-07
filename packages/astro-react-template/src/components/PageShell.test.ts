// @vitest-environment node

import reactRenderer from "@astrojs/react/server.js";
import { experimental_AstroContainer as AstroContainer } from "astro/container";
import { JSDOM } from "jsdom";
import { describe, expect, it } from "vitest";
import type { Locale } from "@/i18n/locales";
import PageShell from "@/src/components/PageShell.astro";

interface RenderShellParams {
  locale: Locale;
  pathname: string;
  page?: "home" | "about" | "notfound";
}

const renderShell = async ({
  locale,
  pathname,
  page = "home",
}: RenderShellParams): Promise<Document> => {
  const container = await AstroContainer.create();
  container.addServerRenderer({ renderer: reactRenderer });
  container.addClientRenderer({
    name: "@astrojs/react",
    entrypoint: "@astrojs/react/client.js",
  });
  const html = await container.renderToString(PageShell, {
    props: { locale, page, pathname },
    slots: { default: "<h1>Page content</h1>" },
  });

  return new JSDOM(html).window.document;
};

describe("PageShell", () => {
  it("renders the English document", async () => {
    const document = await renderShell({ locale: "en-US", pathname: "/" });

    expect(document.documentElement.lang).toBe("en-US");
    expect(document.title).toBe("New Jersey application template");
    expect(document.querySelector('a.usa-skipnav[href="#main-content"]')?.textContent).toBe(
      "Skip to main content",
    );
    expect(document.querySelector("main#main-content h1")?.textContent).toBe("Page content");
    expect(document.querySelector("header.usa-header")).not.toBeNull();
    expect(document.querySelector('nav[aria-label="Primary navigation"]')).not.toBeNull();
    expect(document.querySelector("footer.usa-identifier")).not.toBeNull();
    expect(document.querySelector("footer.usa-footer")).toBeNull();
    expect(document.querySelector("body")?.className).toBe(
      "display-flex flex-column minh-viewport",
    );
    expect(document.querySelector("main")?.classList.contains("flex-fill")).toBe(true);
    expect(document.querySelector('a[hreflang="es-US"]')?.getAttribute("href")).toBe("/es-US");
  });

  it("renders the Spanish document", async () => {
    const document = await renderShell({ locale: "es-US", pathname: "/es-US" });

    expect(document.documentElement.lang).toBe("es-US");
    expect(document.querySelector("a.usa-skipnav")?.textContent).toBe(
      "Saltar al contenido principal",
    );
    expect(document.querySelector('a[hreflang="en-US"]')?.getAttribute("href")).toBe("/");
  });

  it("draws the border Grove omits when the header is wrapped in an island", async () => {
    const document = await renderShell({ locale: "en-US", pathname: "/" });
    const main = document.querySelector("main");

    expect(main?.classList.contains("desktop:border-top-1px")).toBe(true);
    expect(main?.classList.contains("desktop:border-base-lighter")).toBe(true);
  });

  it("titles the about document and marks it as the current page", async () => {
    const document = await renderShell({ locale: "en-US", pathname: "/about", page: "about" });

    expect(document.title).toBe("About Page");
    expect(document.querySelector('.usa-nav a[aria-current="page"]')?.getAttribute("href")).toBe(
      "/about",
    );
  });

  it("titles the not-found document", async () => {
    const document = await renderShell({
      locale: "es-US",
      pathname: "/es-US/missing",
      page: "notfound",
    });

    expect(document.title).toBe("Página no encontrada");
    expect(document.querySelector('a[hreflang="en-US"]')?.getAttribute("href")).toBe("/missing");
  });

  it("loads Grove CSS and hydrates only the banner and header", async () => {
    const document = await renderShell({ locale: "en-US", pathname: "/" });

    expect(document.querySelector('link[href="/assets/grove/dist/css/styles.css"]')).not.toBeNull();
    expect(document.querySelector('script[src*="uswds"]')).toBeNull();
    expect(document.querySelectorAll("astro-island")).toHaveLength(2);
  });
});
