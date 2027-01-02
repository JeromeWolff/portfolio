import type { SystemNode } from '@/config/projects';

export function SystemDiagram({ layers }: { layers: readonly (readonly SystemNode[])[] }) {
  return (
    <ul aria-label="System layers, top to bottom" className="flex flex-col gap-1.5">
      {layers.map((nodes) => (
        <li key={nodes.map(({ name }) => name).join()}>
          <ul className="flex flex-col gap-1.5 lg:flex-row">
            {nodes.map(({ name, detail, own, narrow }) => (
              <li
                key={name}
                className={`flex flex-col gap-0.5 rounded-[3px] px-4 py-3.5 text-on-dark ${own ? 'bg-accent' : 'bg-dark-raised'} ${narrow ? 'lg:w-[150px] lg:shrink-0' : 'lg:min-w-0 lg:flex-1'}`}
              >
                <span className="type-label">{name}</span>
                <span className={`type-small ${own ? '' : 'text-on-dark-muted'}`}>{detail}</span>
              </li>
            ))}
          </ul>
        </li>
      ))}
    </ul>
  );
}
