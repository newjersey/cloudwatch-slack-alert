/**
 * Owns whether the banner guidance is expanded.
 */

import "@/i18n/config";
import { useState } from "react";
import { Banner } from "@/components/Banner";
import type { Locale } from "@/i18n/locales";

/** Describes the input of the banner controller. */
export interface BannerControllerProps {
  /** Locale whose content is rendered. */
  readonly locale: Locale;
}

/** Owns whether the banner guidance is expanded. */
export const BannerController = ({ locale }: BannerControllerProps) => {
  const [isOpen, setIsOpen] = useState(false);

  return <Banner isOpen={isOpen} locale={locale} onToggle={() => setIsOpen((open) => !open)} />;
};
