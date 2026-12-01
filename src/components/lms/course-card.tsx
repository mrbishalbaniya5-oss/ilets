import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Button, Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui';
import {
  formatDifficultyLabel,
  formatDuration,
  formatExamTypeLabel,
  formatSkillLabel,
  getCourseStatus,
  getResumeLessonId,
} from '@/features/lms/utils/lms-logic';
import type { Course, LearnerCourseProgress } from '@/features/lms/types/lms.types';
import { CourseCover } from './course-cover';
import { CourseProgress } from './course-progress';

export interface CourseCardProps {
  course: Course;
  progress?: LearnerCourseProgress;
  priorityCover?: boolean;
}

export function CourseCard({
  course,
  progress,
  priorityCover = false,
}: CourseCardProps) {
  const status = getCourseStatus(progress);
  const resumeLessonId = getResumeLessonId(course, progress);
  const completedCount = progress?.completedLessonIds.length ?? 0;
  const pct = progress?.progressPercentage ?? 0;

  const ctaLabel =
    status === 'completed'
      ? 'Review Course'
      : status === 'in_progress'
        ? 'Continue Learning'
        : 'Start Course';

  const primaryHref =
    status === 'in_progress' && resumeLessonId
      ? `/lessons/${resumeLessonId}`
      : `/courses/${course.id}`;

  return (
    <Card className="flex h-full flex-col overflow-hidden transition-shadow hover:shadow-md">
      <Link href={`/courses/${course.id}`} className="block focus-visible:outline-none">
        <CourseCover
          coverKey={course.coverImage}
          skill={course.skill}
          title={course.title}
          priority={priorityCover}
        />
      </Link>

      <CardHeader className="flex-1 space-y-2.5 p-5">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-muted-foreground">
          <span className="font-semibold text-accent-muted-foreground">
            {formatSkillLabel(course.skill)}
          </span>
          <span aria-hidden="true">·</span>
          <span>{formatExamTypeLabel(course.examType)}</span>
          <span aria-hidden="true">·</span>
          <span>{formatDifficultyLabel(course.level)}</span>
        </div>

        <CardTitle className="type-card-title text-foreground leading-snug">
          <Link
            href={`/courses/${course.id}`}
            className="hover:text-primary transition-colors focus-visible:outline-none focus-visible:underline"
          >
            {course.title}
          </Link>
        </CardTitle>

        <p className="text-sm leading-relaxed text-foreground-secondary line-clamp-3">
          {course.description}
        </p>
      </CardHeader>

      <CardContent className="space-y-4 px-5 pb-4 pt-0">
        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-muted-foreground type-metric font-normal">
          <span>{course.lessonCount} lessons</span>
          <span aria-hidden="true">·</span>
          <span>{formatDuration(course.durationMinutes)}</span>
          {course.contentType === 'demo' ? (
            <>
              <span aria-hidden="true">·</span>
              <span>Sample module</span>
            </>
          ) : null}
        </div>

        {status !== 'not_started' ? (
          <CourseProgress
            completedCount={completedCount}
            totalCount={course.lessonCount}
            percentage={pct}
            label={course.title}
          />
        ) : null}
      </CardContent>

      <CardFooter className="border-t border-border bg-secondary/30 px-5 py-3.5 justify-between gap-3">
        <Button asChild size="sm" className="w-full justify-between">
          <Link href={primaryHref}>
            <span>{ctaLabel}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
