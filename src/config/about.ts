export const aboutConfig = {
  title: "Who's behind the systems",
  facts: [
    { label: 'Based', value: 'Bremerhaven, Germany' },
    { label: 'Focus', value: 'Distributed systems' },
    { label: 'Stack', value: 'JVM, Rust, TypeScript' },
    { label: 'Cloud', value: 'Kubernetes, Hetzner, AWS, GCP' },
  ],
  lead: "I got into this the practical way. My first paid work was keeping a company's website running and, on one memorable occasion, programming a Siemens controller for an aquaponics system in ladder logic. I still enjoy saying that sentence out loud.",
  paragraphs: [
    'From there I built game frameworks for a multiplayer network used by millions of people. That\'s where I learned what "at scale" actually costs, and why the unglamorous parts (data models, coordination, APIs other people rely on) decide whether a system survives.',
    'Today I modernize frontend systems with TypeScript and SvelteKit at SEfA and lead the development of a franchise marketplace as CTO at Shabo Group. What I care about is the boring kind of good: systems that stay up, code the next person can read, and decisions that still look sensible a year later.',
    'Off the clock I read about economics, politics and strategy. Less defensibly, I collect fragrances.',
  ],
} as const;
