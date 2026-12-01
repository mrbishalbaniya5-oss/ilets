import type { Metadata } from 'next';
import { RoutePlaceholder } from '@/components/marketing';

export const metadata: Metadata = {
  title: 'Vocabulary Builder',
  description:
    'Topic-based IELTS vocabulary, academic collocations, and register practice.',
};

export default function VocabularyPage() {
  return (
    <RoutePlaceholder
      title="Vocabulary Resources"
      description="Build high-value academic collocations, topic lexis, and formal/informal register control across core IELTS themes."
      details="Topic decks, spaced review cards, and contextual usage drills will launch in the resources stage."
    />
  );
}
