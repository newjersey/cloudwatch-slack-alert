/**
 * Renders the About page route.
 */

import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

import { AboutPage } from "@/components/AboutPage";

/** Generates the localized About page title. */
export const generateMetadata = async ({
  params,
}: {
  readonly params: Promise<{ locale: string }>;
}): Promise<Metadata> => {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "about" });

  return { title: t("heading") };
};

export default AboutPage;
