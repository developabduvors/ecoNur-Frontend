import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/seo';
import { SERVICE_PAGES } from '@/lib/services';

// Bump a page's date only when its content really changes: Google ignores
// lastmod values that move on every deploy.
const LAST_MODIFIED = '2026-12-22';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE_URL, lastModified: LAST_MODIFIED, changeFrequency: 'weekly', priority: 1 },
    { url: `${SITE_URL}/gilam-yuvish`, lastModified: LAST_MODIFIED, changeFrequency: 'weekly', priority: 0.9 },
    ...SERVICE_PAGES.map(({ slug }) => ({
      url: `${SITE_URL}/${slug}`,
      lastModified: LAST_MODIFIED,
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    })),
    { url: `${SITE_URL}/baholar`, lastModified: LAST_MODIFIED, changeFrequency: 'monthly', priority: 0.7 },
  ];
}
