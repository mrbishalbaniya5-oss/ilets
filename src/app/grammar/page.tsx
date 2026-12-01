import type { Metadata } from 'next';
import { RoutePlaceholder } from '@/components/marketing';

export const metadata: Metadata = {
  title: 'Grammar Practice',
  description:
    'Strengthen sentence variety, clause accuracy, and cohesive devices for IELTS Writing and Speaking.',
};

export default function GrammarPage() {
  return (
    <RoutePlaceholder
      title="Grammar Foundations"
      description="Targeted lessons and exercises on complex clauses, conditionals, passive structures, and error reduction for Band 7.0+."
      details="Interactive grammar drills and diagnostic checks will be available in an upcoming release stage."
    />
  );
}
