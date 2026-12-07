import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { Banner } from "@/components/Banner";
import { renderWithIntl } from "@/tests/renderWithIntl";

const GROVE_IMAGES = "/assets/grove/dist/img";

describe("Banner", () => {
  it("is a landmark identifying the official website", () => {
    renderWithIntl(<Banner isOpen={false} onToggle={vi.fn()} />);

    expect(
      screen.getByRole("region", { name: "Official website of the State of New Jersey" }),
    ).toBeInTheDocument();
  });

  it("collapses the guidance until it is opened", () => {
    renderWithIntl(<Banner isOpen={false} onToggle={vi.fn()} />);

    const button = screen.getByRole("button", { name: "Here’s how you know" });

    expect(button).toHaveAttribute("aria-expanded", "false");
    expect(screen.queryByText("Official websites use .nj.gov")).not.toBeVisible();
  });

  it("shows the guidance when open", () => {
    renderWithIntl(<Banner isOpen onToggle={vi.fn()} />);

    const button = screen.getByRole("button", { name: "Here’s how you know" });

    expect(button).toHaveAttribute("aria-expanded", "true");
    expect(button).toHaveAttribute("aria-controls", "gov-banner");
    expect(screen.getByText("Official websites use .nj.gov")).toBeVisible();
    expect(screen.getByText("Secure .gov websites use HTTPS")).toBeVisible();
    expect(screen.getByTitle("Lock")).toBeInTheDocument();
  });

  it("requests a toggle when the button is clicked", async () => {
    const onToggle = vi.fn();
    renderWithIntl(<Banner isOpen={false} onToggle={onToggle} />);

    await userEvent.click(screen.getByRole("button", { name: "Here’s how you know" }));

    expect(onToggle).toHaveBeenCalledOnce();
  });

  it("links to the State, the governor, and updates", () => {
    const { container } = renderWithIntl(<Banner isOpen={false} onToggle={vi.fn()} />);

    expect(screen.getByRole("img", { name: "New Jersey State Seal" })).toHaveAttribute(
      "src",
      `${GROVE_IMAGES}/nj_state_seal.svg`,
    );
    expect(
      screen.getByRole("link", { name: "Official Site of the State of New Jersey" }),
    ).toHaveAttribute("href", "https://nj.gov");
    expect(screen.getByRole("link", { name: /Governor Mikie Sherrill/ })).toHaveAttribute(
      "href",
      "https://nj.gov/governor/",
    );
    expect(screen.getByRole("link", { name: "Get Updates" })).toHaveAttribute(
      "href",
      "https://nj.gov/subscribe/",
    );
    expect(container.querySelector("use")).toHaveAttribute(
      "href",
      `${GROVE_IMAGES}/sprite.svg#mail`,
    );
  });

  it("keeps the State seal at its natural size despite the padding Grove adds", () => {
    renderWithIntl(<Banner isOpen={false} onToggle={vi.fn()} />);

    expect(screen.getByRole("img", { name: "New Jersey State Seal" })).toHaveClass(
      "width-auto",
      "height-auto",
    );
    expect(screen.getByRole("img", { name: "New Jersey State Seal" })).toHaveAttribute(
      "loading",
      "eager",
    );
  });

  it.each(["en-US", "es-US"] as const)("links each official separately in %s", (locale) => {
    renderWithIntl(<Banner isOpen={false} onToggle={vi.fn()} />, locale);

    const governor = screen.getByRole("link", { name: "Governor Mikie Sherrill" });
    const lieutenant = screen.getByRole("link", { name: "Lt. Governor Shirley U. Emehelu" });

    expect(governor).toHaveAttribute("href", "https://nj.gov/governor/");
    expect(lieutenant).toHaveAttribute("href", "https://www.nj.gov/governor/admin/ltgovernor/");
    expect(governor.parentElement).toBe(lieutenant.parentElement);
    expect(governor.nextSibling?.textContent?.trim()).toBe("•");
  });

  it("renders Spanish content", () => {
    renderWithIntl(<Banner isOpen onToggle={vi.fn()} />, "es-US");

    expect(
      screen.getByRole("button", { name: "Así es como usted puede verificarlo" }),
    ).toBeInTheDocument();
    expect(screen.getByText("Los sitios web oficiales usan .nj.gov")).toBeVisible();
  });
});
