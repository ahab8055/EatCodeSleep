import type { Service } from '@/types/services';

export const servicesSection = {
  label: 'Our Expertise',
  headingLines: ['Engineering solutions', 'that drive growth.'] as const,
  description:
    'EatCodeSleep designs and builds scalable software products, AI solutions, automation systems, and cloud platforms for startups and businesses.',
} as const;

export const services: Service[] = [
  {
    id: 'web-application-development',
    title: 'Web Applications',
    description: 'Fast, scalable web platforms built on modern stacks and made to grow with you.',
    icon: 'code-2',
    technologies: ['React', 'Next.js', 'Astro', 'TypeScript', 'Node.js'],
    href: '/services/#web-application-development',
  },
  {
    id: 'mobile-app-development',
    title: 'Mobile Apps',
    description: 'Cross-platform iOS and Android apps with a polished UX and a solid backend.',
    icon: 'smartphone',
    technologies: ['React Native', 'Expo', 'Firebase', 'App Store', 'Google Play'],
    href: '/services/#mobile-app-development',
  },
  {
    id: 'ai-integration',
    title: 'AI Integration',
    description: 'Add LLMs to your product to automate work and sharpen decisions.',
    icon: 'brain-circuit',
    technologies: ['OpenAI', 'Claude', 'Gemini', 'LangChain', 'RAG'],
    href: '/services/#ai-integration',
  },
  {
    id: 'ai-agents',
    title: 'AI Agents',
    description: 'Agents that reason, plan and handle support, documents and operations.',
    icon: 'bot',
    technologies: ['OpenAI Agents', 'LangGraph', 'Vector Database', 'Memory', 'Workflows'],
    href: '/services/#ai-agents',
  },
  {
    id: 'automation-systems',
    title: 'Automation',
    description: 'Connect your tools and turn repetitive processes into reliable workflows.',
    icon: 'workflow',
    technologies: ['n8n', 'Zapier', 'Make', 'Slack', 'HubSpot', 'Stripe'],
    href: '/services/#automation-systems',
  },
  {
    id: 'cloud-backend-engineering',
    title: 'Cloud & Backend',
    description: 'APIs, auth, databases, cloud infrastructure and deploy pipelines that scale.',
    icon: 'server-cog',
    technologies: ['Node.js', 'NestJS', 'Python', 'AWS', 'Docker', 'PostgreSQL'],
    href: '/services/#cloud-backend-engineering',
  },
];
