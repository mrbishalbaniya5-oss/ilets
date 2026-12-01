'use client';

import * as React from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Clock,
  Lock,
  PlayCircle,
  Target,
} from 'lucide-react';
import { Button, Card, CardContent } from '@/components/ui';
import {
  formatDifficultyLabel,
  formatDuration,
  formatExamTypeLabel,
  formatSkillLabel,
  getCourseOrderedLessons,
  getCourseStatus,
  getModuleCompletionSummary,
  getResumeLessonId,
  isLessonUnlocked,
} from '@/features/lms/utils/lms-logic';
import type {
  Course,
  LearnerCourseProgress,
  Lesson,
  LmsLessonType,
  Module,
} from '@/features/lms/types/lms.types';
import { cn } from '@/lib/utils/cn';
import { CourseCover } from './course-cover';
import { CourseProgress } from './course-progress';

function formatLessonTypeLabel(lessonType: LmsLessonType): string {
  switch (lessonType) {
    case 'concept':
      return 'Concept';
    case 'strategy':
      return 'Strategy';
    case 'walkthrough':
      return 'Walkthrough';
    case 'practice':
      return 'Guided Exercise';
    case 'reference':
      return 'Reference Guide';
  }
}

export interface CourseHeaderProps {
  course: Course;
  progress?: LearnerCourseProgress;
}

export function CourseHeader({ course, progress }: CourseHeaderProps) {
  const status = getCourseStatus(progress);
  const resumeLessonId = getResumeLessonId(course, progress);
  const completedCount = progress?.completedLessonIds.length ?? 0;

  const ctaLabel =
    status === 'completed'
      ? 'Review First Lesson'
      : status === 'in_progress'
        ? 'Continue Course'
        : 'Start Course';

  return (
    <Card className="overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-12">
        <div className="p-6 sm:p-8 lg:col-span-7 flex flex-col justify-between gap-6">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-muted-foreground">
              <span className="font-semibold text-accent-muted-foreground">
                {formatSkillLabel(course.skill)}
              </span>
              <span aria-hidden="true">·</span>
              <span>{formatExamTypeLabel(course.examType)}</span>
              <span aria-hidden="true">·</span>
              <span>{formatDifficultyLabel(course.level)}</span>
              {course.contentType === 'demo' ? (
                <>
                  <span aria-hidden="true">·</span>
                  <span>Sample IELTS Path curriculum</span>
                </>
              ) : null}
            </div>

            <div className="space-y-2.5">
              <h1 className="type-page-title text-foreground">{course.title}</h1>
              <p className="type-body text-foreground-secondary leading-relaxed">
                {course.description}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-5 text-xs text-muted-foreground type-metric font-normal">
              <span className="inline-flex items-center gap-1.5">
                <BookOpen className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                {course.moduleCount} {course.moduleCount === 1 ? 'module' : 'modules'} ·{' '}
                {course.lessonCount} lessons
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                {formatDuration(course.durationMinutes)} estimated study
              </span>
            </div>
          </div>

          <div className="space-y-4">
            <CourseProgress
              completedCount={completedCount}
              totalCount={course.lessonCount}
              percentage={progress?.progressPercentage ?? 0}
              label={course.title}
            />

            <div className="flex flex-wrap items-center gap-3">
              {resumeLessonId ? (
                <Button asChild size="lg">
                  <Link href={`/lessons/${resumeLessonId}`}>
                    <PlayCircle className="h-4 w-4" aria-hidden="true" />
                    <span>{ctaLabel}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </Button>
              ) : null}
              <Button asChild variant="outline" size="lg">
                <Link href="/courses">All Courses</Link>
              </Button>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 border-t border-border lg:border-t-0 lg:border-l bg-secondary/20">
          <CourseCover
            coverKey={course.coverImage}
            skill={course.skill}
            title={course.title}
            priority
            className="h-full min-h-[220px]"
          />
        </div>
      </div>
    </Card>
  );
}

export interface LessonItemProps {
  lesson: Lesson;
  index: number;
  completed: boolean;
  unlocked: boolean;
  isResumeTarget?: boolean;
}

export function LessonItem({
  lesson,
  index,
  completed,
  unlocked,
  isResumeTarget = false,
}: LessonItemProps) {
  const statusIcon = completed ? (
    <CheckCircle2 className="h-4 w-4 text-success shrink-0" aria-hidden="true" />
  ) : unlocked ? (
    <PlayCircle className="h-4 w-4 text-primary shrink-0" aria-hidden="true" />
  ) : (
    <Lock className="h-4 w-4 text-muted-foreground shrink-0" aria-hidden="true" />
  );

  const rowBody = (
    <div
      className={cn(
        'flex items-start justify-between gap-4 rounded-lg border px-4 py-3.5 transition-colors',
        unlocked
          ? 'border-border bg-background hover:border-primary/40 hover:bg-secondary/40'
          : 'border-border/70 bg-secondary/25 opacity-80',
        isResumeTarget && unlocked && 'border-primary/50 bg-accent-subtle/40'
      )}
    >
      <div className="flex items-start gap-3 min-w-0">
        <span className="mt-0.5">{statusIcon}</span>
        <div className="min-w-0 space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-medium text-muted-foreground type-metric">
              Lesson {index + 1}
            </span>
            <span aria-hidden="true" className="text-xs text-muted-foreground">
              ·
            </span>
            <span className="text-xs font-medium text-accent-muted-foreground">
              {formatLessonTypeLabel(lesson.lessonType)}
            </span>
            {isResumeTarget && !completed && unlocked ? (
              <span className="text-xs font-semibold text-primary">· Resume here</span>
            ) : null}
          </div>
          <p className="text-sm font-semibold text-foreground">{lesson.title}</p>
          <p className="text-xs leading-relaxed text-foreground-secondary">
            {lesson.description}
          </p>
        </div>
      </div>

      <div className="flex shrink-0 flex-col items-end gap-1 text-right">
        <span className="text-xs text-muted-foreground type-metric font-normal">
          {lesson.estimatedMinutes} min
        </span>
        <span
          className={cn(
            'text-xs font-medium',
            completed
              ? 'text-success'
              : unlocked
                ? 'text-primary'
                : 'text-muted-foreground'
          )}
        >
          {completed ? 'Completed' : unlocked ? 'Open lesson' : 'Locked'}
        </span>
      </div>
    </div>
  );

  if (!unlocked) {
    return <div aria-disabled="true">{rowBody}</div>;
  }

  return (
    <Link
      href={`/lessons/${lesson.id}`}
      className="block rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      {rowBody}
    </Link>
  );
}

export interface ModuleAccordionProps {
  module: Module;
  moduleIndex: number;
  lessonStartIndex: number;
  completedLessonIds: readonly string[];
  resumeLessonId: string | null;
  defaultOpen?: boolean;
}

export function ModuleAccordion({
  module,
  moduleIndex,
  lessonStartIndex,
  completedLessonIds,
  resumeLessonId,
  defaultOpen = true,
}: ModuleAccordionProps) {
  const [isOpen, setIsOpen] = React.useState(defaultOpen);
  const completedSet = React.useMemo(
    () => new Set(completedLessonIds),
    [completedLessonIds]
  );
  const summary = getModuleCompletionSummary(module, completedLessonIds);
  const sortedLessons = React.useMemo(
    () => [...module.lessons].sort((a, b) => a.order - b.order),
    [module.lessons]
  );

  return (
    <Card className="overflow-hidden">
      <button
        type="button"
        aria-expanded={isOpen}
        aria-controls={`module-panel-${module.id}`}
        onClick={() => setIsOpen((prev) => !prev)}
        className="flex w-full items-start justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-secondary/35 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        <div className="flex items-start gap-3 min-w-0">
          <span className="mt-0.5 text-muted-foreground">
            {isOpen ? (
              <ChevronDown className="h-4 w-4" aria-hidden="true" />
            ) : (
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            )}
          </span>
          <div className="space-y-1 min-w-0">
            <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
              <span className="font-semibold text-accent-muted-foreground type-metric">
                Module {moduleIndex + 1}
              </span>
              <span aria-hidden="true">·</span>
              <span className="type-metric font-normal">
                {summary.completed}/{summary.total} lessons completed
              </span>
            </div>
            <h3 className="type-card-title text-foreground">{module.title}</h3>
            <p className="text-sm text-foreground-secondary">{module.description}</p>
          </div>
        </div>

        <span
          className={cn(
            'shrink-0 text-xs font-medium',
            summary.isCompleted ? 'text-success' : 'text-muted-foreground'
          )}
        >
          {summary.isCompleted ? 'Module complete' : `${sortedLessons.length} lessons`}
        </span>
      </button>

      {isOpen ? (
        <div
          id={`module-panel-${module.id}`}
          className="border-t border-border bg-secondary/15 px-5 py-4 space-y-2.5"
        >
          {sortedLessons.map((lesson, idx) => (
            <LessonItem
              key={lesson.id}
              lesson={lesson}
              index={lessonStartIndex + idx}
              completed={completedSet.has(lesson.id)}
              unlocked={isLessonUnlocked(lesson, completedLessonIds)}
              isResumeTarget={resumeLessonId === lesson.id}
            />
          ))}
        </div>
      ) : null}
    </Card>
  );
}

export interface CourseCurriculumProps {
  course: Course;
  progress?: LearnerCourseProgress;
}

export function CourseCurriculum({ course, progress }: CourseCurriculumProps) {
  const completedLessonIds = progress?.completedLessonIds ?? [];
  const resumeLessonId = getResumeLessonId(course, progress);
  const sortedModules = React.useMemo(
    () => [...course.modules].sort((a, b) => a.order - b.order),
    [course.modules]
  );

  const moduleOffsets = React.useMemo(() => {
    const offsets: number[] = [];
    let running = 0;
    for (const mod of sortedModules) {
      offsets.push(running);
      running += mod.lessons.length;
    }
    return offsets;
  }, [sortedModules]);

  const orderedLessons = getCourseOrderedLessons(course);

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
      <div className="space-y-4 lg:col-span-8">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="type-section-title text-foreground">Course Curriculum</h2>
          <span className="text-xs text-muted-foreground type-metric font-normal">
            {sortedModules.length} {sortedModules.length === 1 ? 'module' : 'modules'} ·{' '}
            {orderedLessons.length} lessons
          </span>
        </div>

        <div className="space-y-4">
          {sortedModules.map((mod, idx) => (
            <ModuleAccordion
              key={mod.id}
              module={mod}
              moduleIndex={idx}
              lessonStartIndex={moduleOffsets[idx] ?? 0}
              completedLessonIds={completedLessonIds}
              resumeLessonId={resumeLessonId}
              defaultOpen
            />
          ))}
        </div>
      </div>

      <aside className="space-y-5 lg:col-span-4">
        <Card>
          <CardContent className="space-y-3 p-5">
            <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
              <Target className="h-4 w-4 text-primary" aria-hidden="true" />
              <span>Learning Objectives</span>
            </div>
            <ul className="space-y-2 text-sm text-foreground-secondary">
              {course.learningObjectives.map((objective) => (
                <li key={objective} className="flex items-start gap-2">
                  <CheckCircle2
                    className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent-muted-foreground"
                    aria-hidden="true"
                  />
                  <span>{objective}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="space-y-3 p-5">
            <h3 className="text-sm font-semibold text-foreground">What You Will Learn</h3>
            <ul className="space-y-2 text-sm text-foreground-secondary">
              {course.whatStudentsWillLearn.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="space-y-3 p-5">
            <h3 className="text-sm font-semibold text-foreground">Prerequisites</h3>
            <ul className="space-y-2 text-sm text-foreground-secondary">
              {course.prerequisites.map((req) => (
                <li key={req} className="flex items-start gap-2">
                  <span
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-muted-foreground"
                    aria-hidden="true"
                  />
                  <span>{req}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </aside>
    </div>
  );
}
