import type {
  ContactChoiceOption,
  ContactHeroContent,
  ContactOption,
  ContactProcessStep,
} from '@/types/contact';
import { SITE } from '@/lib/constants';
import { buildCanonicalUrl } from '@/utils/seo';
import { siteConfig } from '@/data/site';

export const contactPageSeo = {
  title: 'Contact · Start Your Software & AI Project',
  socialTitle: 'Contact EatCodeSleep | Start Your Software & AI Project',
  description:
    'Talk to EatCodeSleep about building your MVP, web or mobile app, or AI product. Free discovery call; reply within 24 hours.',
  canonical: buildCanonicalUrl('/contact'),
  keywords: [
    'contact EatCodeSleep',
    'start a software project',
    'AI development inquiry',
    'hire software engineers',
  ],
} as const;

export const contactPageJsonLd = {
  type: 'Organization',
  data: {
    name: SITE.name,
    url: SITE.url,
    email: siteConfig.email,
    description: contactPageSeo.description,
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'sales',
      email: siteConfig.email,
      availableLanguage: ['English'],
    },
  },
};

export const contactHero: ContactHeroContent = {
  label: 'START A PROJECT',
  headingLines: ['Have an idea?', "Let's build it."],
  description:
    'Tell us about your idea or the product you\'re stuck on. We\'ll reply within 24 hours with a recommended approach.',
  availability: 'Currently accepting new projects',
};

export const contactOptions: ContactOption[] = [
  {
    id: 'discovery-call',
    icon: 'calendar',
    title: 'Book a free 30-min call',
    description: 'Talk through your idea, goals, timeline and budget with an engineer.',
    ctaLabel: siteConfig.cta.primary,
    href: siteConfig.bookingUrl,
  },
  {
    id: 'project-details',
    icon: 'message-square',
    title: 'Send project details',
    description: 'Share your requirements and get a recommended approach within 24 hours.',
    ctaLabel: siteConfig.cta.secondary,
    href: '#project-form',
  },
  {
    id: 'email',
    icon: 'mail',
    title: 'Email Us',
    description: 'For general questions and partnership opportunities.',
    ctaLabel: siteConfig.email,
    href: `mailto:${siteConfig.email}`,
    email: siteConfig.email,
  },
];

export const buildTypeOptions: ContactChoiceOption[] = [
  { id: 'web-application', label: 'Web Application' },
  { id: 'mobile-application', label: 'Mobile Application' },
  { id: 'ai-solution', label: 'AI Solution' },
  { id: 'automation-system', label: 'Automation System' },
  { id: 'saas-product', label: 'SaaS Product' },
  { id: 'other', label: 'Other' },
];

export const projectStageOptions: ContactChoiceOption[] = [
  { id: 'idea', label: 'Idea' },
  { id: 'prototype', label: 'Prototype / no-code' },
  { id: 'stalled-mvp', label: 'Stalled MVP' },
  { id: 'live-product', label: 'Live product, needs AI or features' },
];

export const budgetOptions: ContactChoiceOption[] = [
  { id: '10k-25k', label: '$10k – $25k' },
  { id: '25k-50k', label: '$25k – $50k' },
  { id: '50k-plus', label: '$50k+' },
  { id: 'not-sure', label: 'Not sure yet' },
];

export const contactProcessSteps: ContactProcessStep[] = [
  {
    id: 'review',
    number: '01',
    title: 'Review',
    description: 'We analyze your requirements and project goals.',
  },
  {
    id: 'discovery',
    number: '02',
    title: 'Discovery',
    description: 'We discuss your vision, challenges, and technical options.',
  },
  {
    id: 'proposal',
    number: '03',
    title: 'Proposal',
    description: 'We provide recommended solutions, timeline, and approach.',
  },
  {
    id: 'build',
    number: '04',
    title: 'Build',
    description: 'Our team starts creating your product.',
  },
];

export const contactFormCopy = {
  title: 'Project Builder',
  description:
    'Answer a few questions — it feels like product onboarding, and helps us prepare a sharp technical recommendation.',
  submitLabel: siteConfig.cta.secondary,
  successTitle: 'Message received',
  successDescription:
    'Thanks for reaching out. We will review your details and reply with next steps within 24 hours.',
} as const;
