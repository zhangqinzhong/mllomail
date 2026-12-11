export function getSiteBaseUrl() {
  const configured = process.env.NEXT_PUBLIC_BASE_URL || process.env.CUSTOM_DOMAIN
  if (!configured) return "http://localhost:3000"
  return new URL(/^https?:\/\//i.test(configured) ? configured : `https://${configured}`).origin
}
