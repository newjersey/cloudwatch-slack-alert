import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { LanguageSelector } from "@/components/LanguageSelector/LanguageSelector";
import { renderWithRouter } from "@/test/renderWithRouter";

describe("LanguageSelector", () => {
  it("links English pages to the Spanish home page", () => {
    renderWithRouter(<LanguageSelector locale="en-US" />);

    const link = screen.getByRole("link", { name: "Cambiar el idioma a español" });

    expect(link).toHaveAttribute("href", "/es-US");
    expect(link).toHaveAttribute("hreflang", "es-US");
    expect(link).toHaveAttribute("lang", "es-US");
    expect(screen.getByText("Español")).toHaveAttribute("lang", "es-US");
  });

  it("links English pages to the equivalent Spanish page", () => {
    renderWithRouter(<LanguageSelector locale="en-US" />, "/missing");

    expect(screen.getByRole("link", { name: "Cambiar el idioma a español" })).toHaveAttribute(
      "href",
      "/es-US/missing",
    );
  });

  it("links translated pages to their translated slug", () => {
    renderWithRouter(<LanguageSelector locale="en-US" />, "/about");

    expect(screen.getByRole("link", { name: "Cambiar el idioma a español" })).toHaveAttribute(
      "href",
      "/es-US/quienes-somos",
    );
  });

  it("links translated Spanish pages back to the English slug", () => {
    renderWithRouter(<LanguageSelector locale="es-US" />, "/es-US/quienes-somos");

    expect(screen.getByRole("link", { name: "Change language to English" })).toHaveAttribute(
      "href",
      "/about",
    );
  });

  it("links Spanish pages to the equivalent English page", () => {
    renderWithRouter(<LanguageSelector locale="es-US" />, "/es-US/missing");

    const link = screen.getByRole("link", { name: "Change language to English" });

    expect(link).toHaveAttribute("href", "/missing");
    expect(link).toHaveAttribute("hreflang", "en-US");
    expect(screen.getByText("English")).toHaveAttribute("lang", "en-US");
  });
});
