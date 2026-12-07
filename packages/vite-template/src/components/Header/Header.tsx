/**
 * Renders Grove's basic header with the agency name, main navigation, and language link.
 */

import type { RefObject } from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import { LanguageSelector } from "@/components/LanguageSelector/LanguageSelector";
import type { Locale } from "@/i18n/locales";
import { delocalizePath, localizePath } from "@/i18n/navigation";

const IMAGES = "/assets/grove/dist/img";

const NAV_ITEMS = [
  { key: "home", href: "/" },
  { key: "about", href: "/about" },
] as const;

/** Describes the input of the header. */
export interface HeaderProps {
  /** Locale whose content is rendered. */
  readonly locale: Locale;
  /** Current pathname, used to mark the current page. */
  readonly pathname: string;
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
}

/** Renders Grove's basic header with the agency name, main navigation, and language link. */
export const Header = ({
  locale,
  pathname,
  isNavigationOpen,
  menuButtonRef,
  closeButtonRef,
  onOpenNavigation,
  onCloseNavigation,
}: HeaderProps) => {
  const { t } = useTranslation("common", { lng: locale });
  const currentPath = delocalizePath(pathname);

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
                <Link to={localizePath("/", locale)}>{t("header.agencyName")}</Link>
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
                const isCurrent = currentPath === href;

                return (
                  <li className="usa-nav__primary-item" key={key}>
                    <Link
                      aria-current={isCurrent ? "page" : undefined}
                      className={isCurrent ? "usa-nav__link usa-current" : "usa-nav__link"}
                      onClick={onCloseNavigation}
                      to={localizePath(href, locale)}
                    >
                      <span>{t(`nav.${key}`)}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
            <LanguageSelector locale={locale} />
          </nav>
        </div>
      </header>
    </>
  );
};
