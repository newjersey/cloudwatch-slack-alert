import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { NotFoundPage } from "@/components/NotFoundPage";
import { renderWithIntl } from "@/tests/renderWithIntl";

describe("NotFoundPage", () => {
  it("explains the page is missing and links to the English home page", () => {
    renderWithIntl(<NotFoundPage />);

    expect(screen.getByRole("heading", { level: 1, name: "Page not found" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Visit homepage" })).toHaveAttribute("href", "/");
  });

  it("links to the Spanish home page", () => {
    renderWithIntl(<NotFoundPage />, "es-US");

    expect(
      screen.getByRole("heading", { level: 1, name: "Página no encontrada" }),
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Visitar página principal" })).toHaveAttribute(
      "href",
      "/es-US",
    );
  });
});
