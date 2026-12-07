/**
 * Renders the link to the equivalent page in the other language.
 */

import { useTranslation } from "react-i18next";
import { Link, useLocation } from "react-router-dom";
import type { Locale } from "@/i18n/locales";
import { delocalizePath, localizePath, otherLocale } from "@/i18n/navigation";

/** Describes the input of the language selector. */
export interface LanguageSelectorProps {
  /** Locale whose content is rendered. */
  readonly locale: Locale;
}

/** Renders the link to the equivalent page in the other language. */
export const LanguageSelector = ({ locale }: LanguageSelectorProps) => {
  const { t } = useTranslation("common", { lng: locale });
  const { pathname } = useLocation();
  const target = otherLocale(locale);

  return (
    <div className="padding-2 desktop:padding-0 desktop:margin-left-2">
      <Link
        aria-label={t("language.ariaLabel")}
        className="usa-button usa-button--outline"
        hrefLang={target}
        lang={target}
        to={localizePath(delocalizePath(pathname), target)}
      >
        <span lang={target}>{t("language.label")}</span>
      </Link>
    </div>
  );
};
