/** Year and month, for example "2020-10". */
export type YearMonth = `${number}-${number}`;

export interface Period {
  start: YearMonth;
  /** Last month worked. Leave out for a current role. */
  end?: YearMonth;
}

export interface Role {
  title: string;
  company: string;
  periods: readonly Period[];
}

/** Every role, ordered by the first start date. */
export const roles: readonly Role[] = [
  {
    title: 'Java Developer',
    company: 'GommeHDnet',
    periods: [
      { start: '2020-10', end: '2021-09' },
      { start: '2022-09', end: '2024-03' },
    ],
  },
  {
    title: 'IT Specialist',
    company: 'Kreide-Farbenwerk Rügen',
    periods: [{ start: '2021-06', end: '2021-09' }],
  },
  {
    title: 'Executive Assistant',
    company: 'Rügentest',
    periods: [{ start: '2021-09', end: '2022-10' }],
  },
  {
    title: 'Customer Service',
    company: 'regiocom',
    periods: [{ start: '2023-06', end: '2023-11' }],
  },
  { title: 'Managing Director', company: 'Valorbyte', periods: [{ start: '2025-03' }] },
  { title: 'CTO', company: 'Shabo Group', periods: [{ start: '2025-06' }] },
  { title: 'Managing Director', company: 'WIG Capital', periods: [{ start: '2025-07' }] },
  { title: 'Partner', company: 'Wolff-Consulting', periods: [{ start: '2025-12' }] },
  { title: 'Application Developer', company: 'SEfA', periods: [{ start: '2026-08' }] },
];
