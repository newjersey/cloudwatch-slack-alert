import { screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createRef } from "react";
import { describe, expect, it, vi } from "vitest";
import { Header, type HeaderProps } from "@/components/Header";
import type { Locale } from "@/i18n/locales";
import { renderWithIntl } from "@/tests/renderWithIntl";

const renderHeader = (props: Partial<HeaderProps> = {}, locale?: Locale) =>
  renderWithIntl(
    <Header
      closeButtonRef={createRef<HTMLButtonElement>()}
      isNavigationOpen={false}
      menuButtonRef={createRef<HTMLButtonElement>()}
      onCloseNavigation={vi.fn()}
      onOpenNavigation={vi.fn()}
      pathname="/"
      {...props}
    />,
    locale,
  );

describe("Header", () => {
  it("keeps the agency name on a single line", () => {
    const { container } = renderHeader();

    expect(container.querySelector(".usa-logo__text")).toHaveClass("text-no-wrap");
  });

  it("links the agency name to the English home page", () => {
    renderHeader();

    expect(
      within(screen.getByRole("banner")).getByRole("link", {
        name: "New Jersey Innovation Authority",
      }),
    ).toHaveAttribute("href", "/");
  });

  it("links the agency name to the Spanish home page", () => {
    renderHeader({}, "es-US");

    expect(
      within(screen.getByRole("banner")).getByRole("link", {
        name: "New Jersey Innovation Authority",
      }),
    ).toHaveAttribute("href", "/es-US");
  });

  it("offers the language link", () => {
    renderHeader();

    expect(
      within(screen.getByRole("banner")).getByRole("link", { name: "Cambiar el idioma a español" }),
    ).toBeInTheDocument();
  });

  it("lists the main navigation and marks the current page", () => {
    renderHeader({ pathname: "/about" });

    const navigation = screen.getByRole("navigation", { name: "Primary navigation" });

    expect(within(navigation).getByRole("link", { name: "Home" })).toHaveAttribute("href", "/");
    expect(within(navigation).getByRole("link", { name: "Home" })).not.toHaveAttribute(
      "aria-current",
    );
    expect(within(navigation).getByRole("link", { name: "About" })).toHaveAttribute(
      "href",
      "/about",
    );
    expect(within(navigation).getByRole("link", { name: "About" })).toHaveAttribute(
      "aria-current",
      "page",
    );
  });

  it("links the main navigation to Spanish pages", () => {
    renderHeader({}, "es-US");

    const navigation = screen.getByRole("navigation", { name: "Navegación principal" });

    expect(within(navigation).getByRole("link", { name: "Inicio" })).toHaveAttribute(
      "href",
      "/es-US",
    );
    expect(within(navigation).getByRole("link", { name: "Acerca de" })).toHaveAttribute(
      "href",
      "/es-US/quienes-somos",
    );
  });

  it("reflects whether the navigation is expanded", () => {
    renderHeader({ isNavigationOpen: true });

    expect(screen.getByRole("button", { name: "Menu" })).toHaveAttribute("aria-expanded", "true");
    expect(document.querySelector("nav.usa-nav")).toHaveClass("is-visible");
    expect(document.querySelector(".usa-overlay")).toHaveClass("is-visible");
  });

  it("requests the navigation to open and close", async () => {
    const onOpenNavigation = vi.fn();
    const onCloseNavigation = vi.fn();
    renderHeader({ onCloseNavigation, onOpenNavigation });

    await userEvent.click(screen.getByRole("button", { name: "Menu" }));
    await userEvent.click(screen.getByRole("button", { name: "Close navigation", hidden: true }));
    const link = screen.getByRole("link", { name: "About", hidden: true });
    link.addEventListener("click", (event) => event.preventDefault());
    await userEvent.click(link);

    expect(onOpenNavigation).toHaveBeenCalledOnce();
    expect(onCloseNavigation).toHaveBeenCalledTimes(2);
  });
});
