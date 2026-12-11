export function canonicalPageRedirect(request, siteOrigin, pagesHostname) {
  if (request.method !== 'GET' && request.method !== 'HEAD') return null

  const url = new URL(request.url)
  const pathname = url.pathname.replace(/\/$/, '') || '/'
  const page = pathname.replace(/\.html$/, '')
  const localized = /^\/(en|zh-CN|zh-TW|ja|ko)(?:\/(privacy|terms|about))?$/.exec(page)
  let destination

  if (localized) {
    const [, locale, section] = localized
    destination = !section || section === 'about' ? (locale === 'en' ? '/' : `/${locale}`) : page
  } else if (page === '/about') {
    destination = '/'
  } else if (page === '/privacy' || page === '/terms') {
    destination = `/en${page}`
  } else if (['/', '/oauth-home', '/robots.txt', '/sitemap.xml'].includes(page)) {
    destination = page
  } else {
    return null
  }

  const origin = url.hostname === pagesHostname ? siteOrigin : url.origin
  if (url.pathname === destination && origin === url.origin) return null
  return Response.redirect(new URL(destination + url.search, origin), 308)
}

// Serve only build-verified public pages without loading the Next.js runtime.
// Account pages and APIs always use the original authenticated application.
export function publicPagePath(request, routes) {
  if (request.method !== 'GET' && request.method !== 'HEAD') return null
  const pathname = new URL(request.url).pathname.replace(/\/$/, '') || '/'
  const route = pathname === '/' ? '/en' : pathname
  if (!routes.includes(route)) return null
  return route + (request.headers.get('RSC') === '1' ? '.rsc' : '')
}
export async function servePublicPage(request, env, routes) {
  const path = publicPagePath(request, routes)
  if (path === null) return null
  const url = new URL(request.url)
  url.pathname = path
  url.search = ''
  const asset = await env.ASSETS.fetch(new Request(url, {method:request.method}))
  const response = new Response(asset.body, asset)
  response.headers.set('Vary', 'RSC, Next-Router-State-Tree, Next-Router-Prefetch')
  response.headers.set('Cache-Control', 'no-cache')
  if (path.endsWith('.rsc')) response.headers.set('Content-Type','text/x-component; charset=utf-8')
  response.headers.set('X-MlloMail-Render','static')
  return response
}
