/**
 * Renders the page shell around the routed page.
 */

import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { Outlet } from "react-router-dom";
import { Identifier } from "@/components/Identifier/Identifier";
import { BannerController } from "@/controllers/BannerController";
import { HeaderController } from "@/controllers/HeaderController";
import type { Locale } from "@/i18n/locales";

/** Describes the input of the app. */
export interface AppProps {
  /** Locale whose content is rendered. */
  readonly locale: Locale;
}

/** Renders the page shell around the routed page. */
export const App = ({ locale }: AppProps) => {
  const { t } = useTranslation("common", { lng: locale });

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  return (
    <>
      <a className="usa-skipnav" href="#main-content">
        {t("skipLink")}
      </a>
      <BannerController locale={locale} />
      <HeaderController locale={locale} />
      <main className="flex-fill" id="main-content">
        <div className="grid-container usa-section">
          <Outlet />
        </div>
      </main>
      <Identifier locale={locale} />
    </>
  );
};
