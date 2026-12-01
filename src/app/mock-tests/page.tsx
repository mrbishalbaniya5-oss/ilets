import type { Metadata } from 'next';
import { RoutePlaceholder } from '@/components/marketing';

export const metadata: Metadata = {
  title: 'Computer-Based Mock Tests',
  description:
    'Independent timed IELTS practice simulations with question navigation strips and review flagging.',
};

export default function MockTestsPage() {
  return (
    <RoutePlaceholder
      title="Computer-Based Mock Tests"
      description="Timed IELTS Academic and General Training simulations built around numbered question palettes, review flagging, and section pacing."
      details="The full computer-based mock exam engine will launch in a dedicated stage. An interactive preview of the question interface is available on the homepage."
      primaryHref="/#mock-tests"
      primaryLabel="View Mock UI Preview"
    />
  );
}
