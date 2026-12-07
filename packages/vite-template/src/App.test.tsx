import { render, screen } from "@testing-library/react";
import { createMemoryRouter, RouterProvider } from "react-router-dom";
import { describe, expect, it } from "vitest";
import { routesConfig } from "@/routes/routesConfig";

const renderRoute = (path: string) =>
  render(<RouterProvider router={createMemoryRouter(routesConfig, { initialEntries: [path] })} />);

describe("routes", () => {
  it("renders the English home page at the root", () => {
    renderRoute("/");

    expect(
      screen.getByRole("heading", { level: 1, name: "New Jersey application template" }),
    ).toBeInTheDocument();
    expect(document.documentElement).toHaveAttribute("lang", "en-US");
  });

  it("renders the Spanish home page under its prefix", () => {
    renderRoute("/es-US");

    expect(
      screen.getByRole("heading", { level: 1, name: "Plantilla de aplicación de New Jersey" }),
    ).toBeInTheDocument();
    expect(document.documentElement).toHaveAttribute("lang", "es-US");
  });

  it("renders the About page at its English slug", () => {
    renderRoute("/about");

    expect(screen.getByRole("heading", { level: 1, name: "About Page" })).toBeInTheDocument();
  });

  it("renders the About page at its Spanish slug", () => {
    renderRoute("/es-US/quienes-somos");

    expect(screen.getByRole("heading", { level: 1, name: "Acerca de" })).toBeInTheDocument();
  });

  it("renders the English not-found page for unknown paths", () => {
    renderRoute("/missing");

    expect(screen.getByRole("heading", { level: 1, name: "Page not found" })).toBeInTheDocument();
  });

  it("renders the Spanish not-found page for unknown Spanish paths", () => {
    renderRoute("/es-US/missing");

    expect(
      screen.getByRole("heading", { level: 1, name: "Página no encontrada" }),
    ).toBeInTheDocument();
  });

  it("renders the shared page shell around every page", () => {
    const { container } = renderRoute("/");

    expect(screen.getByRole("link", { name: "Skip to main content" })).toHaveAttribute(
      "href",
      "#main-content",
    );
    expect(
      screen.getByRole("region", { name: "Official website of the State of New Jersey" }),
    ).toBeInTheDocument();
    expect(container.querySelector("header.usa-header")).toBeInTheDocument();
    expect(screen.getByRole("main")).toHaveAttribute("id", "main-content");
    expect(screen.getByRole("navigation", { name: "Primary navigation" })).toBeInTheDocument();
    expect(screen.getAllByRole("contentinfo")).toHaveLength(1);
    expect(container.querySelector("footer.usa-footer")).not.toBeInTheDocument();
    expect(screen.getByRole("region", { name: "Agency identifier" })).toBeInTheDocument();
  });
});
