import type { NavItem } from '@/data/site';
import { siteConfig } from '@/data/site';

export interface HeroContent {
  badge: string;
  status: string;
  trust: string;
  headingLines: [string, string, string];
  subheading: string;
  primaryCta: {
    label: string;
    href: string;
  };
  secondaryCta: {
    label: string;
    href: string;
  };
}

export const heroContent: HeroContent = {
  badge: 'Software agency for early-stage founders',
  status: 'Currently accepting new projects',
  trust: 'Reply within 24h · 50+ projects · 10 apps live',
  headingLines: ['We eat problems.', 'We code products.', 'So, you sleep easy.'],
  subheading:
    'Senior engineers who take your idea, prototype or stalled MVP to a launched product: web and mobile apps, AI features and automation.',
  primaryCta: {
    label: siteConfig.cta.primary,
    href: siteConfig.bookingUrl,
  },
  secondaryCta: {
    label: 'View our work',
    href: '/work/',
  },
};

export const primaryNav: NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'Services', href: '/services/' },
  { label: 'Work', href: '/work/' },
  { label: 'About', href: '/about/' },
  { label: 'Insights', href: '/blog/' },
  { label: 'Contact', href: '/contact/' },
];

export const heroStats = [
  { value: '50+', label: 'Projects delivered' },
  { value: '10', label: 'Apps live in stores' },
  { value: '<24h', label: 'Reply time' },
  { value: '100%', label: 'Code & IP yours' },
] as const;
