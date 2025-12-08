// app/sitemap.ts
import { MetadataRoute } from 'next';

const pages = [
  { url: '/', priority: 1.0, changeFrequency: 'daily' },
  { url: '/dashboard', priority: 0.9, changeFrequency: 'hourly' },
  { url: '/alerts', priority: 0.9, changeFrequency: 'hourly' },
  { url: '/analytics', priority: 0.8, changeFrequency: 'daily' },
  { url: '/community', priority: 0.7, changeFrequency: 'weekly' },
  { url: '/maps', priority: 0.8, changeFrequency: 'hourly' },
  { url: '/operations', priority: 0.9, changeFrequency: 'hourly' },
  { url: '/personnel', priority: 0.7, changeFrequency: 'daily' },
  { url: '/settings', priority: 0.5, changeFrequency: 'monthly' },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://commandcenter.local';
  
  return pages.map((page) => ({
    url: `${baseUrl}${page.url}`,
    lastModified: new Date(),
    changeFrequency: page.changeFrequency as any,
    priority: page.priority,
  }));
}