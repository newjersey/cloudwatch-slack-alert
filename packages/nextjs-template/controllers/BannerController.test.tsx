import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { BannerController } from "@/controllers/BannerController";
import { renderWithIntl } from "@/tests/renderWithIntl";

describe("BannerController", () => {
  it("opens and closes the guidance", async () => {
    renderWithIntl(<BannerController />);
    const button = screen.getByRole("button", { name: "Here’s how you know" });

    expect(button).toHaveAttribute("aria-expanded", "false");

    await userEvent.click(button);
    expect(button).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByText("Official websites use .nj.gov")).toBeVisible();

    await userEvent.click(button);
    expect(button).toHaveAttribute("aria-expanded", "false");
    expect(screen.queryByText("Official websites use .nj.gov")).not.toBeVisible();
  });
});
