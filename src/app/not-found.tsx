import { ButtonLink } from '@/components/button-link';

import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Page not found',
  description: 'The requested page could not be found.',
};

export default function NotFound() {
  return (
    <div className="container-page flex min-h-[60vh] flex-col items-start justify-center gap-6 py-18 lg:gap-9 lg:py-32">
      <h1 className="type-page-title">This page went off the grid.</h1>
      <p className="type-lead max-w-[760px] text-muted">
        The address doesn&apos;t resolve to anything I&apos;ve built. It may have moved, or it never
        existed in the first place.
      </p>
      <ButtonLink href="/">Back to the start</ButtonLink>
    </div>
  );
}
