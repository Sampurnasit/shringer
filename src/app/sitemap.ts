import { MetadataRoute } from 'next';
import { initialServices } from '@/lib/data/initialData';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || 'https://www.newshringer.in';

  const staticPages = [
    '',
    '/about',
    '/services',
    '/bridal',
    '/gallery',
    '/aroma-wonder',
    '/upahar',
    '/wellness',
    '/offers',
    '/contact',
    '/book',
    '/quiz',
    '/gift-cards',
    '/loyalty',
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: route === '' ? 1.0 : 0.8,
  }));

  const servicePages = initialServices.map((service) => ({
    url: `${baseUrl}/services/${service.slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }));

  return [...staticPages, ...servicePages];
}
