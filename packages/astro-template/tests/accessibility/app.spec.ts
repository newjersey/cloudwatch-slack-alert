import AxeBuilder from "@axe-core/playwright";
import { expect, type Page, test } from "@playwright/test";

const WCAG_TAGS = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"];

const openMenuIfCollapsed = async (page: Page) => {
  const menuButton = page.locator(".usa-menu-btn");

  if (await menuButton.isVisible()) {
    await expect(async () => {
      await menuButton.click();
      await expect(page.locator("nav.usa-nav")).toBeVisible({ timeout: 1000 });
    }).toPass();
  }
};

for (const path of ["/", "/es-US", "/about", "/es-US/quienes-somos"]) {
  test(`${path} has no accessibility violations`, async ({ page }) => {
    await page.goto(path);

    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    const results = await new AxeBuilder({ page }).withTags(WCAG_TAGS).analyze();
    expect(results.violations).toEqual([]);
  });
}

test("the banner guidance opens and closes", async ({ page }) => {
  await page.goto("/");
  const button = page.getByRole("button", { name: "Here’s how you know" });
  const guidance = page.getByText("Official websites use .nj.gov");

  await expect(guidance).toBeHidden();
  await button.click();
  await expect(button).toHaveAttribute("aria-expanded", "true");
  await expect(guidance).toBeVisible();
  const results = await new AxeBuilder({ page }).withTags(WCAG_TAGS).analyze();
  expect(results.violations).toEqual([]);
  const scrollWidth = await page.evaluate(() => document.documentElement.scrollWidth);
  expect(scrollWidth).toBeLessThanOrEqual(page.viewportSize()?.width ?? 0);
  await button.click();
  await expect(button).toHaveAttribute("aria-expanded", "false");
  await expect(guidance).toBeHidden();
});

test("the main navigation opens the About page", async ({ page }) => {
  await page.goto("/");
  await openMenuIfCollapsed(page);

  if (await page.locator(".usa-menu-btn").isVisible()) {
    await expect(page.getByRole("button", { name: "Close navigation" })).toBeFocused();
    const results = await new AxeBuilder({ page }).withTags(WCAG_TAGS).analyze();
    expect(results.violations).toEqual([]);
  }

  await page
    .getByRole("navigation", { name: "Primary navigation" })
    .getByRole("link", { name: "About" })
    .click();
  await expect(page).toHaveURL("/about");
  await expect(page.getByRole("heading", { level: 1, name: "About Page" })).toBeVisible();
});

test("the main navigation closes with Escape", async ({ page }) => {
  await page.goto("/");
  const menuButton = page.locator(".usa-menu-btn");
  test.skip(!(await menuButton.isVisible()), "The menu button only appears on narrow viewports.");

  await openMenuIfCollapsed(page);
  const closeButton = page.getByRole("button", { name: "Close navigation" });
  await expect(closeButton).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(closeButton).toBeHidden();
  await expect(menuButton).toBeFocused();
});

test("the language link opens the equivalent page", async ({ page }) => {
  await page.goto("/");
  await openMenuIfCollapsed(page);
  await page.locator('a[hreflang="es-US"]').click();
  await expect(page).toHaveURL("/es-US");
  await expect(page.locator("html")).toHaveAttribute("lang", "es-US");

  await openMenuIfCollapsed(page);
  await page.locator('a[hreflang="en-US"]').click();
  await expect(page).toHaveURL("/");
  await expect(page.locator("html")).toHaveAttribute("lang", "en-US");
});

test("the language link keeps the translated About page", async ({ page }) => {
  await page.goto("/about");
  await openMenuIfCollapsed(page);
  await page.locator('a[hreflang="es-US"]').click();
  await expect(page).toHaveURL("/es-US/quienes-somos");
  await expect(page.getByRole("heading", { level: 1, name: "Acerca de" })).toBeVisible();

  await openMenuIfCollapsed(page);
  await page.locator('a[hreflang="en-US"]').click();
  await expect(page).toHaveURL("/about");
});

test("an unknown page shows the not-found page", async ({ page }) => {
  await page.goto("/does-not-exist");

  await expect(page.getByRole("heading", { level: 1, name: "Page not found" })).toBeVisible();
});
