import type { Project } from '@/config/projects';
import type { ReactNode } from 'react';

function Chapter({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="grid gap-3.5 lg:grid-cols-[420fr_800fr] lg:gap-15">
      <h2 className="type-heading">{title}</h2>
      <div className="flex flex-col gap-6 lg:gap-8 lg:pt-2">{children}</div>
    </section>
  );
}

export function CaseStudyStory({ project }: { project: Project }) {
  return (
    <div className="container-page flex flex-col gap-12 py-16 lg:gap-22 lg:py-28">
      <Chapter title="Context">
        <p className="type-lead text-muted">{project.context}</p>
      </Chapter>
      <Chapter title="The hard part">
        {project.challenge.map((paragraph) => (
          <p key={paragraph} className="type-lead text-muted">
            {paragraph}
          </p>
        ))}
      </Chapter>
      <Chapter title="Approach">
        {project.approach.map(({ title, text }) => (
          <div key={title} className="flex flex-col gap-1.5">
            <h3 className="type-title-responsive">{title}</h3>
            <p className="type-lead text-muted">{text}</p>
          </div>
        ))}
      </Chapter>
      <Chapter title="Outcome">
        <p className="type-lead text-muted">{project.outcome}</p>
      </Chapter>
      <Chapter title="What it taught me">
        <p className="type-title-responsive">{project.lesson}</p>
      </Chapter>
    </div>
  );
}
