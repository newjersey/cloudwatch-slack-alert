import type { Locale } from "@/i18n/locales";
import enAbout from "./en-US/about.json";
import enCommon from "./en-US/common.json";
import enHome from "./en-US/home.json";
import enNotFound from "./en-US/notfound.json";
import esAbout from "./es-US/about.json";
import esCommon from "./es-US/common.json";
import esHome from "./es-US/home.json";
import esNotFound from "./es-US/notfound.json";

export const MESSAGE_CATALOG = {
  "en-US": { about: enAbout, common: enCommon, home: enHome, notfound: enNotFound },
  "es-US": { about: esAbout, common: esCommon, home: esHome, notfound: esNotFound },
} as const satisfies Record<Locale, object>;
