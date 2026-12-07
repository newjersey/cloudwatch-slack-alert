/**
 * Renders Grove's official-site banner and its expandable guidance.
 */

import {
  BannerButton,
  BannerContent,
  BannerGuidance,
  BannerHeader,
  BannerIcon,
  Banner as TrussworksBanner,
} from "@trussworks/react-uswds";
import { Trans, useTranslation } from "react-i18next";
import type { Locale } from "@/i18n/locales";

const IMAGES = "/assets/grove/dist/img";

/** Describes the input of the banner. */
export interface BannerProps {
  /** Locale whose content is rendered. */
  readonly locale: Locale;
  /** Whether the guidance is expanded. */
  readonly isOpen: boolean;
  /** Opens the guidance when closed and closes it when open. */
  readonly onToggle: () => void;
}

/** Describes the input of the lock icon. */
export interface LockIconProps {
  /** Accessible title of the icon. */
  readonly title: string;
  /** Accessible description of the icon. */
  readonly description: string;
}

/** Renders the padlock illustration in the HTTPS guidance. */
const LockIcon = ({ title, description }: LockIconProps) => {
  return (
    <span className="icon-lock">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="52"
        height="64"
        viewBox="0 0 52 64"
        className="usa-banner__lock-image"
        role="img"
        aria-labelledby="banner-lock-description"
        focusable="false"
      >
        <title id="banner-lock-title">{title}</title>
        <desc id="banner-lock-description">{description}</desc>
        <path
          fill="#000000"
          fillRule="evenodd"
          d="M26 0c10.493 0 19 8.507 19 19v9h3a4 4 0 0 1 4 4v28a4 4 0 0 1-4 4H4a4 4 0 0 1-4-4V32a4 4 0 0 1 4-4h3v-9C7 8.507 15.507 0 26 0zm0 8c-5.979 0-10.843 4.77-10.996 10.712L15 19v9h22v-9c0-6.075-4.925-11-11-11z"
        />
      </svg>
    </span>
  );
};

/** Renders Grove's official-site banner and its expandable guidance. */
export const Banner = ({ locale, isOpen, onToggle }: BannerProps) => {
  const { t } = useTranslation("common", { lng: locale });

  return (
    <section aria-label={t("banner.label")}>
      <TrussworksBanner>
        <BannerHeader
          flagImg={null}
          headerText={t("banner.headerText")}
          headerActionText={t("banner.headerAction")}
          isOpen={isOpen}
        >
          <BannerButton
            aria-controls="gov-banner"
            className="tablet:margin-x-1"
            isOpen={isOpen}
            onClick={onToggle}
          >
            {t("banner.headerAction")}
          </BannerButton>
        </BannerHeader>
        <BannerContent id="gov-banner" isOpen={isOpen}>
          <div className="grid-row grid-gap-lg">
            <BannerGuidance className="tablet:grid-col-6">
              <BannerIcon alt="" src={`${IMAGES}/icon-dot-gov.svg`} />
              <div className="usa-media-block__body">
                <p>
                  <strong>{t("banner.dotGovHeading")}</strong>
                  <br />
                  <Trans components={{ strong: <strong /> }} i18nKey="banner.dotGov" t={t} />
                </p>
              </div>
            </BannerGuidance>
            <BannerGuidance className="tablet:grid-col-6">
              <BannerIcon alt="" src={`${IMAGES}/icon-https.svg`} />
              <div className="usa-media-block__body">
                <p>
                  <strong>{t("banner.httpsHeading")}</strong>
                  <br />
                  <Trans
                    components={{
                      strong: <strong />,
                      lockIcon: (
                        <LockIcon
                          description={t("banner.lockDescription")}
                          title={t("banner.lockTitle")}
                        />
                      ),
                    }}
                    i18nKey="banner.https"
                    t={t}
                  />
                </p>
              </div>
            </BannerGuidance>
          </div>
        </BannerContent>
      </TrussworksBanner>
      <div className="nj-banner">
        <div className="nj-banner__header">
          <div className="grid-container maxw-full">
            <div className="nj-banner__inner">
              <div className="grid-col-auto">
                <img
                  alt={t("banner.sealAlt")}
                  className="nj-banner__header-seal"
                  src={`${IMAGES}/nj_state_seal.svg`}
                  height="30"
                  width="30"
                />
              </div>
              <div className="grid-col-fill">
                <a href="https://nj.gov" rel="noopener">
                  {t("banner.siteLink")}
                </a>
              </div>
              <ul className="grid-col-auto display-flex flex-align-center">
                <li>
                  <a href="https://nj.gov/governor/" rel="noopener">
                    {t("banner.governor")}
                  </a>
                  {" • "}
                  <a href="https://www.nj.gov/governor/admin/ltgovernor/" rel="noopener">
                    {t("banner.ltGovernor")}
                  </a>
                </li>
                <li className="grid-col-auto">
                  <a
                    className="display-flex flex-align-center"
                    href="https://nj.gov/subscribe/"
                    rel="noopener"
                  >
                    <svg
                      aria-hidden="true"
                      className="usa-icon usa-icon--size-3 nj-banner__mail-icon"
                      focusable="false"
                      role="img"
                    >
                      <use href={`${IMAGES}/sprite.svg#mail`} />
                    </svg>
                    {t("banner.updates")}
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
