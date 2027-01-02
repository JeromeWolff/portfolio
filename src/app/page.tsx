import { About } from '@/components/about';
import { Hero } from '@/components/hero';
import { JsonLd } from '@/components/json-ld';
import { Stack } from '@/components/stack';
import { Work } from '@/components/work';
import { siteConfig } from '@/config/site';
import { socialLinks } from '@/config/social';

import type { Metadata } from 'next';

export const metadata: Metadata = { alternates: { canonical: '/' } };

const structuredData = [
  {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: siteConfig.name,
    url: siteConfig.url,
    email: siteConfig.email,
    sameAs: socialLinks.map(({ href }) => href),
  },
  {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: siteConfig.name,
    url: siteConfig.url,
  },
];

export default function HomePage() {
  return (
    <>
      <JsonLd data={structuredData} />
      <Hero />
      <Work />
      <About />
      <Stack />
    </>
  );
}
