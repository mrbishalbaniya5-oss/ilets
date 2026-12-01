import type { Metadata } from 'next';
import { ProfileView } from '@/features/auth/components/profile-view';

export const metadata: Metadata = {
  title: 'Learner Profile · IELTS Path',
  description: 'Manage your IELTS Path account and study preferences.',
};

export default function ProfilePage() {
  return <ProfileView />;
}
