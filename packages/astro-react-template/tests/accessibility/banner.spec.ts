import { expect, test } from "@playwright/test";

for (const path of ["/", "/es-US"]) {
  test(`${path} serves the Grove banner and official links`, async ({ page }) => {
    await page.goto(path);

    const banner = page.locator(".nj-banner");
    const governor = banner.locator('a[href="https://nj.gov/governor/"]');
    const lieutenant = banner.locator('a[href="https://www.nj.gov/governor/admin/ltgovernor/"]');
    const seal = banner.locator("img.nj-banner__header-seal");

    await expect(governor).toHaveText("Governor Mikie Sherrill");
    await expect(lieutenant).toHaveText("Lt. Governor Shirley U. Emehelu");
    await expect(
      page.locator(".usa-identifier").getByRole("link", { name: "Governor Mikie Sherrill" }),
    ).toHaveAttribute("href", "https://nj.gov/governor/");
    await expect(seal).toHaveAttribute("src", "/assets/grove/dist/img/nj_state_seal.svg");
    await expect(seal).toBeVisible();
    await expect
      .poll(() => seal.evaluate((image: HTMLImageElement) => image.naturalWidth))
      .toBeGreaterThan(0);

    if ((page.viewportSize()?.width ?? 0) >= 736) {
      await expect(governor).toBeVisible();
      await expect(lieutenant).toBeVisible();
      await governor.focus();
      await page.keyboard.press("Tab");
      await expect(lieutenant).toBeFocused();
    } else {
      await expect(governor).toBeHidden();
      await expect(lieutenant).toBeHidden();
    }
  });
}
