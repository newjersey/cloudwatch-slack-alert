import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { NotFoundPage } from "@/pages/NotFoundPage";
import { renderWithRouter } from "@/test/renderWithRouter";

describe("NotFoundPage", () => {
  it("explains the page is missing and links to the English home page", () => {
    renderWithRouter(<NotFoundPage locale="en-US" />);

    expect(screen.getByRole("heading", { level: 1, name: "Page not found" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Visit homepage" })).toHaveAttribute("href", "/");
  });

  it("links to the Spanish home page", () => {
    renderWithRouter(<NotFoundPage locale="es-US" />);

    expect(
      screen.getByRole("heading", { level: 1, name: "Página no encontrada" }),
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Visitar página principal" })).toHaveAttribute(
      "href",
      "/es-US",
    );
  });
});
