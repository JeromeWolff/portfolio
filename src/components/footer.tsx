import Link from 'next/link';

import { legalAddress, siteConfig } from '@/config/site';
import { socialLinks } from '@/config/social';
import { currentYear } from '@/lib/current-year';

const underline =
  'underline [text-decoration-thickness:from-font] [text-underline-position:from-font] hover:no-underline';

export function Footer() {
  return (
    <footer className="on-dark bg-ink text-on-dark">
      <div className="container-page flex flex-col gap-10 pt-12 pb-8 lg:gap-16 lg:pt-18">
        <div className="flex flex-col items-start gap-5 lg:flex-row lg:items-center lg:justify-between">
          <a href={`mailto:${siteConfig.email}`} className="type-title-responsive">
            {siteConfig.email}
          </a>
          <ul className="type-label flex gap-7">
            {socialLinks.map(({ label, href }) => (
              <li key={href}>
                <a href={href} rel="me" className={underline}>
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="type-small flex flex-col gap-3 text-on-dark-muted lg:flex-row lg:justify-between">
          <p>
            © {currentYear} {siteConfig.name}
          </p>
          <p className="lg:w-[560px]">
            Hosted on Vercel, which processes access data such as your IP address to deliver this
            site. See{' '}
            <a
              href="https://vercel.com/legal/privacy-policy"
              className={`text-on-dark ${underline}`}
            >
              Vercel&apos;s privacy policy
            </a>
            .
          </p>
          {legalAddress.length > 0 ? (
            <Link href="/legal-notice" className="text-on-dark hover:underline">
              Legal notice
            </Link>
          ) : (
            // Keeps the column widths until the link is available.
            <span aria-hidden="true" className="w-[84px] max-lg:hidden" />
          )}
        </div>
      </div>
    </footer>
  );
}
