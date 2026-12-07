/**
 * Applies next-intl locale routing to application requests.
 */

import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import { hasLocale } from "next-intl";
import createMiddleware from "next-intl/middleware";

import { routing } from "@/i18n/routing";

const NEXT_INTL_LOCALE_HEADER = "x-next-intl-locale";

export type I18nProxy = (request: NextRequest) => NextResponse;

const handleI18nRouting = createMiddleware(routing);

/**
 * Checks whether next-intl already rewrote a public route to its internal locale path.
 *
 * Serving the default locale without a prefix and translated slugs both rewrite to an internal path
 * that must not be redirected back to the public one.
 *
 * @param request Request received by the proxy.
 * @returns Whether the request is an internal locale rewrite.
 */
const isInternalLocaleRewrite = (request: NextRequest): boolean => {
  const locale = request.headers.get(NEXT_INTL_LOCALE_HEADER);

  if (!hasLocale(routing.locales, locale)) {
    return false;
  }

  const { pathname } = request.nextUrl;

  return pathname === `/${locale}` || pathname.startsWith(`/${locale}/`);
};

/**
 * Applies locale routing while allowing next-intl's internal locale rewrite to resolve.
 *
 * @param request Request received by the proxy.
 * @returns A rewrite, redirect, or pass-through response.
 */
const proxy: I18nProxy = (request) => {
  if (isInternalLocaleRewrite(request)) {
    return NextResponse.next();
  }

  return handleI18nRouting(request);
};

export default proxy;

export const config = {
  matcher: ["/((?!api|_next|_vercel|.*\\..*).*)"],
};
