import type { APIRoute } from 'astro';
import { projects } from '../data/projects';
import { href } from '../i18n/ui';

const paths = ['/', '/about/', '/model/', '/network/', '/projects/', '/impact/', '/press/', '/partner/', '/accessibility/', '/privacy/',
  ...projects.map((p) => `/projects/${p.slug}/`)];

export const GET: APIRoute = ({ site }) => {
  const abs = (p: string) => new URL(p, site).href;
  const urls = paths.map((p) => `  <url>
    <loc>${abs(href('he', p))}</loc>
    <xhtml:link rel="alternate" hreflang="he" href="${abs(href('he', p))}"/>
    <xhtml:link rel="alternate" hreflang="en" href="${abs(href('en', p))}"/>
  </url>
  <url>
    <loc>${abs(href('en', p))}</loc>
    <xhtml:link rel="alternate" hreflang="he" href="${abs(href('he', p))}"/>
    <xhtml:link rel="alternate" hreflang="en" href="${abs(href('en', p))}"/>
  </url>`).join('\n');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls}
</urlset>`, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
