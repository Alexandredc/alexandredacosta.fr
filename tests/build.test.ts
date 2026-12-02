/**
 * Checks the built pages (SEO, analytics, performance contract). Run `npm run build` first;
 * the suite is skipped when `dist/` does not exist.
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';

const SITE = 'https://alexandredacosta.fr';
const pages = { en: 'dist/index.html', fr: 'dist/fr/index.html' } as const;
const built = existsSync(pages.en) && existsSync(pages.fr);
const html = (lang: keyof typeof pages) => readFileSync(pages[lang], 'utf8');
const options = { skip: built ? false : 'dist/ is missing: run `npm run build` first' };

test('each page declares its language', options, () => {
  assert.match(html('en'), /<html lang="en"/);
  assert.match(html('fr'), /<html lang="fr"/);
});

test('each page has its canonical URL and the hreflang alternates', options, () => {
  for (const [lang, path] of [
    ['en', '/'],
    ['fr', '/fr/']
  ] as const) {
    const page = html(lang);
    assert.ok(page.includes(`<link rel="canonical" href="${SITE}${path}">`), `${lang} canonical`);
    assert.ok(page.includes(`hreflang="en" href="${SITE}/"`), `${lang} hreflang en`);
    assert.ok(page.includes(`hreflang="fr" href="${SITE}/fr/"`), `${lang} hreflang fr`);
    assert.ok(page.includes(`hreflang="x-default" href="${SITE}/"`), `${lang} hreflang x-default`);
  }
});

test('title, description and Open Graph tags are present', options, () => {
  for (const [lang, image] of [
    ['en', 'og-image.jpg'],
    ['fr', 'og-image-fr.jpg']
  ] as const) {
    const page = html(lang);
    assert.match(page, /<title>Alexandre Da Costa — [^<]+<\/title>/);
    assert.match(page, /<meta name="description" content="[^"]{50,160}">/);
    assert.ok(page.includes(`<meta property="og:image" content="${SITE}/${image}">`), `${lang} og:image`);
    assert.match(page, /<meta name="twitter:card" content="summary_large_image">/);
    assert.ok(existsSync(`dist/${image}`), `${image} is published`);
  }
});

test('JSON-LD describes the person', options, () => {
  const json = html('en').match(/<script type="application\/ld\+json">(.+?)<\/script>/)?.[1];
  assert.ok(json, 'JSON-LD block');
  const person = JSON.parse(json)['@graph'].find((node: { '@type': string }) => node['@type'] === 'Person');
  assert.equal(person.name, 'Alexandre Da Costa');
  assert.ok(person.sameAs.includes('https://www.linkedin.com/in/alexandredacosta1'));
});

test('Google Analytics keeps the same measurement ID on both pages', options, () => {
  for (const lang of ['en', 'fr'] as const) {
    const page = html(lang);
    assert.ok(page.includes("var GA_ID = 'G-K0JHTS4FW6'"), `${lang} GA ID`);
    assert.ok(page.includes("gtag('config', GA_ID)"), `${lang} page_view config`);
    assert.ok(page.includes('googletagmanager.com/gtag/js?id='), `${lang} gtag loader`);
  }
});

test('nothing blocks rendering: no external stylesheet, no classic external script', options, () => {
  const page = html('en');
  assert.doesNotMatch(page, /<link[^>]+rel="stylesheet"/);
  assert.doesNotMatch(page, /<script(?![^>]*type="module")[^>]*\ssrc=/);
});

test('only the main font is preloaded', options, () => {
  const preloads = html('en').match(/<link rel="preload"[^>]+as="font"[^>]*>/g) ?? [];
  assert.equal(preloads.length, 1);
});

test('the theme is applied in <head>, before the body renders', options, () => {
  const page = html('en');
  const themeScript = page.indexOf("localStorage.getItem('theme')");
  assert.ok(themeScript > 0 && themeScript < page.indexOf('<body'));
});

test('the sitemap lists both languages with alternates', options, () => {
  const sitemap = readFileSync('dist/sitemap-0.xml', 'utf8');
  assert.ok(sitemap.includes(`<loc>${SITE}/</loc>`));
  assert.ok(sitemap.includes(`<loc>${SITE}/fr/</loc>`));
  assert.ok(sitemap.includes('hreflang="fr"'));
  assert.ok(existsSync('dist/robots.txt'));
});
