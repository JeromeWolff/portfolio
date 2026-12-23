import { projects } from '@/config/projects';
import { siteConfig } from '@/config/site';

import type { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ['/', ...projects.map(({ slug }) => `/work/${slug}`)];

  return paths.map((path) => ({ url: new URL(path, siteConfig.url).toString() }));
}
