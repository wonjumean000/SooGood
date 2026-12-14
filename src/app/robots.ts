import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/site';

/** Keep the demo role consoles and JSON API out of search indexes; the public feed stays crawlable. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/', disallow: ['/admin', '/seller', '/api/'] },
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
