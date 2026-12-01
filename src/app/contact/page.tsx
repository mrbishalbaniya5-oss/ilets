import type { Metadata } from 'next';
import { RoutePlaceholder } from '@/components/marketing';

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Contact and learner support information for IELTS Path.',
};

export default function ContactPage() {
  return (
    <RoutePlaceholder
      title="Contact & Support"
      statusLabel="Information"
      description="Have a question about your learner profile, study tracks, or upcoming IELTS Path modules?"
      details="Dedicated support channels and in-app feedback forms will be enabled alongside the student dashboard release. For immediate account details, manage your profile once signed in."
      primaryHref="/login"
      primaryLabel="Sign In to Account"
    />
  );
}
