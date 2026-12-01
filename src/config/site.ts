import { brandConfig } from './brand';

export const siteConfig = {
  name: brandConfig.name,
  shortTitle: brandConfig.shortName,
  description:
    'Independent IELTS Academic and General Training preparation platform with structured skill modules, computer-based mock exams, and AI-guided feedback.',
  stageLabel: brandConfig.stageLabel,
  disclaimer: brandConfig.disclaimer,
} as const;
