import type { APIRoute } from 'astro';
import { site } from '../lib/seo';

export const GET: APIRoute = () => {
  const body = `User-agent: *\nAllow: /\nSitemap: ${site.url}/sitemap.xml\n`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain' } });
};
