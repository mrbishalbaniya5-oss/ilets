import Link from 'next/link';
import {
  ArrowRight,
  BookOpen,
  BookText,
  GraduationCap,
  Headphones,
  MessageSquare,
  PenTool,
  Sparkles,
} from 'lucide-react';
import { Button, Card, CardContent, CardHeader, CardTitle } from '@/components/ui';
import {
  formatDifficultyLabel,
  formatDuration,
  formatExamTypeLabel,
  formatSkillLabel,
} from '@/features/lms/utils/lms-logic';
import type {
  Course,
  LearnerCourseProgress,
  LmsSkill,
} from '@/features/lms/types/lms.types';
import { CourseCover } from './course-cover';
import { CourseProgress } from './course-progress';

export interface ContinueLearningCardProps {
  course: Course;
  progress: LearnerCourseProgress;
  resumeLessonId: string;
}

export function ContinueLearningCard({
  course,
  progress,
  resumeLessonId,
}: ContinueLearningCardProps) {
  const resumeLesson = course.modules
    .flatMap((mod) => mod.lessons)
    .find((lesson) => lesson.id === resumeLessonId);

  return (
    <Card className="overflow-hidden border-border">
      <div className="grid grid-cols-1 md:grid-cols-12">
        <div className="md:col-span-5 lg:col-span-4">
          <CourseCover
            coverKey={course.coverImage}
            skill={course.skill}
            title={course.title}
            priority
            className="h-full min-h-[180px]"
          />
        </div>
        <div className="flex flex-col justify-between gap-5 p-5 sm:p-6 md:col-span-7 lg:col-span-8">
          <div className="space-y-2.5">
            <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
              <span className="font-semibold text-accent-muted-foreground">
                Continue Learning
              </span>
              <span aria-hidden="true">·</span>
              <span>{formatSkillLabel(course.skill)}</span>
              <span aria-hidden="true">·</span>
              <span>{formatExamTypeLabel(course.examType)}</span>
            </div>

            <h2 className="type-card-title text-foreground">{course.title}</h2>

            {resumeLesson ? (
              <p className="text-sm text-foreground-secondary">
                Next up:{' '}
                <span className="font-medium text-foreground">{resumeLesson.title}</span>{' '}
                <span className="text-muted-foreground type-metric font-normal">
                  ({resumeLesson.estimatedMinutes} min)
                </span>
              </p>
            ) : (
              <p className="text-sm text-foreground-secondary">{course.description}</p>
            )}
          </div>

          <div className="space-y-4">
            <CourseProgress
              completedCount={progress.completedLessonIds.length}
              totalCount={course.lessonCount}
              percentage={progress.progressPercentage}
              label={course.title}
            />

            <div className="flex flex-wrap items-center gap-3">
              <Button asChild size="sm">
                <Link href={`/lessons/${resumeLessonId}`}>
                  <span>Resume Lesson</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="sm">
                <Link href={`/courses/${course.id}`}>Course Overview</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
}

export interface LearningPathCardProps {
  title: string;
  subtitle: string;
  description: string;
  courseCount: number;
  totalMinutes: number;
  href: string;
  ctaLabel?: string;
}

export function LearningPathCard({
  title,
  subtitle,
  description,
  courseCount,
  totalMinutes,
  href,
  ctaLabel = 'Explore pathway',
}: LearningPathCardProps) {
  return (
    <Card className="flex h-full flex-col justify-between transition-shadow hover:shadow-md">
      <CardHeader className="space-y-2 p-5">
        <div className="flex items-center justify-between gap-3">
          <span className="text-xs font-semibold text-accent-muted-foreground">
            {subtitle}
          </span>
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-secondary text-primary">
            <GraduationCap className="h-4 w-4" aria-hidden="true" />
          </span>
        </div>
        <CardTitle className="type-card-title text-foreground">{title}</CardTitle>
        <p className="text-sm leading-relaxed text-foreground-secondary">{description}</p>
      </CardHeader>
      <CardContent className="flex items-center justify-between gap-3 border-t border-border bg-secondary/25 px-5 py-3.5">
        <span className="text-xs text-muted-foreground type-metric font-normal">
          {courseCount} {courseCount === 1 ? 'course' : 'courses'} ·{' '}
          {formatDuration(totalMinutes)}
        </span>
        <Link
          href={href}
          className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline underline-offset-4"
        >
          <span>{ctaLabel}</span>
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </CardContent>
    </Card>
  );
}

const SKILL_ICON_MAP: Record<LmsSkill, typeof BookOpen> = {
  reading: BookOpen,
  listening: Headphones,
  writing: PenTool,
  speaking: MessageSquare,
  grammar: BookText,
  vocabulary: Sparkles,
};

export interface SkillCategoryCardProps {
  skill: LmsSkill;
  title: string;
  description: string;
  courseCount: number;
  recommendedLevel?: Course['level'];
  href: string;
}

export function SkillCategoryCard({
  skill,
  title,
  description,
  courseCount,
  recommendedLevel,
  href,
}: SkillCategoryCardProps) {
  const Icon = SKILL_ICON_MAP[skill];

  return (
    <Link
      href={href}
      className="group block h-full rounded-xl border border-border bg-card p-5 transition-all hover:border-primary/40 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      <div className="flex h-full flex-col justify-between gap-4">
        <div className="space-y-3">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-secondary text-primary">
              <Icon className="h-4 w-4" aria-hidden="true" />
            </span>
            <span className="text-xs text-muted-foreground type-metric font-normal">
              {courseCount} {courseCount === 1 ? 'course' : 'courses'}
            </span>
          </div>
          <div className="space-y-1">
            <h3 className="type-card-title text-foreground group-hover:text-primary transition-colors">
              {title}
            </h3>
            <p className="text-sm leading-relaxed text-foreground-secondary">
              {description}
            </p>
          </div>
        </div>

        <div className="flex items-center justify-between text-xs">
          <span className="text-muted-foreground">
            {recommendedLevel ? `Starts at ${formatDifficultyLabel(recommendedLevel)}` : 'Structured lessons'}
          </span>
          <span className="inline-flex items-center gap-1 font-semibold text-primary">
            Browse
            <ArrowRight
              className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </span>
        </div>
      </div>
    </Link>
  );
}
