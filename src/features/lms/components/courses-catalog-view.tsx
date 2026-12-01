'use client';

import * as React from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { Compass, Info } from 'lucide-react';
import { SiteFooter } from '@/components/marketing/footer';
import { CourseFilters, CourseGrid, StudentHeader } from '@/components/lms';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui';
import { useLmsProgress } from '@/features/lms/hooks/use-lms-progress';
import {
  DEFAULT_COURSE_FILTERS,
  filterAndSortCourses,
} from '@/features/lms/utils/lms-logic';
import type {
  CourseFiltersState,
  CourseSortOption,
  CourseStatusFilter,
  LmsDifficulty,
  LmsExamType,
  LmsSkill,
} from '@/features/lms/types/lms.types';

const VALID_SKILLS = new Set<LmsSkill>([
  'reading',
  'listening',
  'writing',
  'speaking',
  'grammar',
  'vocabulary',
]);
const VALID_EXAM_TYPES = new Set<LmsExamType>(['academic', 'general', 'both']);
const VALID_LEVELS = new Set<LmsDifficulty>(['beginner', 'intermediate', 'advanced']);
const VALID_STATUSES = new Set<CourseStatusFilter>([
  'all',
  'not_started',
  'in_progress',
  'completed',
]);
const VALID_SORTS = new Set<CourseSortOption>([
  'recommended',
  'newest',
  'duration',
  'level',
]);

function readInitialFilters(searchParams: URLSearchParams): CourseFiltersState {
  const skill = searchParams.get('skill');
  const examType = searchParams.get('examType');
  const level = searchParams.get('level');
  const status = searchParams.get('status');
  const sortBy = searchParams.get('sort');
  const search = searchParams.get('q') ?? '';

  return {
    search,
    skill: skill && VALID_SKILLS.has(skill as LmsSkill) ? (skill as LmsSkill) : 'all',
    examType:
      examType && VALID_EXAM_TYPES.has(examType as LmsExamType)
        ? (examType as LmsExamType)
        : 'all',
    level:
      level && VALID_LEVELS.has(level as LmsDifficulty)
        ? (level as LmsDifficulty)
        : 'all',
    status:
      status && VALID_STATUSES.has(status as CourseStatusFilter)
        ? (status as CourseStatusFilter)
        : 'all',
    sortBy:
      sortBy && VALID_SORTS.has(sortBy as CourseSortOption)
        ? (sortBy as CourseSortOption)
        : 'recommended',
  };
}

export function CoursesCatalogView() {
  const searchParams = useSearchParams();
  const queryKey = searchParams.toString();
  return <CoursesCatalogInner key={queryKey} initialFilters={readInitialFilters(searchParams)} />;
}

function CoursesCatalogInner({
  initialFilters,
}: {
  initialFilters: CourseFiltersState;
}) {
  const { courses, courseProgressById, dataSource, persistenceMode, loading, error } =
    useLmsProgress();

  const [filters, setFilters] = React.useState<CourseFiltersState>(initialFilters);

  const filteredCourses = React.useMemo(
    () => filterAndSortCourses(courses, courseProgressById, filters),
    [courses, courseProgressById, filters]
  );

  const handleReset = React.useCallback(() => {
    setFilters(DEFAULT_COURSE_FILTERS);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <StudentHeader />

      <main className="flex-1 py-8 sm:py-12">
        <div className="mx-auto max-w-6xl space-y-8 px-4 sm:px-6 lg:px-8">
          <div className="space-y-2.5">
            <p className="text-xs font-semibold uppercase tracking-wide text-accent-muted-foreground">
              Course Catalogue
            </p>
            <h1 className="type-page-title text-foreground">
              IELTS Courses &amp; Structured Modules
            </h1>
            <p className="max-w-2xl type-body text-foreground-secondary">
              Browse structured lessons across Reading, Listening, Writing, Speaking, Grammar,
              and Vocabulary for Academic and General Training preparation.
            </p>
          </div>

          {dataSource === 'demo' || persistenceMode === 'local-preview' ? (
            <Alert variant="info">
              <Info className="h-4 w-4" aria-hidden="true" />
              <AlertTitle>Sample IELTS Path curriculum</AlertTitle>
              <AlertDescription>
                {persistenceMode === 'local-preview' ? (
                  <>
                    You can explore every course and track lesson completions locally in this
                    browser.{' '}
                    <Link href="/login" className="font-semibold underline underline-offset-4">
                      Sign in with a verified account
                    </Link>{' '}
                    to sync progress to your learner profile.
                  </>
                ) : (
                  'Showing published sample IELTS Path curriculum modules synced with your learner progress.'
                )}
              </AlertDescription>
            </Alert>
          ) : null}

          {error ? (
            <Alert variant="warning">
              <Compass className="h-4 w-4" aria-hidden="true" />
              <AlertTitle>Sync notice</AlertTitle>
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          ) : null}

          <CourseFilters
            filters={filters}
            totalCount={courses.length}
            filteredCount={filteredCourses.length}
            onChange={setFilters}
            onReset={handleReset}
          />

          <CourseGrid
            courses={filteredCourses}
            progressByCourseId={courseProgressById}
            loading={loading}
            onResetFilters={handleReset}
          />
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
