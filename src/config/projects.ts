export interface SystemNode {
  name: string;
  detail: string;
  /** Marks a layer Jerome worked on. */
  own?: boolean;
  /** Fixed narrow width next to a wide neighbour. */
  narrow?: boolean;
}

export interface Project {
  slug: string;
  /** Company behind the project, if there is one. */
  org?: string;
  title: string;
  /** Line above the title on the home page. */
  meta: string;
  card: { problem: string; result: string };
  summary: string;
  role: string;
  period: string;
  scale: string;
  stack: readonly string[];
  /** Layers of the system, top to bottom. Without it the page has no diagram section. */
  system?: { summary: string; layers: readonly (readonly SystemNode[])[] };
  context: string;
  challenge: readonly string[];
  approach: readonly { title: string; text: string }[];
  outcome: string;
  lesson: string;
}

/** The first project is the flagship on the home page. */
export const projects: readonly [Project, ...Project[]] = [
  {
    slug: 'gommehd',
    org: 'GommeHDnet',
    title: 'Game frameworks for a network of 4.4M players',
    meta: 'GommeHDnet, Java Developer, 2020 – 2024',
    card: {
      problem:
        'Everything is concurrent and nothing forgives latency. A single dropped tick is visible to thousands of people at once.',
      result:
        "Games and frameworks that held up under the network's real traffic for years, used daily by players and by the developers building on top.",
    },
    summary:
      'Shared frameworks and mini-games running across one of the largest German multiplayer networks, where a single dropped tick is visible to thousands of people at once.',
    role: 'Java Developer',
    period: '2020 – 2021, 2022 – 2024',
    scale: '4.4M+ registered players',
    stack: ['Java', 'Netty', 'Cassandra', 'Redis', 'MySQL', 'ZooKeeper'],
    system: {
      summary:
        'Dozens of game servers share the same player data and have to come and go without taking a live round down with them.',
      layers: [
        [{ name: 'Players', detail: '4.4M+ registered' }],
        [{ name: 'Netty', detail: 'Transport' }],
        [
          {
            name: 'Game servers and mini-games',
            detail: 'Dozens, joining and leaving live',
            own: true,
          },
          { name: 'ZooKeeper', detail: 'Coordination', narrow: true },
        ],
        [{ name: 'Shared frameworks', detail: 'Matchmaking, game state, player data', own: true }],
        [
          { name: 'Redis', detail: 'Volatile state' },
          { name: 'Cassandra', detail: 'Write-heavy player data' },
          { name: 'MySQL', detail: 'Relational data' },
        ],
      ],
    },
    context:
      'GommeHD is one of the biggest German-speaking multiplayer networks. I worked on the mini-games and the internal frameworks underneath them: matchmaking, game state, player data, and the plumbing that connects dozens of game servers.',
    challenge: [
      'Everything is concurrent and nothing forgives latency. A player joining a round, a stat being written, a server rejoining the cluster: all of it happens thousands of times a minute, and any stall is something real people feel instantly.',
      "The frameworks weren't only mine, either. Other developers built their games on them, so an awkward API was a cost multiplied across the whole team.",
    ],
    approach: [
      {
        title: 'Treat the framework as a product',
        text: 'It had internal users, so it got clear boundaries, sane defaults, and APIs that were hard to misuse.',
      },
      {
        title: 'Keep hot paths off the database',
        text: 'Redis for volatile state, Cassandra for write-heavy player data, MySQL where relational integrity actually mattered.',
      },
      {
        title: 'Let servers come and go',
        text: 'ZooKeeper for coordination and Netty for transport, so a server could leave without taking live rounds down with it.',
      },
    ],
    outcome:
      "Games and frameworks that held up under the network's real traffic for years, used daily by millions of players and by the developers building on top of them.",
    lesson:
      'The API you ship is the one people live with. I learned to optimize for the second reader of the code, not the first writer.',
  },
  {
    slug: 'shabo',
    org: 'Shabo Group',
    title: 'A marketplace for local Edeka stores',
    meta: 'Shabo Group, CTO, 2025 – now',
    card: {
      problem:
        'Independent franchise stores each need an online shop, but none should have to build or run one alone.',
      result:
        'One multi-tenant platform, taking shape now, that adds new stores without forking the code.',
    },
    summary:
      'An online-ordering platform that lets independently run franchise stores sell locally without each one reinventing a webshop.',
    role: 'CTO',
    period: '2025 – now',
    scale: 'Multi-tenant, franchise-wide',
    stack: ['Java', 'Spring', 'TypeScript', 'React', 'PostgreSQL'],
    context:
      'Local Edeka stores run as independent franchises. Each needs an online storefront, but none should have to build or operate one alone. We are building the shared platform: one system, many stores, each with its own catalogue, pricing and logistics.',
    challenge: [
      'Multi-tenancy is the whole problem in disguise. Stores need to feel independent, with their own products, prices and delivery zones, while everything runs on one codebase and one operations team.',
      'Get the tenant boundaries wrong early and you pay for it in every feature afterwards.',
    ],
    approach: [
      {
        title: 'Make the store the tenant boundary',
        text: 'Modeled that way from day one, so isolation is a property of the data model rather than something bolted on later.',
      },
      {
        title: 'Keep the domains separate',
        text: 'Ordering, catalogue and logistics are separate domains, so each can evolve, and be reasoned about, on its own.',
      },
      {
        title: 'Choose boring tools',
        text: 'Well-understood technology, so the team spends its attention on the domain and not on the framework.',
      },
    ],
    outcome:
      'A platform taking shape that store owners can run without a technical background, and that we can extend to new stores without forking the code.',
    lesson:
      "The hardest calls are the ones you make before there's traffic to justify them. I spend architectural budget where reversing the decision later would be expensive, and stay cheap everywhere else.",
  },
  {
    slug: 'valorbyte',
    org: 'Valorbyte',
    title: 'A platform for skill-based competition',
    meta: 'Valorbyte, Managing Director (non-operational)',
    card: {
      problem:
        'When money rides on a match, results must be verifiable and still feel instant on a phone.',
      result:
        'A game-agnostic backend: new titles plug into matchmaking and payouts instead of rebuilding them each time.',
    },
    summary:
      'Mobile games, plus the backend that turns them into fair, real-money skill competitions.',
    role: 'Managing Director (non-operational)',
    period: '2025 – now',
    scale: 'Mobile games and platform',
    stack: ['Java', 'Spring', 'Unity', 'C#', 'ASP.NET'],
    context:
      'Valorbyte builds mobile games and a platform that runs skill-based competitions on top of them. The games are the fun part; the platform is where trust lives: matchmaking, results, payouts, and the rules that keep it fair.',
    challenge: [
      'When money rides on a match, correctness and fairness stop being nice-to-haves. Results have to be verifiable, matches have to be tamper-resistant, and the whole thing has to feel instant on a phone with a flaky connection.',
    ],
    approach: [
      {
        title: 'Let the server decide',
        text: 'The playful client is split from the authoritative backend: the game entertains, the server decides.',
      },
      {
        title: 'Make every result auditable',
        text: 'Competition and wallet logic can be audited, so a disputed result has a single source of truth.',
      },
      {
        title: 'Keep the platform game-agnostic',
        text: 'A new title plugs into matchmaking and payouts instead of rebuilding them.',
      },
    ],
    outcome:
      'A shared platform new games can sit on top of, rather than a stack of one-off backends.',
    lesson:
      'Owning the trade-offs end to end, from a Unity frame budget to the company\'s cash flow, made me far more deliberate about what "done" actually means.',
  },
  {
    slug: 'sovereign-serverless',
    title: 'Serverless functions on German infrastructure',
    meta: 'Independent project, ongoing',
    card: {
      problem:
        'European teams want serverless ergonomics without their data leaving the jurisdiction.',
      result:
        'A working prototype with WASM isolation and a Rust runtime on commodity German hosting.',
    },
    summary:
      'A function platform built around data sovereignty: deploy small units of code that run entirely on German-hosted infrastructure.',
    role: 'Personal project',
    period: 'Ongoing',
    scale: 'Research and prototype',
    stack: ['Rust', 'WASM', 'Kubernetes', 'Hetzner'],
    context:
      'Plenty of European teams want serverless ergonomics without their data leaving the jurisdiction. This is my ongoing exploration of what that platform looks like: push a function, get an endpoint, and know exactly where it runs.',
    challenge: [
      "Serverless is easy to describe and hard to make cheap. Cold starts, isolation between tenants, and predictable performance all fight each other, especially without a hyperscaler's scale to hide the costs.",
    ],
    approach: [
      {
        title: 'Isolate with WASM',
        text: 'Small, fast to start and sandboxed by design, with Rust for the runtime around it.',
      },
      {
        title: 'Run on commodity hosting',
        text: 'It targets commodity German hosting to prove the economics work without hyperscaler pricing.',
      },
      {
        title: 'Keep the surface tiny',
        text: "A platform's job is to disappear.",
      },
    ],
    outcome:
      'A working answer to a question I kept running into: can you have serverless ergonomics and data sovereignty at the same time?',
    lesson:
      "Every convenience I'd taken for granted is a decision someone once made. Now I'm the one making them.",
  },
];
