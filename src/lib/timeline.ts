import type { Period, YearMonth } from '@/config/roles';

export const FIRST_YEAR = 2020;

export interface Bar {
  /** Offset and width in percent of the track. */
  left: number;
  width: number;
  current: boolean;
}

/** Months from January of the first year to the start of the given month. */
function monthIndex(value: YearMonth): number {
  const [year = 0, month = 0] = value.split('-').map(Number);
  return (year - FIRST_YEAR) * 12 + month - 1;
}

export function yearsThrough(lastYear: number): number[] {
  return Array.from({ length: lastYear - FIRST_YEAR + 1 }, (_, index) => FIRST_YEAR + index);
}

/** Current roles run to the end of the axis. */
export function toBar(period: Period, lastYear: number): Bar {
  const totalMonths = (lastYear - FIRST_YEAR + 1) * 12;
  const start = monthIndex(period.start);
  const end = period.end ? monthIndex(period.end) + 1 : totalMonths;

  return {
    left: (start / totalMonths) * 100,
    width: ((end - start) / totalMonths) * 100,
    current: !period.end,
  };
}

function formatPeriod({ start, end }: Period, startPrefix: string): string {
  const startYear = start.slice(0, 4);
  const from = startPrefix + (startPrefix ? startYear.slice(2) : startYear);
  if (!end) return `${from} – now`;
  const endYear = end.slice(0, 4);
  return startYear === endYear ? from : `${from} – ${endYear.slice(2)}`;
}

/** For example "2020 – 21, 2022 – 24" or "2025 – now". */
export function formatPeriods(periods: readonly Period[]): string {
  return periods.map((period) => formatPeriod(period, '')).join(', ');
}

/** Shortens the start years when there are several periods: "’20 – 21, ’22 – 24". */
export function formatPeriodsShort(periods: readonly Period[]): string {
  if (periods.length === 1) return formatPeriods(periods);
  return periods.map((period) => formatPeriod(period, '’')).join(', ');
}
