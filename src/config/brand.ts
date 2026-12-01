export const brandConfig = {
  name: 'IELTS Path',
  shortName: 'IELTS Path',
  tagline: 'Structured preparation for Academic and General Training mastery.',
  disclaimer:
    'Independent IELTS preparation platform. Not affiliated with Cambridge University Press & Assessment, the British Council, or IDP Education.',
  stageLabel: 'Design System & Visual Identity',
  palette: {
    primaryName: 'Academic Indigo',
    accentName: 'Progress Teal',
    neutralName: 'Slate Paper',
  },
} as const;

export type BrandConfig = typeof brandConfig;
