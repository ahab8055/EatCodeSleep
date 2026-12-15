import { SITE } from '@/lib/constants';
import { buildCanonicalUrl } from '@/utils/seo';

export const servicesPageSeo = {
  title: 'Software Development & AI Automation Services',
  description:
    'Software and AI development for early-stage founders: MVP development, web and mobile apps, AI integration, AI agents, automation and cloud backends.',
  canonical: buildCanonicalUrl('/services'),
  keywords: [
    'MVP development agency',
    'Software agency for startup founders',
    'Custom software development',
    'AI development services',
    'AI automation agency',
    'Web application development',
    'Mobile app development',
    'SaaS development',
    'Business workflow automation',
  ],
} as const;

export const servicesPageJsonLd = {
  type: 'ItemList',
  data: {
    name: 'EatCodeSleep Software Development & AI Automation Services',
    description: servicesPageSeo.description,
    url: servicesPageSeo.canonical,
    itemListElement: [
      {
        '@type': 'Service',
        position: 1,
        name: 'Custom Web Applications',
        description: 'Scalable SaaS platforms, dashboards, portals, and internal tools.',
        provider: { '@type': 'Organization', name: SITE.name, url: SITE.url },
        areaServed: 'Worldwide',
        serviceType: 'Web application development',
      },
      {
        '@type': 'Service',
        position: 2,
        name: 'AI-Powered Applications',
        description: 'Practical AI assistants, agents, RAG systems, and LLM integrations.',
        provider: { '@type': 'Organization', name: SITE.name, url: SITE.url },
        areaServed: 'Worldwide',
        serviceType: 'AI development services',
      },
      {
        '@type': 'Service',
        position: 3,
        name: 'Mobile Applications',
        description: 'Reliable iOS, Android, and cross-platform mobile products.',
        provider: { '@type': 'Organization', name: SITE.name, url: SITE.url },
        areaServed: 'Worldwide',
        serviceType: 'Mobile app development',
      },
      {
        '@type': 'Service',
        position: 4,
        name: 'Business Workflow Automation',
        description: 'AI workflows and automation that remove repetitive operational work.',
        provider: { '@type': 'Organization', name: SITE.name, url: SITE.url },
        areaServed: 'Worldwide',
        serviceType: 'Business workflow automation',
      },
      {
        '@type': 'Service',
        position: 5,
        name: 'Scalable Backend Systems',
        description: 'APIs, databases, authentication, and cloud infrastructure.',
        provider: { '@type': 'Organization', name: SITE.name, url: SITE.url },
        areaServed: 'Worldwide',
        serviceType: 'Backend and cloud engineering',
      },
    ],
  },
};
