import {
  BookOpen,
  CheckCircle2,
  Circle,
  Clock,
  Flame,
  Headphones,
  Mic,
  PenTool,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { cn } from '@/lib/utils/cn';
import type { BandScore, IeltsSkill } from '@/types/ielts';

const SKILL_META: Record<
  IeltsSkill,
  { label: string; icon: React.ComponentType<{ className?: string }> }
> = {
  listening: { label: 'Listening', icon: Headphones },
  reading: { label: 'Reading', icon: BookOpen },
  writing: { label: 'Writing', icon: PenTool },
  speaking: { label: 'Speaking', icon: Mic },
};

export function SkillBadge({
  skill,
  className,
}: {
  skill: IeltsSkill;
  className?: string;
}) {
  const { label, icon: Icon } = SKILL_META[skill];
  return (
    <Badge variant="outline" className={cn('gap-1.5 font-medium', className)}>
      <Icon className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
      <span>{label}</span>
    </Badge>
  );
}

export type DifficultyTier = 'foundation' | 'intermediate' | 'advanced';

const DIFFICULTY_META: Record<
  DifficultyTier,
  { label: string; bandRange: string; variant: 'secondary' | 'info' | 'accent' }
> = {
  foundation: { label: 'Foundation', bandRange: 'Band 4.5–5.5', variant: 'secondary' },
  intermediate: { label: 'Intermediate', bandRange: 'Band 6.0–7.0', variant: 'info' },
  advanced: { label: 'Advanced', bandRange: 'Band 7.5–9.0', variant: 'accent' },
};

export function DifficultyLabel({
  level,
  showBand = true,
  className,
}: {
  level: DifficultyTier;
  showBand?: boolean;
  className?: string;
}) {
  const meta = DIFFICULTY_META[level];
  return (
    <Badge variant={meta.variant} className={className}>
      <span>{meta.label}</span>
      {showBand ? (
        <span className="font-mono text-[11px] opacity-85">· {meta.bandRange}</span>
      ) : null}
    </Badge>
  );
}

export type CompletionStatus = 'completed' | 'in_progress' | 'not_started';

export function CompletionIndicator({
  status,
  className,
}: {
  status: CompletionStatus;
  className?: string;
}) {
  if (status === 'completed') {
    return (
      <span
        className={cn(
          'inline-flex items-center gap-1.5 text-xs font-medium text-success',
          className
        )}
      >
        <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
        <span>Completed</span>
      </span>
    );
  }
  if (status === 'in_progress') {
    return (
      <span
        className={cn(
          'inline-flex items-center gap-1.5 text-xs font-medium text-accent-muted-foreground',
          className
        )}
      >
        <Clock className="h-3.5 w-3.5" aria-hidden="true" />
        <span>In progress</span>
      </span>
    );
  }
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground',
        className
      )}
    >
      <Circle className="h-3.5 w-3.5" aria-hidden="true" />
      <span>Not started</span>
    </span>
  );
}

export function SkillProgressIndicator({
  skill,
  percent,
  estimatedBand,
  className,
}: {
  skill: IeltsSkill;
  percent: number;
  estimatedBand?: BandScore;
  className?: string;
}) {
  const { label, icon: Icon } = SKILL_META[skill];
  return (
    <div className={cn('space-y-2', className)}>
      <div className="flex items-center justify-between gap-3 text-sm">
        <span className="inline-flex items-center gap-2 font-medium text-foreground">
          <Icon className="h-4 w-4 text-primary" aria-hidden="true" />
          <span>{label}</span>
        </span>
        <span className="flex items-center gap-2 text-xs text-muted-foreground">
          {estimatedBand !== undefined ? (
            <span className="type-metric text-foreground">
              Band {estimatedBand.toFixed(1)}
            </span>
          ) : null}
          <span className="type-metric">{percent}%</span>
        </span>
      </div>
      <Progress value={percent} tone="accent" aria-label={`${label} progress`} />
    </div>
  );
}

export function BandScoreDisplay({
  label,
  band,
  subtitle,
  emphasis = 'default',
  className,
}: {
  label: string;
  band: BandScore;
  subtitle?: string;
  emphasis?: 'default' | 'primary';
  className?: string;
}) {
  return (
    <Card
      padding="sm"
      className={cn(
        emphasis === 'primary' && 'border-primary/25 bg-info-subtle/40',
        className
      )}
    >
      <CardContent className="p-0 space-y-1">
        <p className="type-small text-muted-foreground">{label}</p>
        <p className="type-metric text-3xl text-foreground">{band.toFixed(1)}</p>
        {subtitle ? (
          <p className="text-xs text-foreground-secondary">{subtitle}</p>
        ) : null}
      </CardContent>
    </Card>
  );
}

export function StudyStreakIndicator({
  streakDays,
  weeklyGoalCompleted,
  weeklyGoalTarget,
  className,
}: {
  streakDays: number;
  weeklyGoalCompleted: number;
  weeklyGoalTarget: number;
  className?: string;
}) {
  const pct =
    weeklyGoalTarget > 0
      ? Math.min(100, Math.round((weeklyGoalCompleted / weeklyGoalTarget) * 100))
      : 0;

  return (
    <Card padding="sm" className={className}>
      <CardContent className="p-0 space-y-3">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-accent-subtle text-accent-muted-foreground">
              <Flame className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <p className="type-label text-foreground">
                <span className="type-metric">{streakDays}</span>-day study streak
              </p>
              <p className="text-xs text-muted-foreground">
                {weeklyGoalCompleted} of {weeklyGoalTarget} sessions this week
              </p>
            </div>
          </div>
          <span className="type-metric text-sm text-accent-muted-foreground">{pct}%</span>
        </div>
        <Progress value={pct} tone="accent" aria-label="Weekly study goal completion" />
      </CardContent>
    </Card>
  );
}
