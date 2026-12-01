'use client';

import { SlidersHorizontal, X } from 'lucide-react';
import {
  Button,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui';
import {
  formatDifficultyLabel,
  formatExamTypeLabel,
  formatSkillLabel,
} from '@/features/lms/utils/lms-logic';
import type {
  CourseFiltersState,
  CourseSortOption,
  CourseStatusFilter,
  LmsDifficulty,
  LmsExamType,
  LmsSkill,
} from '@/features/lms/types/lms.types';
import { cn } from '@/lib/utils/cn';
import { CourseSearch } from './course-search';

export interface CourseFiltersProps {
  filters: CourseFiltersState;
  totalCount: number;
  filteredCount: number;
  onChange: (next: CourseFiltersState) => void;
  onReset: () => void;
}

const EXAM_TABS: Array<{ value: 'all' | LmsExamType; label: string }> = [
  { value: 'all', label: 'All Tracks' },
  { value: 'academic', label: 'Academic' },
  { value: 'general', label: 'General Training' },
  { value: 'both', label: 'Shared Core' },
];

const SKILL_OPTIONS: Array<{ value: 'all' | LmsSkill; label: string }> = [
  { value: 'all', label: 'All skills' },
  { value: 'reading', label: 'Reading' },
  { value: 'listening', label: 'Listening' },
  { value: 'writing', label: 'Writing' },
  { value: 'speaking', label: 'Speaking' },
  { value: 'grammar', label: 'Grammar' },
  { value: 'vocabulary', label: 'Vocabulary' },
];

const LEVEL_OPTIONS: Array<{ value: 'all' | LmsDifficulty; label: string }> = [
  { value: 'all', label: 'All levels' },
  { value: 'beginner', label: 'Beginner' },
  { value: 'intermediate', label: 'Intermediate' },
  { value: 'advanced', label: 'Advanced' },
];

const STATUS_OPTIONS: Array<{ value: CourseStatusFilter; label: string }> = [
  { value: 'all', label: 'Any status' },
  { value: 'not_started', label: 'Not started' },
  { value: 'in_progress', label: 'In progress' },
  { value: 'completed', label: 'Completed' },
];

const SORT_OPTIONS: Array<{ value: CourseSortOption; label: string }> = [
  { value: 'recommended', label: 'Recommended' },
  { value: 'newest', label: 'Newest' },
  { value: 'duration', label: 'Shortest duration' },
  { value: 'level', label: 'Difficulty (Beginner first)' },
];

function getStatusFilterLabel(status: CourseStatusFilter): string {
  switch (status) {
    case 'not_started':
      return 'Not started';
    case 'in_progress':
      return 'In progress';
    case 'completed':
      return 'Completed';
    default:
      return 'Any status';
  }
}

export function CourseFilters({
  filters,
  totalCount,
  filteredCount,
  onChange,
  onReset,
}: CourseFiltersProps) {
  const activeChips: Array<{ key: string; label: string; onClear: () => void }> = [];

  if (filters.search.trim().length > 0) {
    activeChips.push({
      key: 'search',
      label: `Search: "${filters.search.trim()}"`,
      onClear: () => onChange({ ...filters, search: '' }),
    });
  }
  if (filters.examType !== 'all') {
    activeChips.push({
      key: 'examType',
      label: `Track: ${formatExamTypeLabel(filters.examType)}`,
      onClear: () => onChange({ ...filters, examType: 'all' }),
    });
  }
  if (filters.skill !== 'all') {
    activeChips.push({
      key: 'skill',
      label: `Skill: ${formatSkillLabel(filters.skill)}`,
      onClear: () => onChange({ ...filters, skill: 'all' }),
    });
  }
  if (filters.level !== 'all') {
    activeChips.push({
      key: 'level',
      label: `Level: ${formatDifficultyLabel(filters.level)}`,
      onClear: () => onChange({ ...filters, level: 'all' }),
    });
  }
  if (filters.status !== 'all') {
    activeChips.push({
      key: 'status',
      label: `Status: ${getStatusFilterLabel(filters.status)}`,
      onClear: () => onChange({ ...filters, status: 'all' }),
    });
  }

  return (
    <section
      aria-label="Filter and search courses"
      className="space-y-4 rounded-xl border border-border bg-card p-4 sm:p-5"
    >
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div
          role="group"
          aria-label="Exam type filter"
          className="flex flex-wrap items-center gap-1.5 rounded-lg border border-border bg-secondary/40 p-1"
        >
          {EXAM_TABS.map((tab) => {
            const selected = filters.examType === tab.value;
            return (
              <button
                key={tab.value}
                type="button"
                aria-pressed={selected}
                onClick={() => onChange({ ...filters, examType: tab.value })}
                className={cn(
                  'rounded-md px-3 py-1.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                  selected
                    ? 'bg-background text-foreground shadow-xs'
                    : 'text-muted-foreground hover:text-foreground'
                )}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <p className="text-xs text-muted-foreground type-metric font-normal">
          Showing <span className="font-semibold text-foreground">{filteredCount}</span> of{' '}
          <span className="font-semibold text-foreground">{totalCount}</span> courses
        </p>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-12">
        <div className="sm:col-span-2 lg:col-span-4">
          <CourseSearch
            value={filters.search}
            onChange={(search) => onChange({ ...filters, search })}
          />
        </div>

        <div className="lg:col-span-2">
          <Select
            value={filters.skill}
            onValueChange={(value) =>
              onChange({ ...filters, skill: value as CourseFiltersState['skill'] })
            }
          >
            <SelectTrigger aria-label="Filter by IELTS skill">
              <SelectValue placeholder="All skills" />
            </SelectTrigger>
            <SelectContent>
              {SKILL_OPTIONS.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="lg:col-span-2">
          <Select
            value={filters.level}
            onValueChange={(value) =>
              onChange({ ...filters, level: value as CourseFiltersState['level'] })
            }
          >
            <SelectTrigger aria-label="Filter by difficulty level">
              <SelectValue placeholder="All levels" />
            </SelectTrigger>
            <SelectContent>
              {LEVEL_OPTIONS.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="lg:col-span-2">
          <Select
            value={filters.status}
            onValueChange={(value) =>
              onChange({ ...filters, status: value as CourseStatusFilter })
            }
          >
            <SelectTrigger aria-label="Filter by completion status">
              <SelectValue placeholder="Any status" />
            </SelectTrigger>
            <SelectContent>
              {STATUS_OPTIONS.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="lg:col-span-2">
          <Select
            value={filters.sortBy}
            onValueChange={(value) =>
              onChange({ ...filters, sortBy: value as CourseSortOption })
            }
          >
            <SelectTrigger aria-label="Sort courses">
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent>
              {SORT_OPTIONS.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {activeChips.length > 0 ? (
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
              <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
              Active filters:
            </span>
            {activeChips.map((chip) => (
              <button
                key={chip.key}
                type="button"
                onClick={chip.onClear}
                className="inline-flex items-center gap-1.5 rounded-md border border-border bg-secondary px-2.5 py-1 text-xs font-medium text-foreground transition-colors hover:bg-secondary/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <span>{chip.label}</span>
                <X className="h-3 w-3 text-muted-foreground" aria-hidden="true" />
              </button>
            ))}
          </div>

          <Button type="button" variant="ghost" size="sm" onClick={onReset}>
            Clear filters
          </Button>
        </div>
      ) : null}
    </section>
  );
}
