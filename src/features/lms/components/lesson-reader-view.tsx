'use client';

import * as React from 'react';
import Link from 'next/link';
import { BookOpen } from 'lucide-react';
import { LessonReader, StudentHeader } from '@/components/lms';
import { Button, Card, CardContent, Skeleton } from '@/components/ui';
import { useLmsProgress } from '@/features/lms/hooks/use-lms-progress';
import type { Course, Lesson } from '@/features/lms/types/lms.types';

export interface LessonReaderViewProps {
  lessonId: string;
}

function findLessonAndCourse(
  courses: readonly Course[],
  lessonId: string
): { course: Course; lesson: Lesson } | null {
  for (const course of courses) {
    for (const mod of course.modules) {
      const lesson = mod.lessons.find((item) => item.id === lessonId);
      if (lesson) {
        return { course, lesson };
      }
    }
  }
  return null;
}

export function LessonReaderView({ lessonId }: LessonReaderViewProps) {
  const {
    courses,
    courseProgressById,
    lessonProgressById,
    persistenceMode,
    loading,
    savingLessonId,
    error,
    setLessonCompleted,
    setLessonBookmarked,
    recordLessonView,
  } = useLmsProgress();

  const match = React.useMemo(
    () => findLessonAndCourse(courses, lessonId),
    [courses, lessonId]
  );

  const handleToggleCompleted = React.useCallback(
    async (completed: boolean) => {
      if (!match) return;
      await setLessonCompleted(match.course, match.lesson.id, completed);
    },
    [match, setLessonCompleted]
  );

  const handleToggleBookmarked = React.useCallback(
    async (bookmarked: boolean) => {
      if (!match) return;
      await setLessonBookmarked(match.course, match.lesson.id, bookmarked);
    },
    [match, setLessonBookmarked]
  );

  const handleRecordView = React.useCallback(async () => {
    if (!match) return;
    await recordLessonView(match.course, match.lesson.id);
  }, [match, recordLessonView]);

  const isUnlockedDuringLoad = match
    ? match.lesson.prerequisiteLessonIds.every((id) =>
        (courseProgressById[match.course.id]?.completedLessonIds ?? []).includes(id)
      )
    : false;

  if (loading && (!match || !isUnlockedDuringLoad)) {
    return (
      <div className="min-h-screen flex flex-col bg-background text-foreground">
        <StudentHeader />
        <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-10 sm:px-6">
          <Card>
            <CardContent className="space-y-4 p-8">
              <Skeleton className="h-4 w-36" />
              <Skeleton className="h-8 w-3/4" />
              <Skeleton className="h-48 w-full" />
            </CardContent>
          </Card>
        </main>
      </div>
    );
  }

  if (!match) {
    return (
      <div className="min-h-screen flex flex-col bg-background text-foreground">
        <StudentHeader />
        <main className="mx-auto w-full max-w-2xl flex-1 px-4 py-14 sm:px-6">
          <Card>
            <CardContent className="flex flex-col items-center justify-center gap-4 px-6 py-12 text-center">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-border bg-secondary text-primary">
                <BookOpen className="h-5 w-5" aria-hidden="true" />
              </span>
              <div className="space-y-1.5">
                <h1 className="type-section-title text-foreground">Lesson not found</h1>
                <p className="text-sm text-foreground-secondary">
                  This lesson ID does not match an active module in the IELTS Path catalog.
                </p>
              </div>
              <Button asChild size="sm">
                <Link href="/courses">Browse Courses</Link>
              </Button>
            </CardContent>
          </Card>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <StudentHeader />
      <LessonReader
        course={match.course}
        lesson={match.lesson}
        courseProgress={courseProgressById[match.course.id]}
        lessonProgress={lessonProgressById[match.lesson.id]}
        persistenceMode={persistenceMode}
        saving={savingLessonId === match.lesson.id}
        error={error}
        onToggleCompleted={handleToggleCompleted}
        onToggleBookmarked={handleToggleBookmarked}
        onRecordView={handleRecordView}
      />
    </div>
  );
}
