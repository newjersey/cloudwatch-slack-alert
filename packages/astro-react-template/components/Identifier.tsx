/**
 * Renders Grove's State of New Jersey identifier.
 */

import { useTranslation } from "react-i18next";
import type { Locale } from "@/i18n/locales";

const LOGO = "/assets/grove/dist/img/nj-logo-gray-20.png";
const STATE_HREF = "https://nj.gov";

const REQUIRED_LINKS = [
  { key: "governor", href: "https://nj.gov/governor/" },
  { key: "ltGovernor", href: "https://www.nj.gov/governor/admin/ltgovernor/" },
  { key: "njHome", href: STATE_HREF },
  { key: "services", href: "https://nj.gov/nj/gov/njgov/alphaserv.html" },
  { key: "departments", href: "https://nj.gov/nj/gov/deptserv/" },
  { key: "faqs", href: "https://nj.gov/faqs/" },
  { key: "contact", href: "https://nj.gov/nj/feedback.html" },
  { key: "privacy", href: "https://nj.gov/nj/privacy.html" },
  { key: "legal", href: "https://nj.gov/nj/legal.html" },
  { key: "accessibility", href: "https://nj.gov/nj/accessibility.html" },
  { key: "opra", href: "https://nj.gov/opra/" },
] as const;

/** Describes the input of the identifier. */
export interface IdentifierProps {
  /** Locale whose content is rendered. */
  readonly locale: Locale;
}

/** Renders Grove's State of New Jersey identifier. */
export const Identifier = ({ locale }: IdentifierProps) => {
  const { t } = useTranslation("common", { lng: locale });
  const links = REQUIRED_LINKS.map((link) => ({
    ...link,
    label: t(`identifier.${link.key}`),
  })).filter(({ label }) => label !== "");

  return (
    <footer className="usa-identifier">
      <section
        aria-label={t("identifier.label")}
        className="usa-identifier__section usa-identifier__section--masthead"
      >
        <div className="usa-identifier__container">
          <div className="usa-identifier__logos">
            <a className="usa-identifier__logo" href={STATE_HREF}>
              <img alt={t("identifier.logoAlt")} className="usa-identifier__logo-img" src={LOGO} />
            </a>
          </div>
          <div className="usa-identifier__identity">
            <p className="usa-identifier__identity-disclaimer">
              {t("identifier.disclaimer")} <a href={STATE_HREF}>{t("identifier.stateName")}</a>.
            </p>
          </div>
        </div>
      </section>
      <nav
        aria-label={t("identifier.navigationLabel")}
        className="usa-identifier__section usa-identifier__section--required-links"
      >
        <div className="usa-identifier__container">
          <ul className="usa-identifier__required-links-list">
            {links.map(({ key, href, label }) => (
              <li className="usa-identifier__required-links-item" key={key}>
                <a className="usa-identifier__required-link usa-link" href={href}>
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>
      <section
        aria-label={t("identifier.copyrightLabel")}
        className="usa-identifier__section usa-identifier__section--usagov"
      >
        <div className="usa-identifier__container">
          <div className="usa-identifier__usagov-description">
            © {new Date().getFullYear()} {t("identifier.stateName")}
          </div>
        </div>
      </section>
    </footer>
  );
};
