/**
 * Renders the localized document and page shell.
 */

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations } from "next-intl/server";
import type { ReactNode } from "react";

import { PageShell } from "@/components/PageShell";
import { routing } from "@/i18n/routing";

/** Describes the input of the locale layout. */
export interface LocaleLayoutProps {
  /** Content rendered within the component. */
  readonly children: ReactNode;
  /** Route parameters supplied by Next.js. */
  readonly params: Promise<{ locale: string }>;
}

/** Generates a route for every supported locale. */
export const generateStaticParams = () => routing.locales.map((locale) => ({ locale }));

/** Generates the localized document title and icon. */
export const generateMetadata = async ({
  params,
}: Pick<LocaleLayoutProps, "params">): Promise<Metadata> => {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "home" });

  return { title: t("heading"), icons: { icon: "/favicon.ico" } };
};

/** Renders the localized document and page shell. */
const LocaleLayout = async ({ children, params }: LocaleLayoutProps) => {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  return (
    <html lang={locale}>
      <head>
        <link href="/assets/grove/dist/css/styles.css" rel="stylesheet" />
      </head>
      <body className="display-flex flex-column minh-viewport">
        <NextIntlClientProvider locale={locale} messages={await getMessages({ locale })}>
          <PageShell>{children}</PageShell>
        </NextIntlClientProvider>
      </body>
    </html>
  );
};

export default LocaleLayout;
