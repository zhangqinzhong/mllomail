import type { MetadataRoute } from "next"
import { i18n } from "@/i18n/config"
import { getPageUrl, indexablePaths } from "@/lib/seo"

export default function sitemap(): MetadataRoute.Sitemap {
  return indexablePaths.flatMap(path => i18n.locales.map(locale => ({
    url: getPageUrl(locale, path),
  })))
}
