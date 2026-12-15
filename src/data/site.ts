import { bookingUrl } from '@/lib/booking';
import { SITE } from '@/lib/constants';

export interface NavItem {
  label: string;
  href: string;
  external?: boolean;
}

export interface SiteConfig {
  name: string;
  tagline: string;
  description: string;
  url: string;
  locale: string;
  twitterHandle: string;
  email: string;
  /** Google Calendar Appointment Schedule (Meet) public booking page */
  bookingUrl: string;
  /** One primary + one secondary CTA label site-wide */
  cta: { primary: string; secondary: string; secondaryHref: string };
  navigation: NavItem[];
  footer: {
    navigation: NavItem[];
    legal: NavItem[];
  };
}

export const siteConfig: SiteConfig = {
  name: SITE.name,
  tagline: 'Software that works as hard as you do.',
  description:
    'EatCodeSleep is a software and AI agency helping early-stage founders design, build and launch their first product.',
  url: SITE.url,
  locale: SITE.locale,
  twitterHandle: SITE.twitterHandle,
  email: 'contact@eatcodesleep.org',
  bookingUrl,
  cta: {
    primary: 'Book a free 30-min call',
    secondary: 'Send project details',
    secondaryHref: '/contact/#project-form',
  },
  navigation: [
    { label: 'Home', href: '/' },
    { label: 'Services', href: '/services/' },
    { label: 'Work', href: '/work/' },
    { label: 'About', href: '/about/' },
    { label: 'Insights', href: '/blog/' },
    { label: 'Contact', href: '/contact/' },
  ],
  footer: {
    navigation: [
      { label: 'Home', href: '/' },
      { label: 'Services', href: '/services/' },
      { label: 'Work', href: '/work/' },
      { label: 'About', href: '/about/' },
      { label: 'Insights', href: '/blog/' },
      { label: 'Contact', href: '/contact/' },
    ],
    legal: [
      { label: 'Privacy', href: '/privacy/' },
      { label: 'Terms', href: '/terms/' },
    ],
  },
};
