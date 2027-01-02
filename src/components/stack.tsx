import { stackConfig } from '@/config/home';

export function Stack() {
  return (
    <section
      id="stack"
      aria-labelledby="stack-title"
      className="container-page flex flex-col gap-8 py-18 lg:gap-14 lg:py-32"
    >
      <h2 id="stack-title" className="type-heading">
        {stackConfig.title}
      </h2>
      <dl>
        {stackConfig.groups.map(({ title, items }) => (
          <div
            key={title}
            className="flex flex-col gap-1.5 border-t border-line py-[18px] lg:flex-row lg:gap-10 lg:py-6"
          >
            <dt className="type-title-responsive lg:w-[330px] lg:shrink-0">{title}</dt>
            <dd className="type-lead text-muted">{items.join(', ')}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
