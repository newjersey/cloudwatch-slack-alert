import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { AboutPage } from "@/components/AboutPage";

describe("AboutPage", () => {
  it("renders English content", () => {
    render(<AboutPage locale="en-US" />);

    expect(screen.getByRole("heading", { level: 1, name: "About Page" })).toBeInTheDocument();
    expect(screen.getByText("This is a sample about page.")).toBeInTheDocument();
  });

  it("renders Spanish content", () => {
    render(<AboutPage locale="es-US" />);

    expect(screen.getByRole("heading", { level: 1, name: "Acerca de" })).toBeInTheDocument();
  });
});
