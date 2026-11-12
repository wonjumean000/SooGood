import type { MetadataRoute } from 'next';

/** Keep the demo role consoles and JSON API out of search indexes; the public feed stays crawlable. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/', disallow: ['/admin', '/seller', '/api/'] },
  };
}
