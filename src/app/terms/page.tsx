import type { Metadata } from 'next';
import { RoutePlaceholder } from '@/components/marketing';

export const metadata: Metadata = {
  title: 'Terms of Service',
  description: 'Terms governing independent use of the IELTS Path preparation platform.',
};

export default function TermsPage() {
  return (
    <RoutePlaceholder
      title="Terms of Service"
      statusLabel="Legal"
      description="IELTS Path provides independent study materials, simulated practice exercises, and upcoming AI-assisted feedback solely for educational exam preparation."
      details="Practice metrics and AI band estimates are advisory study indicators and do not constitute official IELTS examination results. IELTS is a registered trademark of University of Cambridge ESOL, the British Council, and IDP Education Australia."
      primaryHref="/"
      primaryLabel="Return Homepage"
    />
  );
}
