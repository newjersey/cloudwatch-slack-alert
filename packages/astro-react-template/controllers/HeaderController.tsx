/**
 * Owns whether the main navigation is expanded and where focus goes when it changes.
 */

import "@/i18n/config";
import { useEffect, useRef, useState } from "react";
import { Header } from "@/components/Header";
import type { Locale } from "@/i18n/locales";

/** Describes the input of the header controller. */
export interface HeaderControllerProps {
  /** Locale whose content is rendered. */
  readonly locale: Locale;
  /** Current pathname, used to mark the current page and to find the other language's page. */
  readonly pathname: string;
}

/** Owns whether the main navigation is expanded and where focus goes when it changes. */
export const HeaderController = ({ locale, pathname }: HeaderControllerProps) => {
  const [isNavigationOpen, setIsNavigationOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const wasOpenRef = useRef(false);

  useEffect(() => {
    if (isNavigationOpen) {
      closeButtonRef.current?.focus();
    } else if (wasOpenRef.current) {
      menuButtonRef.current?.focus();
    }

    wasOpenRef.current = isNavigationOpen;
  }, [isNavigationOpen]);

  useEffect(() => {
    if (!isNavigationOpen) {
      return undefined;
    }

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsNavigationOpen(false);
      }
    };

    document.addEventListener("keydown", closeOnEscape);

    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [isNavigationOpen]);

  return (
    <Header
      closeButtonRef={closeButtonRef}
      isNavigationOpen={isNavigationOpen}
      locale={locale}
      menuButtonRef={menuButtonRef}
      onCloseNavigation={() => setIsNavigationOpen(false)}
      onOpenNavigation={() => setIsNavigationOpen(true)}
      pathname={pathname}
    />
  );
};
