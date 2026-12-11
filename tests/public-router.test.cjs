const { test } = require('node:test');
const assert = require('node:assert/strict');
const routes = ['/en', '/zh-CN', '/en/privacy'];
test('duplicate public URLs redirect permanently to their canonical paths', async () => {
 const { canonicalPageRedirect } = await import('../scripts/pages-public-router.mjs');
 const origin = 'https://zclaude.com';
 const alias = 'mllomail.pages.dev';
 for (const [source, destination] of [
  [origin + '/en/?utm_source=test', '/?utm_source=test'],
  [origin + '/en.html', '/'],
  [origin + '/about', '/'],
  [origin + '/zh-CN/about', '/zh-CN'],
  [origin + '/en/privacy.html', '/en/privacy'],
  [origin + '/privacy', '/en/privacy'],
  [origin + '/ja/terms/', '/ja/terms'],
  ['https://' + alias + '/en?ref=test', '/?ref=test'],
  ['https://' + alias + '/zh-CN', '/zh-CN'],
  ['https://' + alias + '/robots.txt', '/robots.txt'],
  ['https://' + alias + '/sitemap.xml', '/sitemap.xml'],
  ['https://' + alias + '/oauth-home.html', '/oauth-home'],
 ]) {
  const response = canonicalPageRedirect(new Request(source, {method:'HEAD'}), origin, alias);
  assert.equal(response.status, 308, source);
  assert.equal(response.headers.get('Location'), origin + destination);
 }
 for (const path of ['/', '/zh-CN', '/en/privacy', '/oauth-home']) {
  assert.equal(canonicalPageRedirect(new Request(origin + path), origin, alias), null);
 }
 for (const path of ['/en/login', '/en/moe', '/api/auth/callback/google', '/icons/logo.png']) {
  assert.equal(canonicalPageRedirect(new Request('https://' + alias + path), origin, alias), null);
 }
 assert.equal(canonicalPageRedirect(new Request(origin + '/en', {method:'POST'}), origin, alias), null);
});
test('public HTML and RSC resolve to different static files',async()=>{
 const { publicPagePath } = await import('../scripts/pages-public-router.mjs');
 assert.equal(publicPagePath(new Request('https://example.com/'),routes),'/en');
 assert.equal(publicPagePath(new Request('https://example.com/en?_rsc=x',{headers:{RSC:'1'}}),routes),'/en.rsc');
 assert.equal(publicPagePath(new Request('https://example.com/zh-CN/'),routes),'/zh-CN');
});
test('private pages, APIs, invalid locales and POST never enter static route',async()=>{
 const { publicPagePath } = await import('../scripts/pages-public-router.mjs');
 for(const path of ['/api/emails','/en/moe','/en/admin','/en/shared/token','/xx','/en/not-found'])
  assert.equal(publicPagePath(new Request('https://example.com'+path),routes),null);
 assert.equal(publicPagePath(new Request('https://example.com/en',{method:'POST'}),routes),null);
});
test('public asset lookup forwards neither cookies nor authorization',async()=>{
 const { servePublicPage }=await import('../scripts/pages-public-router.mjs');let seen;
 const env={ASSETS:{fetch:async r=>{seen=r;return new Response('static')}}};
 const r=await servePublicPage(new Request('https://example.com/en?_rsc=test',{headers:{RSC:'1',Cookie:'session=secret',Authorization:'Bearer secret'}}),env,routes);
 assert.equal(seen.url,'https://example.com/en.rsc');assert.equal(seen.headers.get('cookie'),null);
 assert.equal(seen.headers.get('authorization'),null);assert.match(r.headers.get('content-type'),/text\/x-component/);
 assert.match(r.headers.get('vary'),/RSC/);
});
