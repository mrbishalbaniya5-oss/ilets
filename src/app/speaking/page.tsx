import type { Metadata } from 'next';
import { RoutePlaceholder } from '@/components/marketing';

export const metadata: Metadata = {
  title: 'IELTS Speaking',
  description:
    'Practise IELTS Speaking Parts 1, 2, and 3 with structured prompt banks and timing cues.',
};

export default function SpeakingPage() {
  return (
    <RoutePlaceholder
      title="IELTS Speaking Practice"
      description="Prepare for Parts 1, 2, and 3 with structured interview questions, cue cards, and natural follow-up prompts."
      details="Interactive Speaking prompt rehearsal, cue-card timers, and AI-assisted fluency feedback will be released in the Speaking stage."
    />
  );
}
