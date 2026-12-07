import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { PageShell } from "@/components/PageShell";
import { renderWithIntl } from "@/tests/renderWithIntl";

describe("PageShell", () => {
  it("offers a skip link to the main content", () => {
    renderWithIntl(
      <PageShell>
        <h1>Page content</h1>
      </PageShell>,
    );

    expect(screen.getByRole("link", { name: "Skip to main content" })).toHaveAttribute(
      "href",
      "#main-content",
    );
    expect(screen.getByRole("main")).toHaveAttribute("id", "main-content");
    expect(screen.getByRole("heading", { level: 1, name: "Page content" })).toBeInTheDocument();
  });

  it("surrounds the page with the State banner, header, and identifier", () => {
    const { container } = renderWithIntl(
      <PageShell>
        <h1>Page content</h1>
      </PageShell>,
    );

    expect(
      screen.getByRole("region", { name: "Official website of the State of New Jersey" }),
    ).toBeInTheDocument();
    expect(container.querySelector("header.usa-header")).toBeInTheDocument();
    expect(screen.getByRole("navigation", { name: "Primary navigation" })).toBeInTheDocument();
    expect(screen.getByRole("contentinfo")).toBeInTheDocument();
    expect(container.querySelector("footer.usa-footer")).not.toBeInTheDocument();
    expect(screen.getByRole("region", { name: "Agency identifier" })).toBeInTheDocument();
  });

  it("renders Spanish content", () => {
    renderWithIntl(
      <PageShell>
        <h1>Contenido</h1>
      </PageShell>,
      "es-US",
    );

    expect(screen.getByRole("link", { name: "Saltar al contenido principal" })).toBeInTheDocument();
  });
});
