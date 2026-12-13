import type { MetadataRoute } from 'next';
import { site } from '@/lib/site';
import { areas } from '@/lib/areas';
import { routes } from '@/lib/routes';

export default function sitemap(): MetadataRoute.Sitemap {
  const all = [...routes, '/werkgebied', ...areas.map((a) => `/werkgebied/${a.slug}`)];
  return all.map((path) => ({
    url: `${site.baseUrl}${path}`,
    changeFrequency: path === '/' ? 'monthly' : 'yearly',
    priority: path === '/' ? 1 : path.startsWith('/projecten/') || path.startsWith('/kennisbank/') ? 0.6 : 0.8,
  }));
}
