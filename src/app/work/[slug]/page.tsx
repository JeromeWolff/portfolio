import Link from 'next/link';
import { notFound } from 'next/navigation';

import { CaseStudyStory } from '@/components/case-study-story';
import { SystemDiagram } from '@/components/system-diagram';
import { TextLink } from '@/components/text-link';
import { projects } from '@/config/projects';
import { siteConfig } from '@/config/site';

import type { Metadata } from 'next';

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<'/work/[slug]'>): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((candidate) => candidate.slug === slug);
  if (!project) return {};

  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: `/work/${slug}` },
    openGraph: {
      siteName: siteConfig.name,
      type: 'article',
      locale: siteConfig.locale,
      images: [siteConfig.defaultImage],
      url: `/work/${slug}`,
    },
  };
}

export default async function CaseStudyPage({ params }: PageProps<'/work/[slug]'>) {
  const { slug } = await params;
  const index = projects.findIndex((candidate) => candidate.slug === slug);
  const project = projects[index];
  if (!project) notFound();

  const next = projects[index + 1] ?? projects[0];
  const facts = [
    { label: 'Role', value: project.role },
    { label: 'Period', value: project.period },
    { label: 'Scale', value: project.scale },
    { label: 'Stack', value: project.stack.join(', ') },
  ];

  return (
    <article>
      <header className="container-page flex flex-col items-start gap-6 pt-8 pb-14 lg:gap-9 lg:pt-14 lg:pb-20">
        <TextLink href="/#work">All work</TextLink>
        <h1 className="type-page-title max-w-[1080px]">{project.title}</h1>
        <p className="type-lead max-w-[860px] text-muted">{project.summary}</p>
        <dl className="type-small flex w-full flex-col gap-3.5 border-t border-line pt-5 lg:grid lg:grid-cols-4 lg:gap-10 lg:pt-7">
          {facts.map(({ label, value }) => (
            <div key={label} className="flex gap-4 lg:flex-col lg:gap-1">
              <dt className="type-label w-16 shrink-0">{label}</dt>
              <dd className="text-muted">{value}</dd>
            </div>
          ))}
        </dl>
      </header>

      {project.system && (
        <section className="on-dark bg-ink text-on-dark">
          <div className="container-page grid items-center gap-9 py-14 lg:grid-cols-[624fr_560fr] lg:gap-24 lg:py-24">
            <div className="flex flex-col gap-5">
              <h2 className="type-heading">The system at a glance</h2>
              <p className="type-lead text-on-dark-muted">{project.system.summary}</p>
              <p className="type-label">Blue marks the layers I worked on.</p>
            </div>
            <SystemDiagram layers={project.system.layers} />
          </div>
        </section>
      )}

      <CaseStudyStory project={project} />

      <aside aria-label="Next project" className="bg-surface">
        <div className="container-page flex flex-col gap-4 py-10 lg:flex-row lg:items-center lg:justify-between lg:py-16">
          <div className="flex flex-col gap-1.5">
            <p className="type-small text-muted">
              {next.org ? `Next project: ${next.org}` : 'Next project'}
            </p>
            <p className="type-title-responsive">
              <Link href={`/work/${next.slug}`} tabIndex={-1}>
                {next.title}
              </Link>
            </p>
          </div>
          <TextLink
            href={`/work/${next.slug}`}
            className="self-start lg:self-auto"
            aria-label={`Read the case study: ${next.title}`}
          >
            Read the case study
          </TextLink>
        </div>
      </aside>
    </article>
  );
}
