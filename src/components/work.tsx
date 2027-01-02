import { ButtonLink } from '@/components/button-link';
import { ProjectCard } from '@/components/project-card';
import { SystemDiagram } from '@/components/system-diagram';
import { workConfig } from '@/config/home';
import { projects } from '@/config/projects';

import type { Project } from '@/config/projects';

function Flagship({ project }: { project: Project }) {
  const summary = [
    { label: 'Problem', text: project.card.problem },
    { label: 'Result', text: project.card.result },
  ];

  return (
    <article className="on-dark grid items-center gap-9 rounded-[6px] bg-ink px-6 pt-7 pb-6 text-on-dark lg:grid-cols-[536fr_560fr] lg:gap-18 lg:p-14">
      <div className="flex flex-col items-start gap-6 lg:gap-8">
        <div className="flex flex-col gap-3.5">
          <p className="type-small text-on-dark-muted">{project.meta}</p>
          <h3 className="type-heading">{project.title}</h3>
        </div>
        {summary.map(({ label, text }) => (
          <div key={label} className="flex flex-col gap-1">
            <h4 className="type-label">{label}</h4>
            <p className="type-body text-on-dark-muted">{text}</p>
          </div>
        ))}
        <ButtonLink
          variant="inverse"
          href={`/work/${project.slug}`}
          aria-label={`Read the case study: ${project.title}`}
        >
          Read the case study
        </ButtonLink>
      </div>
      {project.system && <SystemDiagram layers={project.system.layers} />}
    </article>
  );
}

export function Work() {
  const [flagship, ...others] = projects;

  return (
    <section
      id="work"
      aria-labelledby="work-title"
      className="container-page flex flex-col gap-5 py-18 lg:gap-6 lg:py-32"
    >
      <div className="flex flex-col gap-4 pb-3 lg:pb-8">
        <h2 id="work-title" className="type-heading">
          {workConfig.title}
        </h2>
        <p className="type-lead text-muted">{workConfig.lead}</p>
      </div>
      <Flagship project={flagship} />
      <div className="grid gap-5 lg:grid-cols-3 lg:gap-6">
        {others.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </section>
  );
}
