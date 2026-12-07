/**
 * Renders a component with the messages of a locale.
 */

import { type RenderResult, render } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import type { ReactNode } from "react";

import type { Locale } from "@/i18n/locales";
import { loadMessages } from "@/i18n/messages";

/** Renders a component with the messages of a locale. */
export const renderWithIntl = (ui: ReactNode, locale: Locale = "en-US"): RenderResult =>
  render(
    <NextIntlClientProvider locale={locale} messages={loadMessages(locale)}>
      {ui}
    </NextIntlClientProvider>,
  );
