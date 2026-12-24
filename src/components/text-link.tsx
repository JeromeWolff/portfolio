import Link from 'next/link';

import type { ComponentProps } from 'react';

export function TextLink({ className = '', ...props }: ComponentProps<typeof Link>) {
  return (
    <Link
      {...props}
      className={`type-label text-accent underline [text-decoration-thickness:from-font] [text-underline-position:from-font] transition-colors hover:text-ink ${className}`}
    />
  );
}
