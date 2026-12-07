/**
 * Renders the home page.
 */

import { useTranslation } from "react-i18next";
import type { Locale } from "@/i18n/locales";

/** Describes the input of the home page. */
export interface HomePageProps {
  /** Locale whose content is rendered. */
  readonly locale: Locale;
}

/** Renders the home page. */
export const HomePage = ({ locale }: HomePageProps) => {
  const { t } = useTranslation("home", { lng: locale });

  return (
    <>
      <h1>{t("heading")}</h1>
      <p>{t("body")}</p>
    </>
  );
};
