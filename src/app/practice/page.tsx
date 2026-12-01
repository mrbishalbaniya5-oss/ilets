import type { Metadata } from 'next';
import { RoutePlaceholder } from '@/components/marketing';

export const metadata: Metadata = {
  title: 'Practice Hub',
  description:
    'Targeted IELTS skill drills by question type with immediate explanation walkthroughs.',
};

export default function PracticePage() {
  return (
    <RoutePlaceholder
      title="Skill Practice Hub"
      description="Focused question-type drills for Reading, Listening, Writing, and Speaking so you can strengthen specific weak areas before full mock tests."
      details="The interactive skill practice engine will be introduced in the next build stage. Create a learner account now so your study track and target band are ready."
    />
  );
}
