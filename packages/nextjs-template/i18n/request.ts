/**
 * Resolves the locale and messages of each next-intl request.
 */

import { notFound } from "next/navigation";
import { locale as getRootLocale } from "next/root-params";
import { hasLocale } from "next-intl";
import { getRequestConfig } from "next-intl/server";

import { loadMessages } from "@/i18n/messages";
import { routing } from "@/i18n/routing";

export default getRequestConfig(async ({ locale: localeOverride }) => {
  const locale = localeOverride ?? (await getRootLocale());

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  return { locale, messages: loadMessages(locale) };
});
