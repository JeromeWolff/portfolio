import Link from 'next/link';

import type { ComponentProps } from 'react';

const variants = {
  primary: 'bg-accent text-on-dark hover:bg-ink',
  inverse: 'bg-on-dark text-accent hover:bg-on-dark-muted hover:text-ink',
} as const;

interface ButtonLinkProps extends Omit<ComponentProps<typeof Link>, 'className'> {
  variant?: keyof typeof variants;
}

export function ButtonLink({ variant = 'primary', ...props }: ButtonLinkProps) {
  return (
    <Link
      {...props}
      className={`type-label inline-block shrink-0 rounded-[4px] px-6 py-[15px] whitespace-nowrap transition-colors ${variants[variant]}`}
    />
  );
}
