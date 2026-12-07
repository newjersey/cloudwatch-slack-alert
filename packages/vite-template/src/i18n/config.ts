/**
 * Initializes i18next with the application's messages.
 */

import i18n from "i18next";
import { initReactI18next } from "react-i18next";

import enAbout from "@/content/en-US/about.json";
import enCommon from "@/content/en-US/common.json";
import enHome from "@/content/en-US/home.json";
import enNotFound from "@/content/en-US/notfound.json";
import esAbout from "@/content/es-US/about.json";
import esCommon from "@/content/es-US/common.json";
import esHome from "@/content/es-US/home.json";
import esNotFound from "@/content/es-US/notfound.json";
import { DEFAULT_LOCALE } from "@/i18n/locales";

i18n.use(initReactI18next).init({
  resources: {
    "en-US": {
      about: enAbout,
      common: enCommon,
      home: enHome,
      notfound: enNotFound,
    },
    "es-US": {
      about: esAbout,
      common: esCommon,
      home: esHome,
      notfound: esNotFound,
    },
  },
  defaultNS: "common",
  lng: DEFAULT_LOCALE,
  fallbackLng: DEFAULT_LOCALE,
  initAsync: false,
  returnEmptyString: true,
  interpolation: { escapeValue: false },
});

export default i18n;
