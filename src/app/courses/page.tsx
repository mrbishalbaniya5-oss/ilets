import * as React from 'react';
import type { Metadata } from 'next';
import { Loader2 } from 'lucide-react';
import { CoursesCatalogView } from '@/features/lms/components';

export const metadata: Metadata = {
  title: 'Courses',
  description:
    'Browse structured IELTS Academic and General Training courses across Reading, Listening, Writing, Speaking, Grammar, and Vocabulary.',
};

export default function CoursesPage() {
  return (
    <React.Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-background text-foreground">
          <Loader2 className="h-6 w-6 animate-spin text-primary" aria-hidden="true" />
        </div>
      }
    >
      <CoursesCatalogView />
    </React.Suspense>
  );
}
