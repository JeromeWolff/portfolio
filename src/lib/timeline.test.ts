import { describe, expect, it } from 'vitest';

import { formatPeriods, formatPeriodsShort, toBar, yearsThrough } from './timeline';

// The design draws 2020 to 2026 on a track of 770px.
const px = (percent: number) => (percent / 100) * 770;

describe('toBar', () => {
  it('includes the last month of a past role', () => {
    const bar = toBar({ start: '2020-10', end: '2021-09' }, 2026);

    expect(px(bar.left)).toBeCloseTo(82.5);
    expect(px(bar.width)).toBeCloseTo(110);
    expect(bar.current).toBe(false);
  });

  it('runs a current role to the end of the axis', () => {
    const bar = toBar({ start: '2026-08' }, 2026);

    expect(px(bar.left)).toBeCloseTo(724.17, 1);
    expect(bar.left + bar.width).toBeCloseTo(100);
    expect(bar.current).toBe(true);
  });
});

describe('formatPeriods', () => {
  const twoPeriods = [
    { start: '2020-10', end: '2021-09' },
    { start: '2022-09', end: '2024-03' },
  ] as const;

  it('formats several periods', () => {
    expect(formatPeriods(twoPeriods)).toBe('2020 – 21, 2022 – 24');
    expect(formatPeriodsShort(twoPeriods)).toBe('’20 – 21, ’22 – 24');
  });

  it('formats a single year and a current role', () => {
    expect(formatPeriods([{ start: '2021-06', end: '2021-09' }])).toBe('2021');
    expect(formatPeriodsShort([{ start: '2025-03' }])).toBe('2025 – now');
  });
});

it('lists the years of the axis', () => {
  expect(yearsThrough(2022)).toEqual([2020, 2021, 2022]);
});
