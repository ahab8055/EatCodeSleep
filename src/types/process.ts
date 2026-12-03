export type ProcessIconName = 'search' | 'blocks' | 'code-2' | 'shield-check' | 'trending-up';

export interface ProcessStep {
  id: string;
  number: string;
  title: string;
  description: string;
  icon: ProcessIconName;
}
