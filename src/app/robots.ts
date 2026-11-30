import type { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      // /join/<code> pages stay crawlable so chat apps can build link
      // previews; they carry their own noindex.
      disallow: ['/api/'],
    },
    sitemap: 'https://fantasyfutbol.co/sitemap.xml',
  };
}
