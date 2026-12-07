import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { AboutPage } from "@/pages/AboutPage";
import { renderWithRouter } from "@/test/renderWithRouter";

describe("AboutPage", () => {
  it("renders English content", () => {
    renderWithRouter(<AboutPage locale="en-US" />);

    expect(screen.getByRole("heading", { level: 1, name: "About Page" })).toBeInTheDocument();
    expect(screen.getByText("This is a sample about page.")).toBeInTheDocument();
  });

  it("renders Spanish content", () => {
    renderWithRouter(<AboutPage locale="es-US" />);

    expect(screen.getByRole("heading", { level: 1, name: "Acerca de" })).toBeInTheDocument();
  });

  it("leaves navigation to the header", () => {
    renderWithRouter(<AboutPage locale="en-US" />);

    expect(screen.queryByRole("link")).not.toBeInTheDocument();
  });
});
