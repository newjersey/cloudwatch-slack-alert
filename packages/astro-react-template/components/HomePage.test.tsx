import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { HomePage } from "@/components/HomePage";

describe("HomePage", () => {
  it("renders English content", () => {
    render(<HomePage locale="en-US" />);

    expect(
      screen.getByRole("heading", { level: 1, name: "New Jersey application template" }),
    ).toBeInTheDocument();
    expect(
      screen.getByText("Replace this sample content with your application."),
    ).toBeInTheDocument();
  });

  it("renders Spanish content", () => {
    render(<HomePage locale="es-US" />);

    expect(
      screen.getByRole("heading", { level: 1, name: "Plantilla de aplicación de New Jersey" }),
    ).toBeInTheDocument();
  });
});
