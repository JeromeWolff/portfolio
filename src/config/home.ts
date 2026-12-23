export const heroConfig = {
  title: 'I build the backends that carry millions of users.',
  lead: "I'm Jerome, a systems engineer in Bremerhaven. I develop applications at SEfA and lead engineering as CTO at Shabo Group. Before that I built game frameworks for a network with 4.4M+ registered players.",
  cta: { label: 'See the work', href: '/#work' },
} as const;

export const workConfig = {
  title: "Four systems I've lived inside",
  lead: 'What they were, what made them hard, and what came out of it.',
} as const;

export const stackConfig = {
  title: 'Tools I actually reach for',
  groups: [
    {
      title: 'Languages',
      items: ['Java', 'Kotlin', 'TypeScript', 'JavaScript', 'C#', 'Rust', 'Python'],
    },
    {
      title: 'Backend',
      items: [
        'Spring Boot',
        'Spring Cloud',
        'ASP.NET',
        'Axum',
        'Actix-web',
        'REST',
        'gRPC',
        'WebSockets',
      ],
    },
    {
      title: 'DevOps & Cloud',
      items: [
        'Docker',
        'Kubernetes',
        'CI/CD',
        'ArgoCD',
        'Terraform',
        'AWS',
        'Google Cloud',
        'Hetzner',
      ],
    },
    {
      title: 'Data & Messaging',
      items: [
        'PostgreSQL',
        'MySQL',
        'MariaDB',
        'MongoDB',
        'Cassandra',
        'Redis',
        'Kafka',
        'RabbitMQ',
      ],
    },
    {
      title: 'Frontend & Mobile',
      items: ['React', 'React Native', 'Angular', 'Astro', 'Flutter', 'HTML/CSS'],
    },
  ],
} as const;
