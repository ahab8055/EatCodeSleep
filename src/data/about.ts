import { SITE } from '@/lib/constants';
import { buildCanonicalUrl } from '@/utils/seo';
import { siteConfig } from '@/data/site';
import { socialLinks } from '@/data/navigation';

export const aboutPageSeo = {
  title: 'About · Software & AI Agency for Founders',
  description:
    'Meet EatCodeSleep, a software and AI agency that helps early-stage founders turn ideas into launched products.',
  canonical: buildCanonicalUrl('/about'),
  keywords: [
    'About EatCodeSleep',
    'software agency for founders',
    'AI innovation',
    'software craftsmanship',
    'engineering philosophy',
  ],
  socialTitle: 'About EatCodeSleep | Software & AI Agency for Founders',
} as const;

export const aboutPageJsonLd = {
  type: 'Organization',
  data: {
    name: SITE.name,
    url: SITE.url,
    email: siteConfig.email,
    description: aboutPageSeo.description,
    foundingPhilosophy:
      'Great software is built with intention, craftsmanship, and measurable impact.',
    knowsAbout: [
      'Custom software development',
      'AI solutions',
      'Business automation',
      'Cloud engineering',
      'Product design',
    ],
    sameAs: socialLinks.map((link) => link.href),
  },
};
