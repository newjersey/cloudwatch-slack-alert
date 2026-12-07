/**
 * Renders the home page.
 */

import { useTranslations } from "next-intl";

/** Renders the home page. */
export const HomePage = () => {
  const t = useTranslations("home");

  return (
    <>
      <h1>{t("heading")}</h1>
      <p>{t("body")}</p>
    </>
  );
};
