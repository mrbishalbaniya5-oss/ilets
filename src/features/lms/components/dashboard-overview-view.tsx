'use client';

import * as React from 'react';
import Link from 'next/link';
import { ArrowRight, BookOpen, CheckCircle2, Compass, Layers, User } from 'lucide-react';
import { SiteFooter } from '@/components/marketing/footer';
import { ContinueLearningCard, CourseGrid, StudentHeader } from '@/components/lms';
import { Button, Card, CardContent, CardHeader, CardTitle } from '@/components/ui';
import { useAuth } from '@/features/auth/hooks/use-auth';
import { useLmsProgress } from '@/features/lms/hooks/use-lms-progress';
import {
  getCourseStatus,
  getRecentlyAccessedCourses,
  resolveContinueLearningCourse,
} from '@/features/lms/utils/lms-logic';

export function DashboardOverviewView() {
  const { userProfile, currentUser } = useAuth();
  const { courses, courseProgressById, loading } = useLmsProgress();

  const displayName =
    userProfile?.displayName || currentUser?.displayName || 'IELTS Learner';

  const continueLearning = React.useMemo(
    () => resolveContinueLearningCourse(courses, courseProgressById),
    [courses, courseProgressById]
  );

  const recentCourses = React.useMemo(
    () => getRecentlyAccessedCourses(courses, courseProgressById, 3),
    [courses, courseProgressById]
  );

  const entries = Object.values(courseProgressById).filter(
    (entry): entry is NonNullable<typeof entry> => Boolean(entry)
  );
  const startedCount = entries.filter(
    (entry) => getCourseStatus(entry) !== 'not_started'
  ).length;
  const completedCoursesCount = entries.filter(
    (entry) => getCourseStatus(entry) === 'completed'
  ).length;
  const completedLessonsCount = entries.reduce(
    (sum, entry) => sum + entry.completedLessonIds.length,
    0
  );

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <StudentHeader />

      <main className="flex-1 py-8 sm:py-12">
        <div className="mx-auto max-w-6xl space-y-8 px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="space-y-1.5">
              <p className="text-xs font-semibold uppercase tracking-wide text-accent-muted-foreground">
                Student Dashboard
              </p>
              <h1 className="type-page-title text-foreground">
                Welcome, {displayName}
              </h1>
              <p className="type-body text-foreground-secondary">
                Track your active IELTS lessons, pick up where you left off, and review your
                study preferences.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <Button asChild>
                <Link href="/learn">
                  <Compass className="h-4 w-4" aria-hidden="true" />
                  <span>Open Learning Hub</span>
                </Link>
              </Button>
              <Button asChild variant="outline">
                <Link href="/profile">
                  <User className="h-4 w-4" aria-hidden="true" />
                  <span>Profile</span>
                </Link>
              </Button>
            </div>
          </div>

          <section className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <Card>
              <CardContent className="flex items-center justify-between gap-4 p-5">
                <div className="space-y-1">
                  <p className="text-xs font-medium text-muted-foreground">
                    Courses In Progress / Started
                  </p>
                  <p className="type-section-title text-foreground type-metric">
                    {startedCount}
                  </p>
                </div>
                <BookOpen className="h-5 w-5 text-primary" aria-hidden="true" />
              </CardContent>
            </Card>

            <Card>
              <CardContent className="flex items-center justify-between gap-4 p-5">
                <div className="space-y-1">
                  <p className="text-xs font-medium text-muted-foreground">Lessons Completed</p>
                  <p className="type-section-title text-foreground type-metric">
                    {completedLessonsCount}
                  </p>
                </div>
                <Layers className="h-5 w-5 text-accent-muted-foreground" aria-hidden="true" />
              </CardContent>
            </Card>

            <Card>
              <CardContent className="flex items-center justify-between gap-4 p-5">
                <div className="space-y-1">
                  <p className="text-xs font-medium text-muted-foreground">
                    Courses Completed
                  </p>
                  <p className="type-section-title text-foreground type-metric">
                    {completedCoursesCount}
                  </p>
                </div>
                <CheckCircle2 className="h-5 w-5 text-success" aria-hidden="true" />
              </CardContent>
            </Card>
          </section>

          {continueLearning ? (
            <section className="space-y-3">
              <h2 className="type-section-title text-foreground">Resume Studying</h2>
              <ContinueLearningCard
                course={continueLearning.course}
                progress={continueLearning.progress}
                resumeLessonId={continueLearning.resumeLessonId}
              />
            </section>
          ) : (
            <Card>
              <CardHeader className="space-y-1.5">
                <CardTitle className="type-card-title">Ready to begin your IELTS study path</CardTitle>
                <p className="text-sm text-foreground-secondary">
                  You have not started a course yet. Explore the Learning Hub or Course Catalogue
                  to open your first lesson.
                </p>
              </CardHeader>
              <CardContent className="flex flex-wrap items-center gap-3">
                <Button asChild size="sm">
                  <Link href="/learn">
                    <span>Explore Learning Hub</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </Button>
                <Button asChild variant="outline" size="sm">
                  <Link href="/courses">Browse Courses</Link>
                </Button>
              </CardContent>
            </Card>
          )}

          {recentCourses.length > 0 ? (
            <section className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="type-section-title text-foreground">Recent Courses</h2>
                <Link
                  href="/courses"
                  className="text-xs font-semibold text-primary hover:underline underline-offset-4"
                >
                  View catalog
                </Link>
              </div>
              <CourseGrid
                courses={recentCourses.map((item) => item.course)}
                progressByCourseId={courseProgressById}
                loading={loading}
              />
            </section>
          ) : null}
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
