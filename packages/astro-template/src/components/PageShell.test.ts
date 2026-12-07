// @vitest-environment node

import { experimental_AstroContainer as AstroContainer } from "astro/container";
import { JSDOM } from "jsdom";
import { describe, expect, it } from "vitest";
import type { Locale } from "@/i18n/locales";
import PageShell from "@/src/components/PageShell.astro";

interface RenderShellParams {
  locale: Locale;
  page?: "home" | "about" | "notfound";
}

const renderShell = async ({ locale, page = "home" }: RenderShellParams): Promise<Document> => {
  const container = await AstroContainer.create();
  const html = await container.renderToString(PageShell, {
    props: { locale, page },
    slots: { default: "<h1>Page content</h1>" },
  });

  return new JSDOM(html).window.document;
};

describe("PageShell", () => {
  it("renders the English document", async () => {
    const document = await renderShell({ locale: "en-US" });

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
    expect(document.querySelector(".usa-identifier")).not.toBeNull();
  });

  it("keeps the agency name on a single line", async () => {
    const document = await renderShell({ locale: "en-US" });

    expect(document.querySelector(".usa-logo__text")?.classList.contains("text-no-wrap")).toBe(
      true,
    );
  });

  it("renders the Spanish document", async () => {
    const document = await renderShell({ locale: "es-US" });

    expect(document.documentElement.lang).toBe("es-US");
    expect(document.querySelector("a.usa-skipnav")?.textContent).toBe(
      "Saltar al contenido principal",
    );
  });

  it("titles the about document and marks it as the current page", async () => {
    const document = await renderShell({ locale: "en-US", page: "about" });

    expect(document.title).toBe("About Page");
    expect(document.querySelector('.usa-nav a[aria-current="page"]')?.getAttribute("href")).toBe(
      "/about",
    );
    expect(document.querySelector('a[hreflang="es-US"]')?.getAttribute("href")).toBe(
      "/es-US/quienes-somos",
    );
  });

  it("lists the main navigation in each language", async () => {
    const english = await renderShell({ locale: "en-US" });
    const spanish = await renderShell({ locale: "es-US" });

    const hrefs = (document: Document) =>
      [...document.querySelectorAll(".usa-nav__primary a")].map((link) => [
        link.textContent?.trim(),
        link.getAttribute("href"),
      ]);

    expect(hrefs(english)).toEqual([
      ["Home", "/"],
      ["About", "/about"],
    ]);
    expect(hrefs(spanish)).toEqual([
      ["Inicio", "/es-US"],
      ["Acerca de", "/es-US/quienes-somos"],
    ]);
  });

  it("titles the not-found document", async () => {
    const document = await renderShell({ locale: "en-US", page: "notfound" });

    expect(document.title).toBe("Page not found");
  });

  it("links to the other language", async () => {
    const english = await renderShell({ locale: "en-US" });
    const spanish = await renderShell({ locale: "es-US" });

    const toSpanish = english.querySelector('a[hreflang="es-US"]');
    const toEnglish = spanish.querySelector('a[hreflang="en-US"]');

    expect(toSpanish?.getAttribute("href")).toBe("/es-US");
    expect(toSpanish?.getAttribute("lang")).toBe("es-US");
    expect(toSpanish?.getAttribute("aria-label")).toBe("Cambiar el idioma a español");
    expect(toSpanish?.querySelector("span")?.textContent).toBe("Español");
    expect(toEnglish?.getAttribute("href")).toBe("/");
    expect(toEnglish?.getAttribute("aria-label")).toBe("Change language to English");
  });

  it("collapses the banner guidance for Grove's behavior to open", async () => {
    const document = await renderShell({ locale: "en-US" });
    const button = document.querySelector("button.usa-banner__button");
    const guidance = document.querySelector("#gov-banner");

    expect(button?.textContent?.trim()).toBe("Here’s how you know");
    expect(button?.getAttribute("aria-expanded")).toBe("false");
    expect(button?.getAttribute("aria-controls")).toBe("gov-banner");
    expect(guidance?.hasAttribute("hidden")).toBe(true);
    expect(guidance?.textContent).toContain("Official websites use .nj.gov");
    expect(guidance?.querySelector("strong")?.textContent).toBe("Official websites use .nj.gov");
    expect(guidance?.querySelector("svg title")?.textContent).toBe("Lock");
  });

  it.each(["en-US", "es-US"] as const)("links each official separately in %s", async (locale) => {
    const document = await renderShell({ locale });
    const governor = document.querySelector('.nj-banner a[href="https://nj.gov/governor/"]');
    const lieutenant = document.querySelector(
      '.nj-banner a[href="https://www.nj.gov/governor/admin/ltgovernor/"]',
    );

    expect(governor?.textContent?.trim()).toBe("Governor Mikie Sherrill");
    expect(lieutenant?.textContent?.trim()).toBe("Lt. Governor Shirley U. Emehelu");
    expect(governor?.parentElement).toBe(lieutenant?.parentElement);
    expect(governor?.nextSibling?.textContent?.trim()).toBe("•");
  });

  it("links the State seal, governor, and updates", async () => {
    const document = await renderShell({ locale: "en-US" });
    const banner = document.querySelector(".nj-banner");

    expect(banner?.querySelector("img")?.getAttribute("src")).toBe(
      "/assets/grove/dist/img/nj_state_seal.svg",
    );
    expect(banner?.querySelector('a[href="https://nj.gov/governor/"]')).not.toBeNull();
    expect(banner?.querySelector('a[href="https://nj.gov/subscribe/"]')?.textContent).toContain(
      "Get Updates",
    );
  });

  it.each(["en-US", "es-US"] as const)(
    "lists the required identifier links in %s",
    async (locale) => {
      const document = await renderShell({ locale });
      const links = document.querySelectorAll(".usa-identifier__required-link");

      expect(links).toHaveLength(11);
      expect(links[0]?.textContent?.trim()).toBe("Governor Mikie Sherrill");
      expect(links[0]?.getAttribute("href")).toBe("https://nj.gov/governor/");
      expect(links[1]?.textContent?.trim()).toBe("Lt. Governor Shirley U. Emehelu");
      expect(links[1]?.getAttribute("href")).toBe("https://www.nj.gov/governor/admin/ltgovernor/");
      expect(document.querySelector(".usa-identifier__usagov-description")?.textContent).toContain(
        `© ${new Date().getFullYear()} State of New Jersey`,
      );
    },
  );

  it("loads Grove CSS and JavaScript without a client framework", async () => {
    const document = await renderShell({ locale: "en-US" });

    expect(document.querySelector('link[href="/assets/grove/dist/css/styles.css"]')).not.toBeNull();
    expect(
      document.querySelector('script[src="/assets/grove/dist/js/uswds-init.min.js"]'),
    ).not.toBeNull();
    expect(
      document.querySelector('script[src="/assets/grove/dist/js/uswds.min.js"]'),
    ).not.toBeNull();
    expect(document.querySelector("astro-island")).toBeNull();
  });
});
