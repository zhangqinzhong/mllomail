import type { Metadata } from "next"
import { i18n, localeHomePath, type Locale } from "@/i18n/config"
import { getSiteBaseUrl } from "./site-url.mjs"

export { getSiteBaseUrl }
export const indexablePaths = ["", "/privacy", "/terms"] as const
export const indexableRobots = { index: true, follow: true }

export function getPageUrl(locale: Locale, path: string): string {
  return getSiteBaseUrl() + (path ? `/${locale}${path}` : localeHomePath(locale))
}

export function getPageAlternates(locale: Locale, path = ""): NonNullable<Metadata["alternates"]> {
  return {
    canonical: getPageUrl(locale, path),
    languages: {
      ...Object.fromEntries(i18n.locales.map(language => [language, getPageUrl(language, path)])),
      "x-default": getPageUrl(i18n.defaultLocale, path),
    },
  }
}
