/**
 * Renders the not-found page.
 */

import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import type { Locale } from "@/i18n/locales";
import { localizePath } from "@/i18n/navigation";

/** Describes the input of the not found page. */
export interface NotFoundPageProps {
  /** Locale whose content is rendered. */
  readonly locale: Locale;
}

/** Renders the not-found page. */
export const NotFoundPage = ({ locale }: NotFoundPageProps) => {
  const { t } = useTranslation("notfound", { lng: locale });

  return (
    <>
      <h1>{t("heading")}</h1>
      <p className="usa-intro">{t("message")}</p>
      <Link className="usa-button" to={localizePath("/", locale)}>
        {t("homeLink")}
      </Link>
    </>
  );
};
