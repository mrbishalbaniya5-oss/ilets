import type { Metadata } from 'next';
import { DashboardOverviewView } from '@/features/lms/components';

export const metadata: Metadata = {
  title: 'Student Dashboard',
  description:
    'Your authenticated IELTS Path learner workspace with real course progress and quick resume actions.',
};

export default function DashboardPage() {
  return <DashboardOverviewView />;
}
