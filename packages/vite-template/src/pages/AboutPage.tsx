/**
 * Renders the About page.
 */

import { useTranslation } from "react-i18next";
import type { Locale } from "@/i18n/locales";

/** Describes the input of the about page. */
export interface AboutPageProps {
  /** Locale whose content is rendered. */
  readonly locale: Locale;
}

/** Renders the About page. */
export const AboutPage = ({ locale }: AboutPageProps) => {
  const { t } = useTranslation("about", { lng: locale });

  return (
    <>
      <h1>{t("heading")}</h1>
      <p>{t("body")}</p>
    </>
  );
};
