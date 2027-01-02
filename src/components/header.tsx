import Link from 'next/link';

import { ButtonLink } from '@/components/button-link';
import { MobileMenu } from '@/components/mobile-menu';
import { navigationLinks } from '@/config/navigation';
import { siteConfig } from '@/config/site';

export function Header() {
  return (
    <header className="relative z-10">
      <div className="container-page flex items-center justify-between py-4 lg:py-6">
        <Link href="/" className="type-title-responsive whitespace-nowrap">
          {siteConfig.name}
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-9 lg:flex">
          {navigationLinks.map(({ label, href }) => (
            <Link key={href} href={href} className="type-label transition-colors hover:text-accent">
              {label}
            </Link>
          ))}
          <ButtonLink href={`mailto:${siteConfig.email}`}>Email</ButtonLink>
        </nav>
        <MobileMenu />
      </div>
    </header>
  );
}
