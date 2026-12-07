import { screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { LanguageSelector } from "@/components/LanguageSelector";
import { usePathname } from "@/i18n/navigation";
import { renderWithIntl } from "@/tests/renderWithIntl";

describe("LanguageSelector", () => {
  it("links English pages to the Spanish home page", () => {
    renderWithIntl(<LanguageSelector />);

    const link = screen.getByRole("link", { name: "Cambiar el idioma a español" });

    expect(link).toHaveAttribute("href", "/es-US");
    expect(link).toHaveAttribute("hreflang", "es-US");
    expect(link).toHaveAttribute("lang", "es-US");
    expect(screen.getByText("Español")).toHaveAttribute("lang", "es-US");
  });

  it("links English pages to the equivalent Spanish page", () => {
    vi.mocked(usePathname).mockReturnValueOnce("/about");
    renderWithIntl(<LanguageSelector />);

    expect(screen.getByRole("link", { name: "Cambiar el idioma a español" })).toHaveAttribute(
      "href",
      "/es-US/quienes-somos",
    );
  });

  it("links Spanish pages to the equivalent English page", () => {
    vi.mocked(usePathname).mockReturnValueOnce("/about");
    renderWithIntl(<LanguageSelector />, "es-US");

    const link = screen.getByRole("link", { name: "Change language to English" });

    expect(link).toHaveAttribute("href", "/about");
    expect(link).toHaveAttribute("hreflang", "en-US");
    expect(screen.getByText("English")).toHaveAttribute("lang", "en-US");
  });
});
