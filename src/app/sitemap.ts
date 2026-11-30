import type { MetadataRoute } from 'next';
import { articles } from '@/lib/articles';

const BASE_URL = 'https://fantasyfutbol.co';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: BASE_URL, changeFrequency: 'weekly', priority: 1 },
    { url: `${BASE_URL}/knowledge-hub`, changeFrequency: 'weekly', priority: 0.8 },
    ...articles.map((article) => ({
      url: `${BASE_URL}/knowledge-hub/${article.slug}`,
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    })),
    ...['support', 'privacy', 'terms', 'data-handling'].map((path) => ({
      url: `${BASE_URL}/${path}`,
      changeFrequency: 'yearly' as const,
      priority: 0.3,
    })),
  ];
}
