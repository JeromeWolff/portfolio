import { TextLink } from '@/components/text-link';

import type { Project } from '@/config/projects';

export function ProjectCard({ project }: { project: Project }) {
  const summary = [
    { label: 'Problem', text: project.card.problem },
    { label: 'Result', text: project.card.result },
  ];

  return (
    <article className="flex flex-col gap-7 rounded-[6px] bg-surface p-7">
      <div className="flex flex-col gap-2.5">
        <p className="type-small text-muted">{project.meta}</p>
        <h3 className="type-title">{project.title}</h3>
      </div>
      {summary.map(({ label, text }) => (
        <div key={label} className="flex flex-col gap-1">
          <h4 className="type-label">{label}</h4>
          <p className="type-body text-muted">{text}</p>
        </div>
      ))}
      <div className="mt-auto flex flex-col items-start gap-4">
        <p className="type-small text-muted">{project.stack.join(', ')}</p>
        <TextLink
          href={`/work/${project.slug}`}
          aria-label={`Read the case study: ${project.title}`}
        >
          Read the case study
        </TextLink>
      </div>
    </article>
  );
}
