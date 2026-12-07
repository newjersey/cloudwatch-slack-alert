import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { LanguageSelector } from "@/components/LanguageSelector";

describe("LanguageSelector", () => {
  it("links English pages to the Spanish home page", () => {
    render(<LanguageSelector locale="en-US" pathname="/" />);

    const link = screen.getByRole("link", { name: "Cambiar el idioma a español" });

    expect(link).toHaveAttribute("href", "/es-US");
    expect(link).toHaveAttribute("hreflang", "es-US");
    expect(link).toHaveAttribute("lang", "es-US");
    expect(screen.getByText("Español")).toHaveAttribute("lang", "es-US");
  });

  it("links English pages to the equivalent Spanish page", () => {
    render(<LanguageSelector locale="en-US" pathname="/missing" />);

    expect(screen.getByRole("link", { name: "Cambiar el idioma a español" })).toHaveAttribute(
      "href",
      "/es-US/missing",
    );
  });

  it("links Spanish pages to the equivalent English page", () => {
    render(<LanguageSelector locale="es-US" pathname="/es-US/missing" />);

    const link = screen.getByRole("link", { name: "Change language to English" });

    expect(link).toHaveAttribute("href", "/missing");
    expect(link).toHaveAttribute("hreflang", "en-US");
    expect(screen.getByText("English")).toHaveAttribute("lang", "en-US");
  });
});
