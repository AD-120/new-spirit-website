// @ts-check
import { defineConfig } from 'astro/config';

// SITE_URL: set in Vercel / on the production server (e.g. https://new-spirit.org.il)
// BASE_PATH: only if the site is served from a sub-folder (e.g. /site/). Default "/".
const site = process.env.SITE_URL || 'https://new-spirit.org.il';
const base = process.env.BASE_PATH || '/';

export default defineConfig({
  site,
  base,
  output: 'static', // pure HTML/CSS/JS – runs on Vercel, Nginx, Apache, IIS or any static host
  trailingSlash: 'always',
  build: { format: 'directory', assets: '_assets' },
  i18n: {
    defaultLocale: 'he',
    locales: ['he', 'en'],
    routing: { prefixDefaultLocale: false },
  },
  image: { responsiveStyles: false },
  compressHTML: true,
});
