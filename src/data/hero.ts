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
  badge: 'Software studio for startups & scaling teams',
  status: 'Currently accepting new projects',
  trust: 'Reply within 24h · 50+ projects · 85% stay long term',
  headingLines: ['We eat problems.', 'We code products.', 'So, you sleep easy.'],
  subheading:
    'Senior engineers who take your idea, stalled MVP or AI plan to production: web platforms, mobile apps, AI and automation for startups and scaling teams.',
  primaryCta: {
    label: 'Book a discovery call',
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
  { value: '98%', label: 'Client satisfaction' },
  { value: '<24h', label: 'Average response' },
  { value: '85%', label: 'Long-term partnerships' },
] as const;
