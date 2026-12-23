export const siteConfig = {
  name: 'Jerome Wolff',
  title: 'Jerome Wolff — Backend & systems engineer',
  description:
    'Jerome Wolff is a backend and systems engineer and CTO in Germany. He builds distributed backends, marketplace and gaming platforms, and the infrastructure other developers rely on. Case studies, stack, and experience.',
  keywords: [
    'Jerome Wolff',
    'Full Stack Developer',
    'Java',
    'TypeScript',
    'React Native',
    'Spring',
    'MySQL',
    'Redis',
    'CTO',
    'Managing Director',
    'web development',
    'mobile games',
    'marketplace',
    'multiplayer',
    'developer portfolio',
  ],
  defaultImage: '/android-chrome-512x512.png',
  locale: 'en_US',
  twitter: '@LinuxServerDEV',
  url: process.env.PUBLIC_SITE_URL ?? 'https://www.jeromewolff.de',
  email: 'hello@jeromewolff.de',
} as const;

/**
 * Postal address for the legal notice, one entry per line. While this is empty, /legal-notice
 * returns 404 and the footer does not link to it.
 */
export const legalAddress: readonly string[] = [];
