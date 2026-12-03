import {
  type SimpleIcon,
  siAstro,
  siClaude,
  siDocker,
  siGithub,
  siGooglegemini,
  siN8n,
  siNodedotjs,
  siPostgresql,
  siPython,
  siReact,
  siRedis,
  siSupabase,
  siTailwindcss,
  siTypescript,
} from 'simple-icons';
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

/** Hero logo strip. `icon` comes from simple-icons; AWS and OpenAI have no icon there, so they render as text. */
export const technologyMarqueeItems: { name: string; icon?: SimpleIcon }[] = [
  { name: 'React', icon: siReact },
  { name: 'Astro', icon: siAstro },
  { name: 'Node.js', icon: siNodedotjs },
  { name: 'Python', icon: siPython },
  { name: 'AWS' },
  { name: 'Docker', icon: siDocker },
  { name: 'PostgreSQL', icon: siPostgresql },
  { name: 'Redis', icon: siRedis },
  { name: 'OpenAI' },
  { name: 'Claude', icon: siClaude },
  { name: 'Gemini', icon: siGooglegemini },
  { name: 'TypeScript', icon: siTypescript },
  { name: 'Tailwind CSS', icon: siTailwindcss },
  { name: 'n8n', icon: siN8n },
  { name: 'Supabase', icon: siSupabase },
  { name: 'GitHub', icon: siGithub },
];
