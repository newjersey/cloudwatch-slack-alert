import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { HomePage } from "@/components/HomePage";
import { renderWithIntl } from "@/tests/renderWithIntl";

describe("HomePage", () => {
  it("renders English content", () => {
    renderWithIntl(<HomePage />);

    expect(
      screen.getByRole("heading", { level: 1, name: "New Jersey application template" }),
    ).toBeInTheDocument();
    expect(
      screen.getByText("Replace this sample content with your application."),
    ).toBeInTheDocument();
  });

  it("renders Spanish content", () => {
    renderWithIntl(<HomePage />, "es-US");

    expect(
      screen.getByRole("heading", { level: 1, name: "Plantilla de aplicación de New Jersey" }),
    ).toBeInTheDocument();
  });
});
