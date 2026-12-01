import type { Metadata } from 'next';
import { RoutePlaceholder } from '@/components/marketing';

export const metadata: Metadata = {
  title: 'IELTS Writing',
  description:
    'Practise Academic Task 1 reports, General Training letters, and Task 2 argumentative essays.',
};

export default function WritingPage() {
  return (
    <RoutePlaceholder
      title="IELTS Writing Practice"
      description="Improve Task Achievement, Coherence and Cohesion, Lexical Resource, and Grammatical Range across Writing Task 1 and Task 2."
      details="The timed essay editor and upcoming AI-assisted feedback workflow will launch in the Writing practice stage."
    />
  );
}
