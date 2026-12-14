import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/site';

/**
 * Public routes only. The demo role consoles (/admin, /seller) and the JSON API stay out of the
 * index — robots.ts disallows them — so they do not belong in the sitemap either.
 */
const ROUTES: { path: string; changeFrequency: MetadataRoute.Sitemap[number]['changeFrequency']; priority: number }[] = [
  { path: '/', changeFrequency: 'daily', priority: 1 },
  { path: '/spots', changeFrequency: 'weekly', priority: 0.8 },
  { path: '/combos', changeFrequency: 'weekly', priority: 0.8 },
  { path: '/glow', changeFrequency: 'weekly', priority: 0.7 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return ROUTES.map((route) => ({
    url: `${SITE_URL}${route.path}`,
    lastModified,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
