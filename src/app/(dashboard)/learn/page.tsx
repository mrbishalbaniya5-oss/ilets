import type { Metadata } from 'next';
import { LearnHubView } from '@/features/lms/components';

export const metadata: Metadata = {
  title: 'Learning Hub',
  description:
    'Your personalized IELTS Academic and General Training learning hub with structured pathways and progress tracking.',
};

export default function LearnPage() {
  return <LearnHubView />;
}
