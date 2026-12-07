/**
 * Owns whether the main navigation is expanded and where focus goes when it changes.
 */

import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { Header } from "@/components/Header/Header";
import type { Locale } from "@/i18n/locales";

/** Describes the input of the header controller. */
export interface HeaderControllerProps {
  /** Locale whose content is rendered. */
  readonly locale: Locale;
}

/** Owns whether the main navigation is expanded and where focus goes when it changes. */
export const HeaderController = ({ locale }: HeaderControllerProps) => {
  const { pathname } = useLocation();
  const [isNavigationOpen, setIsNavigationOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const wasOpenRef = useRef(false);
  const previousPathnameRef = useRef(pathname);

  useEffect(() => {
    if (previousPathnameRef.current !== pathname) {
      previousPathnameRef.current = pathname;
      setIsNavigationOpen(false);
    }
  }, [pathname]);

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
