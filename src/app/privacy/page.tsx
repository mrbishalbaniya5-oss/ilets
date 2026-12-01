import type { Metadata } from 'next';
import { RoutePlaceholder } from '@/components/marketing';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'How IELTS Path handles account profiles, consent, and learner data.',
};

export default function PrivacyPage() {
  return (
    <RoutePlaceholder
      title="Privacy Policy"
      statusLabel="Legal"
      description="IELTS Path collects only the account and study preference information required to authenticate your session and store your chosen track and target band."
      details="Analytics measurement remains consent-gated, and private learner profiles in Firestore are restricted to the authenticated owner. Full legal policy documentation will be published prior to public production launch."
      primaryHref="/profile"
      primaryLabel="Manage Account Profile"
    />
  );
}
