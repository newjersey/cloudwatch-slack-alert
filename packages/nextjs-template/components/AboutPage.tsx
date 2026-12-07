/**
 * Renders the About page.
 */

import { useTranslations } from "next-intl";

/** Renders the About page. */
export const AboutPage = () => {
  const t = useTranslations("about");

  return (
    <>
      <h1>{t("heading")}</h1>
      <p>{t("body")}</p>
    </>
  );
};
