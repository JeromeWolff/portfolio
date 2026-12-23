import { projects } from '@/config/projects';
import { legalAddress, siteConfig } from '@/config/site';

import type { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ['/', ...projects.map(({ slug }) => `/work/${slug}`)];
  if (legalAddress.length > 0) paths.push('/legal-notice');

  return paths.map((path) => ({ url: new URL(path, siteConfig.url).toString() }));
}
