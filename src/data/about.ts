import { SITE } from '@/lib/constants';
import { buildCanonicalUrl } from '@/utils/seo';
import { siteConfig } from '@/data/site';

export const aboutPageSeo = {
  title: 'About · Software Engineering & AI Innovation',
  description:
    'Learn about EatCodeSleep, a software engineering company building modern applications, AI solutions, and automation systems for businesses worldwide.',
  canonical: buildCanonicalUrl('/about'),
  keywords: [
    'About EatCodeSleep',
    'software engineering company',
    'AI innovation',
    'software craftsmanship',
    'engineering philosophy',
  ],
  socialTitle: 'About EatCodeSleep | Software Engineering & AI Innovation',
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
    sameAs: [],
  },
};
