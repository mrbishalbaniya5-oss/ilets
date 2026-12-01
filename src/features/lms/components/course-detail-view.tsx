'use client';

import * as React from 'react';
import Link from 'next/link';
import { ArrowLeft, BookOpen } from 'lucide-react';
import { SiteFooter } from '@/components/marketing/footer';
import { CourseCurriculum, CourseHeader, StudentHeader } from '@/components/lms';
import { Button, Card, CardContent, Skeleton } from '@/components/ui';
import { useLmsProgress } from '@/features/lms/hooks/use-lms-progress';

export interface CourseDetailViewProps {
  courseId: string;
}

export function CourseDetailView({ courseId }: CourseDetailViewProps) {
  const { courses, courseProgressById, loading } = useLmsProgress();

  const course = React.useMemo(
    () => courses.find((item) => item.id === courseId || item.slug === courseId) ?? null,
    [courses, courseId]
  );

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <StudentHeader />

      <main className="flex-1 py-8 sm:py-12">
        <div className="mx-auto max-w-6xl space-y-8 px-4 sm:px-6 lg:px-8">
          <div>
            <Button asChild variant="ghost" size="sm">
              <Link href="/courses">
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span>Back to Courses</span>
              </Link>
            </Button>
          </div>

          {loading && !course ? (
            <Card>
              <CardContent className="space-y-4 p-8">
                <Skeleton className="h-5 w-48" />
                <Skeleton className="h-8 w-2/3" />
                <Skeleton className="h-16 w-full" />
              </CardContent>
            </Card>
          ) : !course ? (
            <Card>
              <CardContent className="flex flex-col items-center justify-center gap-4 px-6 py-12 text-center">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-border bg-secondary text-primary">
                  <BookOpen className="h-5 w-5" aria-hidden="true" />
                </span>
                <div className="space-y-1.5 max-w-md">
                  <h1 className="type-section-title text-foreground">Course not found</h1>
                  <p className="text-sm text-foreground-secondary">
                    The requested course could not be found in the current IELTS Path catalog.
                  </p>
                </div>
                <Button asChild size="sm">
                  <Link href="/courses">Browse Course Catalog</Link>
                </Button>
              </CardContent>
            </Card>
          ) : (
            <>
              <CourseHeader course={course} progress={courseProgressById[course.id]} />
              <CourseCurriculum course={course} progress={courseProgressById[course.id]} />
            </>
          )}
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
