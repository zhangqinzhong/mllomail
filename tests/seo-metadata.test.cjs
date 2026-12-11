const { test } = require('node:test');
const assert = require('node:assert/strict');
const ts = require('typescript');
const fs = require('node:fs');
const vm = require('node:vm');

function load(file, modules = {}, env = {}) {
  const exports = {};
  const code = ts.transpileModule(fs.readFileSync(file, 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.ReactJSX }
  }).outputText;
  vm.runInNewContext(code, {
    exports, require: name => modules[name] || {}, URL, process: { env }, console
  });
  return exports;
}
const config = load('app/i18n/config.ts');
function setup(env = { NEXT_PUBLIC_BASE_URL: 'https://zclaude.com/' }) {
  const siteUrl = load('app/lib/site-url.mjs', {}, env);
  const seo = load('app/lib/seo.ts', { '@/i18n/config': config, './site-url.mjs': siteUrl }, env);
  const jsx = (tag, props) => ({ tag, props });
  const modules = {
    '@/i18n/config': config, '@/lib/seo': seo,
    'react/jsx-runtime': { jsx, jsxs: jsx },
    'next-intl/server': { getTranslations: async () => key => key }
  };
  return { seo, page: path => load(`app/[locale]/${path}`, modules), route: path => load(`app/${path}`, modules) };
}

test('localized legal pages render translated titles and body sections', async () => {
  const { page } = setup();
  function headings(node) {
    if (Array.isArray(node)) return node.flatMap(headings);
    if (node?.tag === 'h2') return [node.props.children];
    return node?.props ? headings(node.props.children) : [];
  }
  for (const [path, expected] of [
    ['privacy', { ko: ['개인정보처리방침', '처리하는 정보'], ja: ['プライバシーポリシー', '取り扱う情報'], 'zh-TW': ['隱私權政策', '我們處理的資訊'] }],
    ['terms', { ko: ['서비스 이용약관', '서비스 내용'], ja: ['利用規約', 'サービスの内容'], 'zh-TW': ['服務條款', '帳戶責任'] }],
  ]) {
    const route = page(path + '/page.tsx');
    const { title: englishTitle, description: englishDescription } = await route.generateMetadata({ params: Promise.resolve({ locale: 'en' }) });
    for (const [locale, [label, section]] of Object.entries(expected)) {
      const params = Promise.resolve({ locale });
      const metadata = await route.generateMetadata({ params });
      assert.equal(metadata.title, label + ' | MlloMail');
      assert.notEqual(metadata.title, englishTitle);
      assert.notEqual(metadata.description, englishDescription);
      const rendered = headings(await route.default({ params }));
      assert.equal(rendered.length, 7);
      assert.ok(rendered.includes(section));
    }
  }
});

test('canonical URLs follow actual public routing for every locale', () => {
  const { seo } = setup();
  for (const locale of config.locales) {
    assert.equal(seo.getPageAlternates(locale).canonical,
      `https://zclaude.com/${locale === 'en' ? '' : locale}`);
    assert.equal(seo.getPageAlternates(locale).languages['x-default'], 'https://zclaude.com/');
    for (const path of ['/privacy', '/terms']) {
      const metadata = seo.getPageAlternates(locale, path);
      assert.equal(metadata.canonical, `https://zclaude.com/${locale}${path}`);
      assert.equal(metadata.languages['x-default'], `https://zclaude.com/en${path}`);
      for (const language of config.locales)
        assert.equal(metadata.languages[language], `https://zclaude.com/${language}${path}`);
    }
  }
});
test('site URL supports CUSTOM_DOMAIN, normalizes slashes, and retains local fallback', () => {
  assert.equal(setup({ CUSTOM_DOMAIN: 'zclaude.com///' }).seo.getSiteBaseUrl(), 'https://zclaude.com');
  assert.equal(setup({}).seo.getSiteBaseUrl(), 'http://localhost:3000');
});
test('shared layout does not leak homepage canonical, hreflang, or og:url to children', async () => {
  const metadata = await setup().page('layout.tsx').generateMetadata({ params: Promise.resolve({ locale: 'en' }) });
  assert.equal(metadata.alternates, undefined);
  assert.equal(metadata.openGraph.url, undefined);
  assert.equal(metadata.robots.index, false);
});
test('home, privacy and terms export page-specific canonical and Open Graph URLs', async () => {
  const { page } = setup();
  for (const locale of config.locales) {
    for (const route of ['', 'privacy/', 'terms/']) {
      const metadata = await page(route + 'page.tsx').generateMetadata({ params: Promise.resolve({ locale }) });
      const path = route ? '/' + route.slice(0, -1) : '';
      const expected = `https://zclaude.com/${!path && locale === 'en' ? '' : locale}${path}`;
      assert.equal(metadata.alternates.canonical, expected);
      assert.equal(metadata.openGraph.url, expected);
      assert.equal(metadata.robots.index, true);
    }
  }
});
test('sitemap includes only the indexable canonical URLs, and robots declares it', () => {
  const { route, seo } = setup();
  const urls = Array.from(route('sitemap.ts').default(), entry => entry.url);
  const canonicals = ['', '/privacy', '/terms'].flatMap(path =>
    config.locales.map(locale => seo.getPageAlternates(locale, path).canonical));
  assert.deepEqual(urls, canonicals);
  assert.equal(new Set(urls).size, 15);
  assert.equal(route('robots.ts').default().sitemap, 'https://zclaude.com/sitemap.xml');
});

test('OAuth verification page remains public and points search engines to the English homepage', () => {
  const html = fs.readFileSync('public/oauth-home.html', 'utf8');
  assert.match(html, /rel="canonical" href="https:\/\/zclaude\.com\/"/);
  assert.match(html, /href="https:\/\/zclaude\.com\/en\/privacy"/);
});
