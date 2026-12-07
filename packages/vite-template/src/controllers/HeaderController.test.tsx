import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { HeaderController } from "@/controllers/HeaderController";
import { renderWithRouter } from "@/test/renderWithRouter";

describe("HeaderController", () => {
  it("opens the navigation and focuses its close button", async () => {
    renderWithRouter(<HeaderController locale="en-US" />);
    const menuButton = screen.getByRole("button", { name: "Menu" });

    await userEvent.click(menuButton);

    expect(menuButton).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByRole("button", { name: "Close navigation" })).toHaveFocus();
  });

  it("closes the navigation with Escape and returns focus to the menu button", async () => {
    renderWithRouter(<HeaderController locale="en-US" />);
    const menuButton = screen.getByRole("button", { name: "Menu" });

    await userEvent.click(menuButton);
    await userEvent.keyboard("{Escape}");

    expect(menuButton).toHaveAttribute("aria-expanded", "false");
    expect(menuButton).toHaveFocus();
  });

  it("closes the navigation when a link is chosen", async () => {
    renderWithRouter(<HeaderController locale="en-US" />);
    const menuButton = screen.getByRole("button", { name: "Menu" });

    await userEvent.click(menuButton);
    await userEvent.click(screen.getByRole("link", { name: "About" }));

    expect(menuButton).toHaveAttribute("aria-expanded", "false");
  });

  it("closes the navigation when the language link changes the page", async () => {
    renderWithRouter(<HeaderController locale="en-US" />);
    const menuButton = screen.getByRole("button", { name: "Menu" });

    await userEvent.click(menuButton);
    await userEvent.click(screen.getByRole("link", { name: "Cambiar el idioma a español" }));

    expect(menuButton).toHaveAttribute("aria-expanded", "false");
  });

  it("marks the page being viewed", () => {
    renderWithRouter(<HeaderController locale="en-US" />, "/about");

    expect(screen.getByRole("link", { name: "About" })).toHaveAttribute("aria-current", "page");
  });
});
