import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { NextIntlClientProvider } from "next-intl";
import { describe, expect, it, vi } from "vitest";
import { HeaderController } from "@/controllers/HeaderController";
import { loadMessages } from "@/i18n/messages";
import { usePathname } from "@/i18n/navigation";
import { renderWithIntl } from "@/tests/renderWithIntl";

describe("HeaderController", () => {
  it("opens the navigation and focuses its close button", async () => {
    renderWithIntl(<HeaderController />);
    const menuButton = screen.getByRole("button", { name: "Menu" });

    await userEvent.click(menuButton);

    expect(menuButton).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByRole("button", { name: "Close navigation" })).toHaveFocus();
  });

  it("closes the navigation with Escape and returns focus to the menu button", async () => {
    renderWithIntl(<HeaderController />);
    const menuButton = screen.getByRole("button", { name: "Menu" });

    await userEvent.click(menuButton);
    await userEvent.keyboard("{Escape}");

    expect(menuButton).toHaveAttribute("aria-expanded", "false");
    expect(menuButton).toHaveFocus();
  });

  it("closes the navigation when a link is chosen", async () => {
    renderWithIntl(<HeaderController />);
    const menuButton = screen.getByRole("button", { name: "Menu" });

    await userEvent.click(menuButton);
    const link = screen.getByRole("link", { name: "About" });
    link.addEventListener("click", (event) => event.preventDefault());
    await userEvent.click(link);

    expect(menuButton).toHaveAttribute("aria-expanded", "false");
  });

  it("closes the navigation when the page changes", async () => {
    const page = () => (
      <NextIntlClientProvider locale="en-US" messages={loadMessages("en-US")}>
        <HeaderController />
      </NextIntlClientProvider>
    );
    vi.mocked(usePathname).mockReturnValue("/");
    const { rerender } = render(page());
    const menuButton = screen.getByRole("button", { name: "Menu" });

    await userEvent.click(menuButton);
    expect(menuButton).toHaveAttribute("aria-expanded", "true");

    vi.mocked(usePathname).mockReturnValue("/about");
    rerender(page());

    expect(menuButton).toHaveAttribute("aria-expanded", "false");
    vi.mocked(usePathname).mockReturnValue("/");
  });

  it("marks the page being viewed", () => {
    vi.mocked(usePathname).mockReturnValueOnce("/about");
    renderWithIntl(<HeaderController />);

    expect(screen.getByRole("link", { name: "About" })).toHaveAttribute("aria-current", "page");
  });
});
