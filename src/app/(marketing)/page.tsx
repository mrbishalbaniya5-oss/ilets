import type { Metadata } from 'next';
import {
  AiLearningSection,
  BenefitsAndJourneySection,
  FaqSection,
  FinalCtaSection,
  HeroSection,
  LearningFeaturesSection,
  LearningRoadmapSection,
  MarketingNavbar,
  MockTestSection,
  SiteFooter,
  SkillsSection,
} from '@/components/marketing';
import { siteConfig } from '@/config/site';

export const metadata: Metadata = {
  title: {
    absolute: 'IELTS Path — Independent IELTS Preparation & Practice Platform',
  },
  description:
    'Prepare for IELTS Academic and IELTS General Training with structured Reading, Listening, Writing, and Speaking skill practice, timed mock test simulations, and AI-assisted study guidance.',
  keywords: [
    'IELTS preparation',
    'IELTS Academic',
    'IELTS General Training',
    'IELTS practice tests',
    'IELTS mock test',
    'IELTS Writing feedback',
  ],
  openGraph: {
    title: 'IELTS Path — Independent IELTS Preparation & Practice Platform',
    description: siteConfig.description,
    type: 'website',
  },
};

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <MarketingNavbar />

      <main className="flex-1">
        <HeroSection />
        <SkillsSection />
        <LearningFeaturesSection />
        <MockTestSection />
        <AiLearningSection />
        <LearningRoadmapSection />
        <BenefitsAndJourneySection />
        <FaqSection />
        <FinalCtaSection />
      </main>

      <SiteFooter />
    </div>
  );
}
