/**
 * Renders the link to the equivalent page in the other language.
 */

"use client";

import NextLink from "next/link";
import { useLocale, useTranslations } from "next-intl";

import { type Locale, otherLocale } from "@/i18n/locales";
import { getPathname, usePathname } from "@/i18n/navigation";

/** Renders the link to the equivalent page in the other language. */
export const LanguageSelector = () => {
  const t = useTranslations("common");
  const pathname = usePathname();
  const target = otherLocale(useLocale() as Locale);

  return (
    <div className="padding-2 desktop:padding-0 desktop:margin-left-2">
      <NextLink
        aria-label={t("language.ariaLabel")}
        className="usa-button usa-button--outline"
        href={getPathname({ href: pathname, locale: target })}
        hrefLang={target}
        lang={target}
        prefetch={false}
      >
        <span lang={target}>{t("language.label")}</span>
      </NextLink>
    </div>
  );
};
