export const SITE = {
  brand: 'luxus.ai',
  name: 'Kai Löhnert',
  handle: '@luxus',
  title: 'Kai Löhnert — luxus.ai',
  tagline: 'Cybersecurity engineering, architecture, and field notes from Zürich.',
  bio: 'Cybersecurity engineer & advisor. I design resilient defenses by thinking like the people who break them—bridging technical architecture and executive security decisions.',
  location: 'Zürich, Switzerland',
  locationCode: 'ZRH · CH',
  coordinates: '47.3769° N, 8.5417° E',
  origin: 'German × Thai',
  url: 'https://luxus.ai',
  avatar: '/profile.jpg',
} as const;

export interface NavLink {
  label: string;
  href: string;
  code: string;
}

export const NAV_LINKS: readonly NavLink[] = [
  { label: 'Overview', href: '/', code: '00' },
  { label: 'CV', href: '/cv', code: '01' },
  { label: 'Blog', href: '/blog', code: '02' },
];

export interface SocialLink {
  label: string;
  href: string;
  display: string;
}

export const SOCIAL_LINKS: readonly SocialLink[] = [
  {
    label: 'GitHub',
    href: 'https://github.com/luxus',
    display: 'github.com/luxus',
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/luxus',
    display: 'linkedin.com/in/luxus',
  },
  {
    label: 'X',
    href: 'https://x.com/luxus',
    display: 'x.com/luxus',
  },
];
