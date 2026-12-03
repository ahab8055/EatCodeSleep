export type EngineeringPrincipleIcon = 'gauge' | 'blocks' | 'shield' | 'file-code';

export interface EngineeringPrinciple {
  id: string;
  title: string;
  description: string;
  icon: EngineeringPrincipleIcon;
}
