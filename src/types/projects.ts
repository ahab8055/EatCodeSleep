export type ProjectCategoryFilter =
  'all' | 'ai' | 'web-apps' | 'mobile' | 'automation' | 'saas' | 'enterprise';

export type ProjectVisualVariant = 'ai-workflow' | 'healthcare' | 'mobile-learning' | 'analytics';

export interface ProjectOutcome {
  label: string;
}

export interface WorkProject {
  id: string;
  title: string;
  category: string;
  description: string;
  technologies: string[];
  outcomes: ProjectOutcome[];
  filters: ProjectCategoryFilter[];
  visual: ProjectVisualVariant;
  featured: boolean;
  href: string;
  imageAlt: string;
  /** Loom share id (the part after loom.com/share/). Takes precedence over `image`. */
  loomId?: string;
  /** Screenshot path under /public, e.g. /work/stax-fun.png */
  image?: string;
  caseStudy?: CaseStudy;
}

export interface CaseStudyStat {
  value: string;
  label: string;
}

export interface CaseStudy {
  meta: { label: string; value: string }[];
  stats: CaseStudyStat[];
  /** Secondary screenshots (captions double as placeholder text until images exist) */
  gallery: { caption: string; image?: string }[];
  /** Optional long-form story; each block renders only when present */
  overview?: string;
  problem?: string;
  contribution?: string[];
  solution?: string;
}
