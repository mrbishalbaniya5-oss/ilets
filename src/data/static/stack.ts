import type { TechStackItem } from '@/types/ielts';

export const FOUNDATION_TECH_STACK: readonly TechStackItem[] = [
  {
    name: 'Next.js 16 (App Router)',
    category: 'framework',
    summary: 'Server Components by default with modular route groups and strict server boundaries.',
  },
  {
    name: 'React 19 + TypeScript Strict',
    category: 'language',
    summary: 'Strict type checking with noUncheckedIndexedAccess and @/* path aliases.',
  },
  {
    name: 'Tailwind CSS v4 + Design Tokens',
    category: 'styling',
    summary: 'CSS variable token architecture supporting light and dark academic themes.',
  },
  {
    name: 'shadcn/ui + Radix Primitives',
    category: 'ui',
    summary: 'Accessible foundational UI components with keyboard and focus-ring discipline.',
  },
  {
    name: 'Lucide Icons + Framer Motion',
    category: 'motion',
    summary: 'Crisp functional iconography paired with restrained, reduced-motion-safe transitions.',
  },
  {
    name: 'Zod + React Hook Form + ESLint',
    category: 'validation',
    summary: 'Schema-driven form validation and Next.js Core Web Vitals lint enforcement.',
  },
];
