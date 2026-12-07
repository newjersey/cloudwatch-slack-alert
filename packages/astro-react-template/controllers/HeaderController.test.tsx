import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { HeaderController } from "@/controllers/HeaderController";

describe("HeaderController", () => {
  it("opens the navigation and focuses its close button", async () => {
    render(<HeaderController locale="en-US" pathname="/" />);
    const menuButton = screen.getByRole("button", { name: "Menu" });

    await userEvent.click(menuButton);

    expect(menuButton).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByRole("button", { name: "Close navigation" })).toHaveFocus();
  });

  it("closes the navigation with Escape and returns focus to the menu button", async () => {
    render(<HeaderController locale="en-US" pathname="/" />);
    const menuButton = screen.getByRole("button", { name: "Menu" });

    await userEvent.click(menuButton);
    await userEvent.keyboard("{Escape}");

    expect(menuButton).toHaveAttribute("aria-expanded", "false");
    expect(menuButton).toHaveFocus();
  });

  it("closes the navigation from its close button", async () => {
    render(<HeaderController locale="en-US" pathname="/" />);
    const menuButton = screen.getByRole("button", { name: "Menu" });

    await userEvent.click(menuButton);
    await userEvent.click(screen.getByRole("button", { name: "Close navigation" }));

    expect(menuButton).toHaveAttribute("aria-expanded", "false");
  });
});
