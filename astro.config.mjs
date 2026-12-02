// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://alexandredacosta.fr',
  trailingSlash: 'always',
  i18n: {
    locales: ['en', 'fr'],
    defaultLocale: 'en',
    routing: { prefixDefaultLocale: false }
  },
  build: {
    // The whole stylesheet is a few KB: inlining it removes the only render-blocking request.
    inlineStylesheets: 'always'
  },
  prefetch: false,
  integrations: [
    sitemap({
      i18n: { defaultLocale: 'en', locales: { en: 'en', fr: 'fr' } }
    })
  ],
  fonts: [
    {
      provider: fontProviders.local(),
      name: 'Geist',
      cssVariable: '--font-geist',
      fallbacks: ['ui-sans-serif', 'system-ui', 'sans-serif'],
      options: {
        variants: [{ src: ['./src/assets/fonts/Geist-Variable.woff2'], weight: '300 700', style: 'normal' }]
      }
    },
    {
      provider: fontProviders.local(),
      name: 'JetBrains Mono',
      cssVariable: '--font-mono',
      fallbacks: ['ui-monospace', 'monospace'],
      options: {
        variants: [
          { src: ['./src/assets/fonts/jetbrains-mono-latin-600-normal.woff2'], weight: '600', style: 'normal' }
        ]
      }
    },
    {
      provider: fontProviders.local(),
      name: 'Inter',
      cssVariable: '--font-inter',
      fallbacks: ['sans-serif'],
      options: {
        variants: [
          { src: ['./src/assets/fonts/inter-latin-600-normal.woff2'], weight: '600', style: 'normal' },
          { src: ['./src/assets/fonts/inter-latin-800-normal.woff2'], weight: '800', style: 'normal' },
          { src: ['./src/assets/fonts/inter-latin-900-normal.woff2'], weight: '900', style: 'normal' }
        ]
      }
    }
  ]
});
