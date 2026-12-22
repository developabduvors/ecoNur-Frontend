import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/seo';

// Bump a page's date only when its content really changes: Google ignores
// lastmod values that move on every deploy.
const LAST_MODIFIED = '2026-12-22';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE_URL, lastModified: LAST_MODIFIED, changeFrequency: 'weekly', priority: 1 },
    { url: `${SITE_URL}/gilam-yuvish`, lastModified: LAST_MODIFIED, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${SITE_URL}/baholar`, lastModified: LAST_MODIFIED, changeFrequency: 'monthly', priority: 0.7 },
  ];
}
