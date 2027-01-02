import { aboutConfig } from '@/config/about';

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="bg-surface">
      <div className="container-page grid gap-7 py-18 lg:grid-cols-[480fr_728fr] lg:grid-rows-[auto_1fr] lg:gap-x-18 lg:gap-y-12 lg:py-32">
        <h2 id="about-title" className="type-heading">
          {aboutConfig.title}
        </h2>
        <div className="flex flex-col gap-6 lg:col-start-2 lg:row-span-2 lg:row-start-1">
          <p className="type-lead">{aboutConfig.lead}</p>
          {aboutConfig.paragraphs.map((paragraph) => (
            <p key={paragraph} className="type-body text-muted">
              {paragraph}
            </p>
          ))}
        </div>
        <dl className="type-small flex flex-col gap-4">
          {aboutConfig.facts.map(({ label, value }) => (
            <div key={label} className="flex gap-4">
              <dt className="type-label w-20 shrink-0">{label}</dt>
              <dd className="text-muted">{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
