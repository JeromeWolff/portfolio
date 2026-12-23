'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';

import { ButtonLink } from '@/components/button-link';
import { navigationLinks } from '@/config/navigation';
import { siteConfig } from '@/config/site';

export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const close = () => setOpen(false);

  useEffect(() => {
    if (!open) return undefined;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setOpen(false);
      buttonRef.current?.focus();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [open]);

  return (
    <div className="lg:hidden">
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen(!open)}
        className="type-label cursor-pointer py-[11px] pl-4"
      >
        {open ? 'Close' : 'Menu'}
      </button>
      <nav
        id="mobile-menu"
        aria-label="Main"
        hidden={!open}
        className="absolute inset-x-0 top-full border-b border-line bg-bg px-5 pb-6"
      >
        <ul className="mb-6">
          {navigationLinks.map(({ label, href }) => (
            <li key={href} className="border-t border-line">
              <Link href={href} onClick={close} className="type-title-responsive block py-4">
                {label}
              </Link>
            </li>
          ))}
        </ul>
        <ButtonLink href={`mailto:${siteConfig.email}`} onClick={close}>
          Email
        </ButtonLink>
      </nav>
    </div>
  );
}
