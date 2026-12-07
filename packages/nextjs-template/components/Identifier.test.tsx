import { screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Identifier } from "@/components/Identifier";
import { renderWithIntl } from "@/tests/renderWithIntl";

describe("Identifier", () => {
  it("identifies the State as the parent agency", () => {
    renderWithIntl(<Identifier />);

    const masthead = screen.getByRole("region", { name: "Agency identifier" });

    expect(within(masthead).getByRole("img", { name: "State of New Jersey logo" })).toHaveAttribute(
      "src",
      "/assets/grove/dist/img/nj-logo-gray-20.png",
    );
    expect(masthead).toHaveTextContent("An official website of the State of New Jersey.");
    expect(within(masthead).getByRole("link", { name: "State of New Jersey" })).toHaveAttribute(
      "href",
      "https://nj.gov",
    );
  });

  it("is the page footer", () => {
    renderWithIntl(<Identifier />);

    expect(screen.getByRole("contentinfo")).toHaveClass("usa-identifier");
  });

  it("lists the required links", () => {
    renderWithIntl(<Identifier />);

    const links = within(screen.getByRole("navigation", { name: "Important links" })).getAllByRole(
      "link",
    );

    expect(links.map((link) => [link.textContent, link.getAttribute("href")])).toEqual([
      ["Governor Mikie Sherrill", "https://nj.gov/governor/"],
      ["Lt. Governor Shirley U. Emehelu", "https://www.nj.gov/governor/admin/ltgovernor/"],
      ["NJ Home", "https://nj.gov"],
      ["Services A to Z", "https://nj.gov/nj/gov/njgov/alphaserv.html"],
      ["Departments/Agencies", "https://nj.gov/nj/gov/deptserv/"],
      ["FAQs", "https://nj.gov/faqs/"],
      ["Contact Us", "https://nj.gov/nj/feedback.html"],
      ["Privacy Notice", "https://nj.gov/nj/privacy.html"],
      ["Legal Statement & Disclaimers", "https://nj.gov/nj/legal.html"],
      ["Accessibility", "https://nj.gov/nj/accessibility.html"],
      ["Open Public Records Act (OPRA)", "https://nj.gov/opra/"],
    ]);
  });

  it("shows the current year in the copyright notice", () => {
    renderWithIntl(<Identifier />);

    expect(screen.getByRole("region", { name: "Copyright" })).toHaveTextContent(
      `© ${new Date().getFullYear()} State of New Jersey`,
    );
  });

  it("renders Spanish content", () => {
    renderWithIntl(<Identifier />, "es-US");

    expect(screen.getByRole("navigation", { name: "Enlaces importantes" })).toBeInTheDocument();
    expect(screen.getByRole("region", { name: "Derechos de autor" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Governor Mikie Sherrill" })).toHaveAttribute(
      "href",
      "https://nj.gov/governor/",
    );
  });
});
