'use client';

import * as React from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  Flag,
  HelpCircle,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { cn } from '@/lib/utils/cn';

export function TimerDisplay({
  remainingSeconds,
  warningThresholdSeconds = 300,
  className,
}: {
  remainingSeconds: number;
  warningThresholdSeconds?: number;
  className?: string;
}) {
  const safe = Math.max(0, remainingSeconds);
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  const formatted = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  const isWarning = safe <= warningThresholdSeconds;

  return (
    <div
      aria-label={`Time remaining ${mins} minutes ${secs} seconds`}
      className={cn(
        'inline-flex items-center gap-2 rounded-lg border px-3 py-1.5 text-sm',
        isWarning
          ? 'border-warning/35 bg-warning-subtle text-warning'
          : 'border-border bg-card text-foreground',
        className
      )}
    >
      <Clock className="h-4 w-4 shrink-0" aria-hidden="true" />
      <span className="type-metric">{formatted}</span>
    </div>
  );
}

export function ExamSectionHeader({
  moduleLabel,
  sectionTitle,
  questionRange,
  remainingSeconds,
  className,
}: {
  moduleLabel: string;
  sectionTitle: string;
  questionRange: string;
  remainingSeconds: number;
  className?: string;
}) {
  return (
    <div
      className={cn(
        'flex flex-col gap-3 rounded-xl border border-border bg-card px-5 py-4 sm:flex-row sm:items-center sm:justify-between',
        className
      )}
    >
      <div className="space-y-0.5">
        <div className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
          <span>{moduleLabel}</span>
          <span aria-hidden="true">·</span>
          <span>{questionRange}</span>
        </div>
        <h3 className="type-card-title text-foreground">{sectionTitle}</h3>
      </div>
      <TimerDisplay remainingSeconds={remainingSeconds} />
    </div>
  );
}

export function AnswerFeedbackState({
  status,
  title,
  explanation,
  className,
}: {
  status: 'correct' | 'incorrect' | 'pending';
  title: string;
  explanation: string;
  className?: string;
}) {
  const Icon =
    status === 'correct'
      ? CheckCircle2
      : status === 'incorrect'
        ? AlertCircle
        : HelpCircle;

  return (
    <div
      role="status"
      className={cn(
        'flex items-start gap-3 rounded-lg border p-3.5 text-sm',
        status === 'correct' && 'border-success/25 bg-success-subtle text-foreground',
        status === 'incorrect' &&
          'border-destructive/25 bg-destructive-subtle text-foreground',
        status === 'pending' && 'border-border bg-secondary/60 text-foreground',
        className
      )}
    >
      <Icon
        className={cn(
          'mt-0.5 h-4 w-4 shrink-0',
          status === 'correct' && 'text-success',
          status === 'incorrect' && 'text-destructive',
          status === 'pending' && 'text-muted-foreground'
        )}
        aria-hidden="true"
      />
      <div className="space-y-1">
        <p className="font-semibold leading-tight">{title}</p>
        <p className="text-xs leading-relaxed text-foreground-secondary">{explanation}</p>
      </div>
    </div>
  );
}

export function PracticeQuestionContainer({
  questionNumber,
  questionTypeLabel,
  prompt,
  isFlagged,
  onToggleFlag,
  children,
  footer,
}: {
  questionNumber: number;
  questionTypeLabel: string;
  prompt: string;
  isFlagged: boolean;
  onToggleFlag: () => void;
  children: React.ReactNode;
  footer?: React.ReactNode;
}) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-start justify-between gap-4 pb-3">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
            <span className="type-metric text-foreground">Q{questionNumber}</span>
            <span aria-hidden="true">·</span>
            <span>{questionTypeLabel}</span>
          </div>
          <CardTitle className="text-base font-medium leading-relaxed text-foreground">
            {prompt}
          </CardTitle>
        </div>
        <Button
          variant={isFlagged ? 'secondary' : 'ghost'}
          size="sm"
          onClick={onToggleFlag}
          aria-pressed={isFlagged}
          aria-label={isFlagged ? 'Remove review flag' : 'Flag question for review'}
          className={cn(isFlagged && 'text-warning')}
        >
          <Flag className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{isFlagged ? 'Flagged' : 'Flag'}</span>
        </Button>
      </CardHeader>
      <CardContent className="space-y-4">
        {children}
        {footer}
      </CardContent>
    </Card>
  );
}

export interface QuestionNavItem {
  number: number;
  answered: boolean;
  flagged: boolean;
}

export function QuestionNavigationStrip({
  items,
  currentNumber,
  onSelect,
  className,
}: {
  items: readonly QuestionNavItem[];
  currentNumber: number;
  onSelect: (questionNumber: number) => void;
  className?: string;
}) {
  return (
    <div
      role="navigation"
      aria-label="Question navigator"
      className={cn(
        'flex flex-wrap items-center gap-2 rounded-xl border border-border bg-card p-3',
        className
      )}
    >
      {items.map((item) => {
        const isCurrent = item.number === currentNumber;
        return (
          <button
            key={item.number}
            type="button"
            onClick={() => onSelect(item.number)}
            aria-current={isCurrent ? 'step' : undefined}
            aria-label={`Question ${item.number}${item.answered ? ', answered' : ', unanswered'}${item.flagged ? ', flagged' : ''}`}
            className={cn(
              'relative inline-flex h-9 w-9 items-center justify-center rounded-lg border text-xs type-metric transition-colors cursor-pointer',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
              isCurrent
                ? 'border-primary bg-primary text-primary-foreground'
                : item.answered
                  ? 'border-accent/35 bg-accent-subtle text-accent-muted-foreground hover:opacity-90'
                  : 'border-border bg-background text-foreground-secondary hover:bg-secondary'
            )}
          >
            {item.number}
            {item.flagged ? (
              <span
                aria-hidden="true"
                className="absolute -right-1 -top-1 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-warning text-warning-foreground"
              >
                <Flag className="h-2 w-2" />
              </span>
            ) : null}
          </button>
        );
      })}
    </div>
  );
}
