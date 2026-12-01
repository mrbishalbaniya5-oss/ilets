import type { Metadata } from 'next';
import { RoutePlaceholder } from '@/components/marketing';

export const metadata: Metadata = {
  title: 'About IELTS Path',
  description:
    'Learn about IELTS Path, an independent IELTS Academic and General Training preparation platform.',
};

export default function AboutPage() {
  return (
    <RoutePlaceholder
      title="About IELTS Path"
      statusLabel="Independent Platform"
      description="IELTS Path is an independent online preparation platform focused on clear structure, calm computer-based practice, and accessible study guidance for IELTS Academic and General Training learners."
      details="IELTS Path is not affiliated with, endorsed by, or connected to Cambridge University Press & Assessment, the British Council, or IDP Education."
      primaryHref="/"
      primaryLabel="Explore Homepage"
    />
  );
}
