/**
 * Defines the routes of every supported locale.
 */

import type { RouteObject } from "react-router-dom";
import { App } from "@/App";
import RouteErrorFallback from "@/components/ErrorBoundary/RouteErrorFallback";
import { LOCALIZED_PATHS, type Locale, SUPPORTED_LOCALES } from "@/i18n/locales";
import { localizePath } from "@/i18n/navigation";
import { AboutPage } from "@/pages/AboutPage";
import { HomePage } from "@/pages/HomePage";
import { NotFoundPage } from "@/pages/NotFoundPage";

const localeRoute = (locale: Locale): RouteObject => ({
  path: localizePath("/", locale),
  element: <App locale={locale} />,
  errorElement: <RouteErrorFallback />,
  children: [
    { index: true, element: <HomePage locale={locale} /> },
    { path: LOCALIZED_PATHS["/about"][locale].slice(1), element: <AboutPage locale={locale} /> },
    { path: "*", element: <NotFoundPage locale={locale} /> },
  ],
});

/** Defines the routes of every supported locale. */
export const routesConfig: RouteObject[] = SUPPORTED_LOCALES.map(localeRoute);
