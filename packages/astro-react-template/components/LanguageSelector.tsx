/**
 * Renders the link to the equivalent page in the other language.
 */

import { useTranslation } from "react-i18next";
import type { Locale } from "@/i18n/locales";
import { delocalizePath, localizePath, otherLocale } from "@/i18n/navigation";

/** Describes the input of the language selector. */
export interface LanguageSelectorProps {
  /** Locale whose content is rendered. */
  readonly locale: Locale;
  /** Current pathname, used to find the equivalent page in the other language. */
  readonly pathname: string;
}

/** Renders the link to the equivalent page in the other language. */
export const LanguageSelector = ({ locale, pathname }: LanguageSelectorProps) => {
  const { t } = useTranslation("common", { lng: locale });
  const target = otherLocale(locale);

  return (
    <div className="padding-2 desktop:padding-0 desktop:margin-left-2">
      <a
        aria-label={t("language.ariaLabel")}
        className="usa-button usa-button--outline"
        href={localizePath(delocalizePath(pathname), target)}
        hrefLang={target}
        lang={target}
      >
        <span lang={target}>{t("language.label")}</span>
      </a>
    </div>
  );
};
