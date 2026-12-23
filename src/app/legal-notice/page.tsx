import { notFound } from 'next/navigation';

import { TextLink } from '@/components/text-link';
import { legalAddress, siteConfig } from '@/config/site';

import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Legal notice',
  alternates: { canonical: '/legal-notice' },
};

export default function LegalNoticePage() {
  if (legalAddress.length === 0) notFound();

  return (
    <div className="container-page flex flex-col items-start gap-6 pt-8 pb-18 lg:gap-9 lg:pt-14 lg:pb-32">
      <h1 className="type-page-title">Legal notice</h1>
      <address className="type-lead text-muted not-italic">
        {[siteConfig.name, ...legalAddress].map((line) => (
          <span key={line} className="block">
            {line}
          </span>
        ))}
      </address>
      <TextLink href={`mailto:${siteConfig.email}`}>{siteConfig.email}</TextLink>
    </div>
  );
}
