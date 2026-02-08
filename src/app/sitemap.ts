import { MetadataRoute } from 'next';
import config from '@/data/config.json';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = config.site.url;

  // Static routes for each locale
  const routes = [''];
  const locales = ['en', 'vi'];

  const sitemapEntries: MetadataRoute.Sitemap = [];

  locales.forEach((locale) => {
    routes.forEach((route) => {
      sitemapEntries.push({
        url: `${baseUrl}/${locale}${route}`,
        lastModified: new Date(),
        changeFrequency: 'weekly',
        priority: route === '' ? 1 : 0.8,
      });
    });
  });

  return sitemapEntries;
}
