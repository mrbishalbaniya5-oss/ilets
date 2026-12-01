import { ArrowRight, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import {
  CompletionIndicator,
  DifficultyLabel,
  SkillBadge,
  type CompletionStatus,
  type DifficultyTier,
} from './skill-indicators';
import type { IeltsSkill } from '@/types/ielts';

export interface CourseCardProps {
  title: string;
  description: string;
  skill: IeltsSkill;
  difficulty: DifficultyTier;
  lessonCount: number;
  estimatedHours: number;
  progressPercent: number;
}

export function CourseCard({
  title,
  description,
  skill,
  difficulty,
  lessonCount,
  estimatedHours,
  progressPercent,
}: CourseCardProps) {
  return (
    <Card className="flex flex-col justify-between">
      <CardHeader className="space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <SkillBadge skill={skill} />
          <DifficultyLabel level={difficulty} showBand={false} />
        </div>
        <CardTitle className="type-card-title">{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <span className="type-metric font-normal">{lessonCount} lessons</span>
          <span aria-hidden="true">·</span>
          <span className="type-metric font-normal">{estimatedHours} hrs</span>
          <span aria-hidden="true">·</span>
          <span className="type-metric text-foreground">{progressPercent}% complete</span>
        </div>
        <Progress value={progressPercent} tone="accent" aria-label={`${title} progress`} />
      </CardContent>
    </Card>
  );
}

export interface LessonCardProps {
  lessonNumber: number;
  title: string;
  summary: string;
  durationMinutes: number;
  status: CompletionStatus;
  onSelect?: () => void;
}

export function LessonCard({
  lessonNumber,
  title,
  summary,
  durationMinutes,
  status,
  onSelect,
}: LessonCardProps) {
  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between gap-3">
          <span className="text-xs font-medium text-muted-foreground">
            Lesson <span className="type-metric">{String(lessonNumber).padStart(2, '0')}</span>
          </span>
          <CompletionIndicator status={status} />
        </div>
        <CardTitle className="type-card-title pt-1">{title}</CardTitle>
        <CardDescription>{summary}</CardDescription>
      </CardHeader>
      <CardFooter className="justify-between border-t border-border pt-3">
        <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
          <Clock className="h-3.5 w-3.5" aria-hidden="true" />
          <span className="type-metric font-normal">{durationMinutes} min</span>
        </span>
        {onSelect ? (
          <Button variant="ghost" size="sm" onClick={onSelect}>
            <span>{status === 'completed' ? 'Review' : 'Preview'}</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Button>
        ) : null}
      </CardFooter>
    </Card>
  );
}
