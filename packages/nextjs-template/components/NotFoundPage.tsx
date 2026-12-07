/**
 * Renders the not-found page.
 */

import NextLink from "next/link";
import { useLocale, useTranslations } from "next-intl";

import { getPathname } from "@/i18n/navigation";

/** Renders the not-found page. */
export const NotFoundPage = () => {
  const t = useTranslations("notfound");
  const locale = useLocale();

  return (
    <>
      <h1>{t("heading")}</h1>
      <p className="usa-intro">{t("message")}</p>
      <NextLink className="usa-button" href={getPathname({ href: "/", locale })} prefetch={false}>
        {t("homeLink")}
      </NextLink>
    </>
  );
};
