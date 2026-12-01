'use client';

import * as React from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  Check,
  CheckCircle2,
  Clock,
  Info,
  Loader2,
  Lock,
  PanelLeftClose,
  PanelLeftOpen,
} from 'lucide-react';
import { Alert, AlertDescription, AlertTitle, Button, Card, CardContent } from '@/components/ui';
import {
  formatDifficultyLabel,
  formatExamTypeLabel,
  formatSkillLabel,
  getAdjacentLessons,
  isLessonUnlocked,
} from '@/features/lms/utils/lms-logic';
import type {
  Course,
  LearnerCourseProgress,
  Lesson,
  LessonProgress,
  ProgressPersistenceMode,
} from '@/features/lms/types/lms.types';
import { cn } from '@/lib/utils/cn';
import { CourseProgress } from './course-progress';
import { LessonContentRenderer } from './lesson-content-renderer';

export interface LessonNavigationProps {
  courseId: string;
  previousLesson: Lesson | null;
  nextLesson: Lesson | null;
  isNextUnlocked: boolean;
}

export function LessonNavigation({
  courseId,
  previousLesson,
  nextLesson,
  isNextUnlocked,
}: LessonNavigationProps) {
  return (
    <div className="grid grid-cols-1 gap-3 border-t border-border pt-6 sm:grid-cols-2">
      {previousLesson ? (
        <Button asChild variant="outline" className="h-auto justify-start py-3 px-4">
          <Link href={`/lessons/${previousLesson.id}`} className="flex items-center gap-3">
            <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span className="min-w-0 text-left">
              <span className="block text-[11px] font-normal text-muted-foreground">
                Previous Lesson
              </span>
              <span className="block truncate text-sm font-medium text-foreground">
                {previousLesson.title}
              </span>
            </span>
          </Link>
        </Button>
      ) : (
        <Button asChild variant="outline" className="h-auto justify-start py-3 px-4">
          <Link href={`/courses/${courseId}`} className="flex items-center gap-3">
            <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span className="min-w-0 text-left">
              <span className="block text-[11px] font-normal text-muted-foreground">
                Curriculum
              </span>
              <span className="block truncate text-sm font-medium text-foreground">
                Back to Course Overview
              </span>
            </span>
          </Link>
        </Button>
      )}

      {nextLesson ? (
        isNextUnlocked ? (
          <Button asChild className="h-auto justify-end py-3 px-4">
            <Link href={`/lessons/${nextLesson.id}`} className="flex items-center gap-3">
              <span className="min-w-0 text-right">
                <span className="block text-[11px] font-normal opacity-80">
                  Next Lesson
                </span>
                <span className="block truncate text-sm font-medium">
                  {nextLesson.title}
                </span>
              </span>
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </Link>
          </Button>
        ) : (
          <Button
            type="button"
            variant="outline"
            disabled
            className="h-auto justify-end py-3 px-4"
            title="Complete this lesson first to unlock the next lesson"
          >
            <span className="min-w-0 text-right">
              <span className="block text-[11px] font-normal text-muted-foreground">
                Complete current lesson to unlock
              </span>
              <span className="block truncate text-sm font-medium">
                {nextLesson.title}
              </span>
            </span>
            <Lock className="h-4 w-4 shrink-0" aria-hidden="true" />
          </Button>
        )
      ) : (
        <Button asChild className="h-auto justify-end py-3 px-4">
          <Link href={`/courses/${courseId}`} className="flex items-center gap-3">
            <span className="min-w-0 text-right">
              <span className="block text-[11px] font-normal opacity-80">
                Course Complete
              </span>
              <span className="block truncate text-sm font-medium">
                Return to Course Overview
              </span>
            </span>
            <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </Link>
        </Button>
      )}
    </div>
  );
}

export interface LessonReaderProps {
  course: Course;
  lesson: Lesson;
  courseProgress?: LearnerCourseProgress;
  lessonProgress?: LessonProgress;
  persistenceMode: ProgressPersistenceMode;
  saving: boolean;
  error: string | null;
  onToggleCompleted: (completed: boolean) => Promise<void>;
  onToggleBookmarked: (bookmarked: boolean) => Promise<void>;
  onRecordView: () => Promise<void>;
}

export function LessonReader({
  course,
  lesson,
  courseProgress,
  lessonProgress,
  persistenceMode,
  saving,
  error,
  onToggleCompleted,
  onToggleBookmarked,
  onRecordView,
}: LessonReaderProps) {
  const [sidebarOpen, setSidebarOpen] = React.useState(true);
  const [mobileCurriculumOpen, setMobileCurriculumOpen] = React.useState(false);
  const [readProgress, setReadProgress] = React.useState(0);
  const recordedRef = React.useRef<string | null>(null);

  const completedIds = React.useMemo(
    () => courseProgress?.completedLessonIds ?? [],
    [courseProgress?.completedLessonIds]
  );
  const completedSet = React.useMemo(() => new Set(completedIds), [completedIds]);
  const isCompleted = completedSet.has(lesson.id);
  const isBookmarked = lessonProgress?.bookmarked ?? false;
  const unlocked = isLessonUnlocked(lesson, completedIds);

  const { previous, next } = React.useMemo(
    () => getAdjacentLessons(course, lesson.id),
    [course, lesson.id]
  );

  const nextUnlocked = next
    ? isLessonUnlocked(next, isCompleted ? completedIds : [...completedIds])
    : false;

  React.useEffect(() => {
    if (!unlocked) return;
    if (recordedRef.current === lesson.id) return;
    recordedRef.current = lesson.id;
    void onRecordView();
  }, [lesson.id, unlocked, onRecordView]);

  React.useEffect(() => {
    const updateScrollProgress = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setReadProgress(100);
        return;
      }
      const pct = Math.max(0, Math.min(100, Math.round((scrollTop / docHeight) * 100)));
      setReadProgress(pct);
    };

    updateScrollProgress();
    window.addEventListener('scroll', updateScrollProgress, { passive: true });
    return () => window.removeEventListener('scroll', updateScrollProgress);
  }, [lesson.id]);

  const sortedModules = React.useMemo(
    () => [...course.modules].sort((a, b) => a.order - b.order),
    [course.modules]
  );

  const renderCurriculumTree = (onSelectLesson?: () => void) => (
    <div className="space-y-4">
      <div className="space-y-2 border-b border-border pb-4">
        <Link
          href={`/courses/${course.id}`}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-primary hover:underline underline-offset-4"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Back to course</span>
        </Link>
        <h2 className="text-sm font-semibold text-foreground leading-snug">
          {course.title}
        </h2>
        <CourseProgress
          completedCount={completedIds.length}
          totalCount={course.lessonCount}
          percentage={courseProgress?.progressPercentage ?? 0}
          label={course.title}
        />
      </div>

      <nav aria-label="Course lessons" className="space-y-4">
        {sortedModules.map((mod, modIdx) => {
          const lessons = [...mod.lessons].sort((a, b) => a.order - b.order);
          return (
            <div key={mod.id} className="space-y-1.5">
              <p className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
                Module {modIdx + 1}: {mod.title.replace(/^Module \d+:\s*/i, '')}
              </p>
              <ul className="space-y-1">
                {lessons.map((item) => {
                  const active = item.id === lesson.id;
                  const itemCompleted = completedSet.has(item.id);
                  const itemUnlocked = isLessonUnlocked(item, completedIds);

                  if (!itemUnlocked) {
                    return (
                      <li
                        key={item.id}
                        className="flex items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-xs text-muted-foreground opacity-75"
                      >
                        <span className="flex items-center gap-2 min-w-0">
                          <Lock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span className="truncate">{item.title}</span>
                        </span>
                      </li>
                    );
                  }

                  return (
                    <li key={item.id}>
                      <Link
                        href={`/lessons/${item.id}`}
                        onClick={onSelectLesson}
                        aria-current={active ? 'page' : undefined}
                        className={cn(
                          'flex items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-xs transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                          active
                            ? 'bg-accent-subtle font-semibold text-foreground'
                            : 'text-foreground-secondary hover:bg-secondary hover:text-foreground'
                        )}
                      >
                        <span className="flex items-center gap-2 min-w-0">
                          {itemCompleted ? (
                            <CheckCircle2
                              className="h-3.5 w-3.5 shrink-0 text-success"
                              aria-hidden="true"
                            />
                          ) : (
                            <span
                              className={cn(
                                'h-2 w-2 shrink-0 rounded-full',
                                active ? 'bg-primary' : 'bg-border'
                              )}
                              aria-hidden="true"
                            />
                          )}
                          <span className="truncate">{item.title}</span>
                        </span>
                        <span className="shrink-0 text-[11px] text-muted-foreground type-metric font-normal">
                          {item.estimatedMinutes}m
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          );
        })}
      </nav>
    </div>
  );

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      {/* Reading progress bar */}
      <div className="sticky top-16 z-30 h-1 w-full bg-secondary">
        <div
          className="h-full bg-accent transition-[width] duration-150"
          style={{ width: `${readProgress}%` }}
          role="progressbar"
          aria-label="Lesson reading progress"
          aria-valuenow={readProgress}
          aria-valuemin={0}
          aria-valuemax={100}
        />
      </div>

      <div className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 sm:px-6 lg:px-8">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setSidebarOpen((prev) => !prev)}
              className="hidden lg:inline-flex"
            >
              {sidebarOpen ? (
                <PanelLeftClose className="h-4 w-4" aria-hidden="true" />
              ) : (
                <PanelLeftOpen className="h-4 w-4" aria-hidden="true" />
              )}
              <span>{sidebarOpen ? 'Hide Curriculum' : 'Show Curriculum'}</span>
            </Button>

            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setMobileCurriculumOpen((prev) => !prev)}
              className="lg:hidden"
            >
              <PanelLeftOpen className="h-4 w-4" aria-hidden="true" />
              <span>{mobileCurriculumOpen ? 'Hide Lessons' : 'Course Lessons'}</span>
            </Button>

            <Button asChild variant="ghost" size="sm">
              <Link href={`/courses/${course.id}`}>
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span>Back to course</span>
              </Link>
            </Button>
          </div>

          <div className="flex items-center gap-2">
            <Button
              type="button"
              variant={isBookmarked ? 'secondary' : 'outline'}
              size="sm"
              disabled={saving}
              aria-pressed={isBookmarked}
              onClick={() => void onToggleBookmarked(!isBookmarked)}
            >
              <Bookmark
                className={cn('h-4 w-4', isBookmarked && 'fill-current text-primary')}
                aria-hidden="true"
              />
              <span>{isBookmarked ? 'Bookmarked' : 'Bookmark'}</span>
            </Button>

            <Button
              type="button"
              variant={isCompleted ? 'secondary' : 'default'}
              size="sm"
              disabled={saving || !unlocked}
              aria-pressed={isCompleted}
              onClick={() => void onToggleCompleted(!isCompleted)}
            >
              {saving ? (
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              ) : isCompleted ? (
                <Check className="h-4 w-4 text-success" aria-hidden="true" />
              ) : (
                <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              )}
              <span>{isCompleted ? 'Completed' : 'Mark as Completed'}</span>
            </Button>
          </div>
        </div>

        {mobileCurriculumOpen ? (
          <Card className="mb-6 lg:hidden">
            <CardContent className="p-4">
              {renderCurriculumTree(() => setMobileCurriculumOpen(false))}
            </CardContent>
          </Card>
        ) : null}

        <div
          className={cn(
            'grid grid-cols-1 gap-8 items-start',
            sidebarOpen ? 'lg:grid-cols-12' : 'lg:grid-cols-1'
          )}
        >
          {sidebarOpen ? (
            <aside className="hidden lg:block lg:col-span-4 lg:sticky lg:top-24">
              <Card>
                <CardContent className="p-5 max-h-[calc(100vh-8rem)] overflow-y-auto">
                  {renderCurriculumTree()}
                </CardContent>
              </Card>
            </aside>
          ) : null}

          <article
            className={cn(
              'min-w-0 space-y-6',
              sidebarOpen ? 'lg:col-span-8' : 'mx-auto w-full max-w-[780px]'
            )}
          >
            {persistenceMode === 'local-preview' ? (
              <Alert variant="info">
                <Info className="h-4 w-4" aria-hidden="true" />
                <AlertTitle>Preview progress mode</AlertTitle>
                <AlertDescription>
                  Lesson completions and bookmarks are saved locally in this browser.{' '}
                  <Link href="/login" className="font-semibold underline underline-offset-4">
                    Sign in with a verified account
                  </Link>{' '}
                  to sync progress to your cloud learner profile.
                </AlertDescription>
              </Alert>
            ) : null}

            {error ? (
              <Alert variant="warning">
                <Info className="h-4 w-4" aria-hidden="true" />
                <AlertTitle>Sync notice</AlertTitle>
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            ) : null}

            {!unlocked ? (
              <Card>
                <CardContent className="space-y-4 p-6 sm:p-8 text-center">
                  <span className="mx-auto inline-flex h-11 w-11 items-center justify-center rounded-lg border border-border bg-secondary text-muted-foreground">
                    <Lock className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="space-y-1.5 max-w-md mx-auto">
                    <h1 className="type-section-title text-foreground">
                      Complete Prerequisite Lesson First
                    </h1>
                    <p className="text-sm leading-relaxed text-foreground-secondary">
                      This lesson builds directly on the previous step in{' '}
                      <span className="font-semibold text-foreground">{course.title}</span>.
                      Complete the earlier lesson to unlock this section cleanly.
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center justify-center gap-3">
                    {previous ? (
                      <Button asChild size="sm">
                        <Link href={`/lessons/${previous.id}`}>
                          Go to Previous Lesson
                        </Link>
                      </Button>
                    ) : null}
                    <Button asChild variant="outline" size="sm">
                      <Link href={`/courses/${course.id}`}>Return to Course Overview</Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ) : (
              <>
                <header className="space-y-3 border-b border-border pb-6">
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-muted-foreground">
                    <span className="font-semibold text-accent-muted-foreground">
                      {formatSkillLabel(course.skill)}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{formatExamTypeLabel(course.examType)}</span>
                    <span aria-hidden="true">·</span>
                    <span>{formatDifficultyLabel(course.level)}</span>
                    <span aria-hidden="true">·</span>
                    <span className="inline-flex items-center gap-1 type-metric font-normal">
                      <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                      {lesson.estimatedMinutes} min read
                    </span>
                  </div>

                  <h1 className="type-page-title text-foreground">{lesson.title}</h1>
                  <p className="type-body text-foreground-secondary leading-relaxed">
                    {lesson.description}
                  </p>
                </header>

                <LessonContentRenderer blocks={lesson.contentBlocks} />

                <div className="rounded-xl border border-border bg-secondary/25 p-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="space-y-1">
                    <p className="text-sm font-semibold text-foreground">
                      {isCompleted ? 'Lesson marked as completed' : 'Finished reading this lesson?'}
                    </p>
                    <p className="text-xs text-foreground-secondary">
                      {isCompleted
                        ? 'Your course progress has been updated and the next lesson is ready.'
                        : 'Mark this lesson complete to update your course progress and unlock what follows.'}
                    </p>
                  </div>
                  <Button
                    type="button"
                    variant={isCompleted ? 'secondary' : 'default'}
                    disabled={saving}
                    onClick={() => void onToggleCompleted(!isCompleted)}
                  >
                    {saving ? (
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    ) : isCompleted ? (
                      <Check className="h-4 w-4 text-success" aria-hidden="true" />
                    ) : (
                      <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                    )}
                    <span>{isCompleted ? 'Completed' : 'Mark as Completed'}</span>
                  </Button>
                </div>

                <LessonNavigation
                  courseId={course.id}
                  previousLesson={previous}
                  nextLesson={next}
                  isNextUnlocked={nextUnlocked}
                />
              </>
            )}
          </article>
        </div>
      </div>
    </div>
  );
}
