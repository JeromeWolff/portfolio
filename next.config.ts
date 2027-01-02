import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  poweredByHeader: false,
  typedRoutes: false,
  redirects: async () => [
    { source: '/sitemap-index.xml', destination: '/sitemap.xml', permanent: true },
  ],
};

export default nextConfig;
