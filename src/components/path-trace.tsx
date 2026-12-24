import { roles } from '@/config/roles';
import { currentYear } from '@/lib/current-year';
import { formatPeriods, formatPeriodsShort, toBar, yearsThrough } from '@/lib/timeline';

const rowColumns = 'lg:grid-cols-[330px_1fr_180px]';

/** Every role as a bar on a shared time axis. The bars repeat the dates, so they are decorative. */
export function PathTrace() {
  const years = yearsThrough(currentYear);
  const offset = (index: number) => `${(index / years.length) * 100}%`;

  return (
    <section id="path" aria-labelledby="path-title" className="scroll-mt-6 pt-6 lg:pt-7">
      <div className={`grid ${rowColumns}`}>
        <h2 id="path-title" className="type-label max-lg:sr-only">
          Every role since 2020
        </h2>
        <div aria-hidden="true" className="type-small relative h-7 text-muted">
          {years.map((year, index) => (
            <span key={year} className="absolute top-0" style={{ left: offset(index) }}>
              <span className="lg:hidden">’{String(year).slice(2)}</span>
              <span className="max-lg:hidden">{year}</span>
            </span>
          ))}
        </div>
      </div>
      <ol className="flex flex-col gap-3.5 max-lg:mt-3.5 lg:gap-0">
        {roles.map(({ title, company, periods }) => (
          <li
            key={`${title} ${company}`}
            className={`type-small grid grid-cols-[1fr_auto] gap-x-2 gap-y-0.5 lg:items-center lg:gap-0 ${rowColumns}`}
          >
            <p className="lg:text-muted">
              <span className="type-label text-ink">{title}</span>
              <span className="lg:hidden">, </span>
              <span className="lg:ml-2">{company}</span>
            </p>
            <p className="text-muted lg:order-last lg:pl-6">
              <span className="lg:hidden">{formatPeriodsShort(periods)}</span>
              <span className="max-lg:hidden">{formatPeriods(periods)}</span>
            </p>
            <div aria-hidden="true" className="relative h-[22px] max-lg:col-span-2 lg:h-9">
              <span className="absolute inset-x-0 top-1.5 h-2.5 rounded-[2px] bg-line lg:hidden" />
              {[...years, currentYear + 1].map((year, index) => (
                <span
                  key={year}
                  className="absolute inset-y-0 w-px bg-line max-lg:hidden"
                  style={{ left: offset(index) }}
                />
              ))}
              {periods.map((period) => {
                const { left, width, current } = toBar(period, currentYear);
                return (
                  <span
                    key={period.start}
                    className={`absolute top-1.5 h-2.5 rounded-[2px] lg:top-[9px] lg:h-[18px] ${current ? 'bg-accent' : 'bg-muted lg:bg-past'}`}
                    style={{ left: `${left}%`, width: `${width}%` }}
                  />
                );
              })}
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
