import type { Metadata } from 'next';
import { RoutePlaceholder } from '@/components/marketing';

export const metadata: Metadata = {
  title: 'IELTS Reading',
  description:
    'Practise True/False/Not Given, Matching Headings, and academic reading comprehension strategies.',
};

export default function ReadingPage() {
  return (
    <RoutePlaceholder
      title="IELTS Reading Practice"
      description="Master long-form Academic passages and everyday General Training texts across True/False/Not Given, Matching Headings, and Summary Completion."
      details="The interactive Reading workspace with split-pane passage highlighting and timed drills will arrive in an upcoming stage."
    />
  );
}
