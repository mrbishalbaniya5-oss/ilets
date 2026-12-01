import { BookOpen } from 'lucide-react';
import { Button, Card, CardContent, Skeleton } from '@/components/ui';
import type { Course, LearnerCourseProgress } from '@/features/lms/types/lms.types';
import { CourseCard } from './course-card';

export interface CourseGridProps {
  courses: readonly Course[];
  progressByCourseId: Record<string, LearnerCourseProgress | undefined>;
  loading?: boolean;
  onResetFilters?: () => void;
  emptyTitle?: string;
  emptyDescription?: string;
}

export function CourseGrid({
  courses,
  progressByCourseId,
  loading = false,
  onResetFilters,
  emptyTitle = 'No matching courses found',
  emptyDescription = 'Try clearing active filters or broadening your search terms to view the full IELTS Path catalog.',
}: CourseGridProps) {
  if (loading) {
    return (
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {[1, 2, 3, 4, 5, 6].map((idx) => (
          <Card key={idx} className="overflow-hidden">
            <Skeleton className="aspect-video w-full rounded-none" />
            <CardContent className="space-y-3 p-5">
              <Skeleton className="h-3.5 w-2/3" />
              <Skeleton className="h-5 w-4/5" />
              <Skeleton className="h-12 w-full" />
              <Skeleton className="h-9 w-full" />
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  if (courses.length === 0) {
    return (
      <Card>
        <CardContent className="flex flex-col items-center justify-center gap-4 px-6 py-12 text-center">
          <span className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-border bg-secondary text-primary">
            <BookOpen className="h-5 w-5" aria-hidden="true" />
          </span>
          <div className="space-y-1.5 max-w-md">
            <h3 className="type-card-title text-foreground">{emptyTitle}</h3>
            <p className="text-sm text-foreground-secondary">{emptyDescription}</p>
          </div>
          {onResetFilters ? (
            <Button type="button" variant="outline" size="sm" onClick={onResetFilters}>
              Clear all filters
            </Button>
          ) : null}
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
      {courses.map((course, idx) => (
        <CourseCard
          key={course.id}
          course={course}
          progress={progressByCourseId[course.id]}
          priorityCover={idx < 3}
        />
      ))}
    </div>
  );
}
