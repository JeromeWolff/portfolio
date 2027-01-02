import { ButtonLink } from '@/components/button-link';
import { PathTrace } from '@/components/path-trace';
import { heroConfig } from '@/config/home';

export function Hero() {
  return (
    <section className="container-page flex flex-col gap-6 pt-10 pb-16 lg:gap-9 lg:pt-18 lg:pb-24">
      <h1 className="type-display">{heroConfig.title}</h1>
      <div className="flex flex-col items-start gap-6 lg:flex-row lg:items-end lg:justify-between">
        <p className="type-lead max-w-[760px] text-muted">{heroConfig.lead}</p>
        <ButtonLink href={heroConfig.cta.href}>{heroConfig.cta.label}</ButtonLink>
      </div>
      <PathTrace />
    </section>
  );
}
