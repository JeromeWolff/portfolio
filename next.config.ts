import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  poweredByHeader: false,
  typedRoutes: false,
  redirects: async () => [
    // The sitemap address of the former Astro site.
    { source: '/sitemap-index.xml', destination: '/sitemap.xml', permanent: true },
  ],
};

export default nextConfig;
