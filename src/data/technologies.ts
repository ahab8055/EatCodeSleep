import type { EngineeringPrinciple } from '@/types/technologies';

export const engineeringPrinciples: EngineeringPrinciple[] = [
  {
    id: 'performance-first',
    title: 'Performance First',
    description: 'We optimize for speed and efficiency from day one.',
    icon: 'gauge',
  },
  {
    id: 'scalable-architecture',
    title: 'Scalable Architecture',
    description: 'Systems designed to grow with your business.',
    icon: 'blocks',
  },
  {
    id: 'security-by-design',
    title: 'Security by Design',
    description: 'Best practices integrated throughout development.',
    icon: 'shield',
  },
  {
    id: 'long-term-maintainability',
    title: 'Long-Term Maintainability',
    description: 'Clean code and documentation built for future teams.',
    icon: 'file-code',
  },
];

export const technologyMarqueeItems = [
  'React',
  'Astro',
  'Node.js',
  'Python',
  'AWS',
  'Docker',
  'PostgreSQL',
  'Redis',
  'OpenAI',
  'Claude',
  'Gemini',
  'TypeScript',
  'Tailwind CSS',
  'n8n',
  'Supabase',
  'GitHub',
] as const;
