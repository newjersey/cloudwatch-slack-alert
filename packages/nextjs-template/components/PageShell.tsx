/**
 * Renders the skip link, banner, header, and identifier around a page.
 */

import { useTranslations } from "next-intl";
import type { ReactNode } from "react";

import { Identifier } from "@/components/Identifier";
import { BannerController } from "@/controllers/BannerController";
import { HeaderController } from "@/controllers/HeaderController";

/** Describes the input of the page shell. */
export interface PageShellProps {
  /** Content rendered within the component. */
  readonly children: ReactNode;
}

/** Renders the skip link, banner, header, and identifier around a page. */
export const PageShell = ({ children }: PageShellProps) => {
  const t = useTranslations("common");

  return (
    <>
      <a className="usa-skipnav" href="#main-content">
        {t("skipLink")}
      </a>
      <BannerController />
      <HeaderController />
      <main className="flex-fill" id="main-content">
        <div className="grid-container usa-section">{children}</div>
      </main>
      <Identifier />
    </>
  );
};
