/**
 * Returns the messages of a locale.
 */

import enAbout from "@/content/en-US/about.json";
import enCommon from "@/content/en-US/common.json";
import enHome from "@/content/en-US/home.json";
import enNotFound from "@/content/en-US/notfound.json";
import esAbout from "@/content/es-US/about.json";
import esCommon from "@/content/es-US/common.json";
import esHome from "@/content/es-US/home.json";
import esNotFound from "@/content/es-US/notfound.json";
import type { Locale } from "@/i18n/locales";

const MESSAGES = {
  "en-US": { about: enAbout, common: enCommon, home: enHome, notfound: enNotFound },
  "es-US": { about: esAbout, common: esCommon, home: esHome, notfound: esNotFound },
} as const satisfies Record<Locale, object>;

/** Returns the messages of a locale. */
export const loadMessages = (locale: Locale) => MESSAGES[locale];
