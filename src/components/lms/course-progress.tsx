import { Progress } from '@/components/ui/progress';
import { cn } from '@/lib/utils/cn';

export interface CourseProgressProps {
  completedCount: number;
  totalCount: number;
  percentage: number;
  label?: string;
  className?: string;
}

export function CourseProgress({
  completedCount,
  totalCount,
  percentage,
  label = 'Course progress',
  className,
}: CourseProgressProps) {
  const safePercent = Math.max(0, Math.min(100, Math.round(percentage)));

  return (
    <div className={cn('space-y-1.5', className)}>
      <div className="flex items-center justify-between gap-2 text-xs">
        <span className="inline-flex items-baseline gap-1 text-muted-foreground">
          <span className="type-metric text-foreground">
            {completedCount}/{totalCount}
          </span>
          <span>lessons</span>
        </span>
        <span className="type-metric font-medium text-accent-muted-foreground">
          {safePercent}%
        </span>
      </div>
      <Progress
        value={safePercent}
        tone={safePercent >= 100 ? 'success' : 'accent'}
        aria-label={`${label}: ${safePercent}% (${completedCount} of ${totalCount} lessons)`}
      />
    </div>
  );
}
