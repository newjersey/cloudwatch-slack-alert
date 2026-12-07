import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { AboutPage } from "@/components/AboutPage";
import { renderWithIntl } from "@/tests/renderWithIntl";

describe("AboutPage", () => {
  it("renders English content", () => {
    renderWithIntl(<AboutPage />);

    expect(screen.getByRole("heading", { level: 1, name: "About Page" })).toBeInTheDocument();
    expect(screen.getByText("This is a sample about page.")).toBeInTheDocument();
  });

  it("renders Spanish content", () => {
    renderWithIntl(<AboutPage />, "es-US");

    expect(screen.getByRole("heading", { level: 1, name: "Acerca de" })).toBeInTheDocument();
  });
});
