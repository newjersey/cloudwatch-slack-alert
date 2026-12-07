/**
 * Renders Grove's basic header with the agency name, main navigation, and language link.
 */

import NextLink from "next/link";
import { useLocale, useTranslations } from "next-intl";
import type { RefObject } from "react";

import { LanguageSelector } from "@/components/LanguageSelector";
import { getPathname } from "@/i18n/navigation";

const IMAGES = "/assets/grove/dist/img";

const NAV_ITEMS = [
  { key: "home", href: "/" },
  { key: "about", href: "/about" },
] as const;

/** Describes the input of the header. */
export interface HeaderProps {
  /** Whether the main navigation is expanded on narrow viewports. */
  readonly isNavigationOpen: boolean;
  /** Reference to the button that opens the main navigation. */
  readonly menuButtonRef: RefObject<HTMLButtonElement | null>;
  /** Reference to the button that closes the main navigation. */
  readonly closeButtonRef: RefObject<HTMLButtonElement | null>;
  /** Expands the main navigation. */
  readonly onOpenNavigation: () => void;
  /** Collapses the main navigation. */
  readonly onCloseNavigation: () => void;
  /** Current locale-independent pathname, used to mark the current page. */
  readonly pathname: string;
}

/** Renders Grove's basic header with the agency name, main navigation, and language link. */
export const Header = ({
  isNavigationOpen,
  menuButtonRef,
  closeButtonRef,
  onOpenNavigation,
  onCloseNavigation,
  pathname,
}: HeaderProps) => {
  const t = useTranslations("common");
  const locale = useLocale();

  return (
    <>
      <button
        aria-hidden="true"
        className={`usa-overlay border-0 padding-0${isNavigationOpen ? " is-visible" : ""}`}
        onClick={onCloseNavigation}
        tabIndex={-1}
        type="button"
      />
      <header className="usa-header usa-header--basic">
        <div className="usa-nav-container">
          <div className="usa-navbar">
            <div className="usa-logo">
              <em className="usa-logo__text text-no-wrap">
                <NextLink href={getPathname({ href: "/", locale })} prefetch={false}>
                  {t("header.agencyName")}
                </NextLink>
              </em>
            </div>
            <button
              aria-controls="primary-navigation"
              aria-expanded={isNavigationOpen}
              className="usa-menu-btn"
              onClick={onOpenNavigation}
              ref={menuButtonRef}
              type="button"
            >
              {t("nav.menu")}
            </button>
          </div>
          <nav
            aria-label={t("nav.label")}
            className={`usa-nav${isNavigationOpen ? " is-visible" : ""}`}
            id="primary-navigation"
          >
            <button
              aria-label={t("nav.close")}
              className="usa-nav__close"
              onClick={onCloseNavigation}
              ref={closeButtonRef}
              type="button"
            >
              <svg aria-hidden="true" className="usa-icon" focusable="false" role="img">
                <use href={`${IMAGES}/sprite.svg#close`} />
              </svg>
            </button>
            <ul className="usa-nav__primary usa-accordion">
              {NAV_ITEMS.map(({ key, href }) => {
                const isCurrent = pathname === href;

                return (
                  <li className="usa-nav__primary-item" key={key}>
                    <NextLink
                      aria-current={isCurrent ? "page" : undefined}
                      className={isCurrent ? "usa-nav__link usa-current" : "usa-nav__link"}
                      href={getPathname({ href, locale })}
                      onClick={onCloseNavigation}
                      prefetch={false}
                    >
                      <span>{t(`nav.${key}`)}</span>
                    </NextLink>
                  </li>
                );
              })}
            </ul>
            <LanguageSelector />
          </nav>
        </div>
      </header>
    </>
  );
};
