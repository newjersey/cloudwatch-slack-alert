import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { HomePage } from "@/pages/HomePage";
import { renderWithRouter } from "@/test/renderWithRouter";

describe("HomePage", () => {
  it("renders English content", () => {
    renderWithRouter(<HomePage locale="en-US" />);

    expect(
      screen.getByRole("heading", { level: 1, name: "New Jersey application template" }),
    ).toBeInTheDocument();
    expect(
      screen.getByText("Replace this sample content with your application."),
    ).toBeInTheDocument();
  });

  it("renders Spanish content", () => {
    renderWithRouter(<HomePage locale="es-US" />);

    expect(
      screen.getByRole("heading", { level: 1, name: "Plantilla de aplicación de New Jersey" }),
    ).toBeInTheDocument();
  });

  it("leaves navigation to the header", () => {
    renderWithRouter(<HomePage locale="en-US" />);

    expect(screen.queryByRole("link")).not.toBeInTheDocument();
  });
});
