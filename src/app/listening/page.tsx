import type { Metadata } from 'next';
import { RoutePlaceholder } from '@/components/marketing';

export const metadata: Metadata = {
  title: 'IELTS Listening',
  description:
    'Build accuracy across all four IELTS Listening parts with transcripts and distractor walkthroughs.',
};

export default function ListeningPage() {
  return (
    <RoutePlaceholder
      title="IELTS Listening Practice"
      description="Develop focused listening comprehension across conversations, everyday monologues, academic seminars, and university lectures."
      details="Guided audio sets, synchronized transcripts, and question-type drills will launch in the Listening module stage."
    />
  );
}
