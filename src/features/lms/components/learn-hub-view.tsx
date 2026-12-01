'use client';

import * as React from 'react';
import Link from 'next/link';
import { ArrowRight, BookOpen, CheckCircle2, Compass, Layers } from 'lucide-react';
import { SiteFooter } from '@/components/marketing/footer';
import {
  ContinueLearningCard,
  CourseGrid,
  LearningPathCard,
  SkillCategoryCard,
  StudentHeader,
} from '@/components/lms';
import { Alert, AlertDescription, AlertTitle, Button, Card, CardContent } from '@/components/ui';
import { useAuth } from '@/features/auth/hooks/use-auth';
import { useLmsProgress } from '@/features/lms/hooks/use-lms-progress';
import {
  getCourseStatus,
  getRecentlyAccessedCourses,
  resolveContinueLearningCourse,
} from '@/features/lms/utils/lms-logic';
import type { LmsSkill } from '@/features/lms/types/lms.types';

const SKILL_CARDS: Array<{
  skill: LmsSkill;
  title: string;
  description: string;
}> = [
  {
    skill: 'reading',
    title: 'Reading',
    description: 'Skimming, scanning, True/False/Not Given logic, and paragraph heading matching.',
  },
  {
    skill: 'listening',
    title: 'Listening',
    description: 'Prediction before audio starts, self-correction traps, and Part 3–4 academic note tracking.',
  },
  {
    skill: 'writing',
    title: 'Writing',
    description: 'Task 1 data/letter structure, Task 2 cohesive essay planning, and band descriptor precision.',
  },
  {
    skill: 'speaking',
    title: 'Speaking',
    description: 'Cue card structuring, Part 3 abstract reasoning, and natural discourse markers.',
  },
  {
    skill: 'grammar',
    title: 'Grammar',
    description: 'Complex clauses, inversion, conditionals, and error-free Academic Task cohesion.',
  },
  {
    skill: 'vocabulary',
    title: 'Vocabulary',
    description: 'Natural collocations, academic register control, and high-precision lexical phrasing.',
  },
];

export function LearnHubView() {
  const { userProfile, currentUser } = useAuth();
  const { courses, courseProgressById, dataSource, loading, error } = useLmsProgress();

  const displayName =
    userProfile?.displayName?.split(/\s+/)[0] ||
    currentUser?.displayName?.split(/\s+/)[0] ||
    'Learner';

  const continueLearning = React.useMemo(
    () => resolveContinueLearningCourse(courses, courseProgressById),
    [courses, courseProgressById]
  );

  const recentCourses = React.useMemo(
    () => getRecentlyAccessedCourses(courses, courseProgressById, 3),
    [courses, courseProgressById]
  );

  const progressEntries = Object.values(courseProgressById).filter(
    (item): item is NonNullable<typeof item> => Boolean(item)
  );
  const startedCount = progressEntries.filter(
    (entry) => getCourseStatus(entry) !== 'not_started'
  ).length;
  const completedCoursesCount = progressEntries.filter(
    (entry) => getCourseStatus(entry) === 'completed'
  ).length;
  const completedLessonsCount = progressEntries.reduce(
    (sum, entry) => sum + entry.completedLessonIds.length,
    0
  );

  const academicCourses = courses.filter(
    (c) => c.examType === 'academic' || c.examType === 'both'
  );
  const generalCourses = courses.filter(
    (c) => c.examType === 'general' || c.examType === 'both'
  );

  const beginnerCourses = courses.filter((c) => c.level === 'beginner');
  const intermediateCourses = courses.filter((c) => c.level === 'intermediate');
  const advancedCourses = courses.filter((c) => c.level === 'advanced');

  const recommendedCourses = React.useMemo(() => {
    const preferredTrack = userProfile?.examType;
    const sorted = [...courses].sort((a, b) => {
      if (preferredTrack === 'academic' || preferredTrack === 'general') {
        const aMatches = a.examType === preferredTrack ? 0 : 1;
        const bMatches = b.examType === preferredTrack ? 0 : 1;
        if (aMatches !== bMatches) return aMatches - bMatches;
      }
      return a.recommendedRank - b.recommendedRank;
    });
    return sorted.slice(0, 3);
  }, [courses, userProfile?.examType]);

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <StudentHeader />

      <main className="flex-1 py-8 sm:py-12">
        <div className="mx-auto max-w-6xl space-y-10 px-4 sm:px-6 lg:px-8">
          <section className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-wide text-accent-muted-foreground">
                Learning Hub
              </p>
              <h1 className="type-page-title text-foreground">
                Welcome back, {displayName}
              </h1>
              <p className="max-w-2xl type-body text-foreground-secondary">
                Follow structured IELTS modules at your own pace, track lesson mastery, and
                resume right where you left off.
                {userProfile?.examType ? (
                  <>
                    {' '}
                    Your active track is{' '}
                    <span className="font-semibold text-foreground">
                      {userProfile.examType === 'academic'
                        ? 'IELTS Academic'
                        : 'IELTS General Training'}
                    </span>
                    {userProfile.targetBand ? (
                      <>
                        {' '}
                        (Target Band{' '}
                        <span className="type-metric font-semibold text-foreground">
                          {userProfile.targetBand.toFixed(1)}
                        </span>
                        )
                      </>
                    ) : null}
                    .
                  </>
                ) : null}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Button asChild>
                <Link href="/courses">
                  <span>Browse Full Catalog</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </Button>
            </div>
          </section>

          {error ? (
            <Alert variant="warning">
              <Compass className="h-4 w-4" aria-hidden="true" />
              <AlertTitle>Progress sync notice</AlertTitle>
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          ) : null}

          {/* Real Learner Stats Strip */}
          <section
            aria-label="Your learning progress summary"
            className="grid grid-cols-1 gap-4 sm:grid-cols-3"
          >
            <Card>
              <CardContent className="flex items-center justify-between gap-4 p-5">
                <div className="space-y-1">
                  <p className="text-xs font-medium text-muted-foreground">Courses Started</p>
                  <p className="type-section-title text-foreground type-metric">
                    {startedCount}
                  </p>
                </div>
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-secondary text-primary">
                  <BookOpen className="h-5 w-5" aria-hidden="true" />
                </span>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="flex items-center justify-between gap-4 p-5">
                <div className="space-y-1">
                  <p className="text-xs font-medium text-muted-foreground">Lessons Completed</p>
                  <p className="type-section-title text-foreground type-metric">
                    {completedLessonsCount}
                  </p>
                </div>
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-secondary text-accent-muted-foreground">
                  <Layers className="h-5 w-5" aria-hidden="true" />
                </span>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="flex items-center justify-between gap-4 p-5">
                <div className="space-y-1">
                  <p className="text-xs font-medium text-muted-foreground">
                    Courses Completed
                  </p>
                  <p className="type-section-title text-foreground type-metric">
                    {completedCoursesCount}
                  </p>
                </div>
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-secondary text-success">
                  <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                </span>
              </CardContent>
            </Card>
          </section>

          {/* Continue Learning */}
          <section aria-labelledby="continue-learning-heading" className="space-y-4">
            <h2 id="continue-learning-heading" className="type-section-title text-foreground">
              Continue Learning
            </h2>
            {continueLearning ? (
              <ContinueLearningCard
                course={continueLearning.course}
                progress={continueLearning.progress}
                resumeLessonId={continueLearning.resumeLessonId}
              />
            ) : (
              <Card>
                <CardContent className="flex flex-col items-start justify-between gap-4 p-6 sm:flex-row sm:items-center">
                  <div className="space-y-1">
                    <h3 className="type-card-title text-foreground">
                      Start your first structured IELTS course
                    </h3>
                    <p className="text-sm text-foreground-secondary">
                      Open any lesson to begin tracking your completion progress automatically.
                    </p>
                  </div>
                  <Button asChild size="sm">
                    <Link href="/courses/ielts-reading-foundations">
                      <span>Start Reading Foundations</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            )}
          </section>

          {/* Recently Accessed */}
          {recentCourses.length > 0 ? (
            <section aria-labelledby="recent-courses-heading" className="space-y-4">
              <div className="flex items-center justify-between gap-3">
                <h2 id="recent-courses-heading" className="type-section-title text-foreground">
                  Recently Accessed Courses
                </h2>
                <Link
                  href="/courses?status=in_progress"
                  className="text-xs font-semibold text-primary hover:underline underline-offset-4"
                >
                  View in-progress
                </Link>
              </div>
              <CourseGrid
                courses={recentCourses.map((item) => item.course)}
                progressByCourseId={courseProgressById}
                loading={loading}
              />
            </section>
          ) : null}

          {/* Academic vs General Training Pathways */}
          <section aria-labelledby="exam-paths-heading" className="space-y-4">
            <div className="space-y-1">
              <h2 id="exam-paths-heading" className="type-section-title text-foreground">
                Exam Track Pathways
              </h2>
              <p className="text-sm text-foreground-secondary">
                Choose the pathway aligned with your target IELTS test module.
              </p>
            </div>
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              <LearningPathCard
                subtitle="University & Professional Track"
                title="IELTS Academic Pathway"
                description="Covers Reading strategies, Task 1 charts & maps, Task 2 analytical essays, Listening signposts, and Academic lexical precision."
                courseCount={academicCourses.length}
                totalMinutes={academicCourses.reduce((sum, c) => sum + c.durationMinutes, 0)}
                href="/courses?examType=academic"
                ctaLabel="Filter Academic courses"
              />
              <LearningPathCard
                subtitle="Migration & Workplace Track"
                title="IELTS General Training Pathway"
                description="Focuses on General Training Task 1 formal/semi-formal letters, workplace & everyday Listening, Reading, and Essay Mastery."
                courseCount={generalCourses.length}
                totalMinutes={generalCourses.reduce((sum, c) => sum + c.durationMinutes, 0)}
                href="/courses?examType=general"
                ctaLabel="Filter General Training courses"
              />
            </div>
          </section>

          {/* Skill Shortcuts */}
          <section aria-labelledby="skill-shortcuts-heading" className="space-y-4">
            <div className="space-y-1">
              <h2 id="skill-shortcuts-heading" className="type-section-title text-foreground">
                Study by Skill
              </h2>
              <p className="text-sm text-foreground-secondary">
                Jump directly to lessons targeting a specific IELTS paper or language pillar.
              </p>
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {SKILL_CARDS.map((item) => {
                const matching = courses.filter((c) => c.skill === item.skill);
                return (
                  <SkillCategoryCard
                    key={item.skill}
                    skill={item.skill}
                    title={item.title}
                    description={item.description}
                    courseCount={matching.length}
                    recommendedLevel={matching[0]?.level}
                    href={`/courses?skill=${item.skill}`}
                  />
                );
              })}
            </div>
          </section>

          {/* Difficulty Pathways */}
          <section aria-labelledby="level-paths-heading" className="space-y-4">
            <h2 id="level-paths-heading" className="type-section-title text-foreground">
              Difficulty Pathways
            </h2>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              <LearningPathCard
                subtitle="Band 5.0–6.0 Foundation"
                title="Beginner Level"
                description="Core task formats, scanning fundamentals, and clear sentence mechanics."
                courseCount={beginnerCourses.length}
                totalMinutes={beginnerCourses.reduce((sum, c) => sum + c.durationMinutes, 0)}
                href="/courses?level=beginner"
                ctaLabel="View Beginner"
              />
              <LearningPathCard
                subtitle="Band 6.5–7.5 Builder"
                title="Intermediate Level"
                description="Data interpretation, structured essays, and fluent spontaneous Part 2–3 speaking."
                courseCount={intermediateCourses.length}
                totalMinutes={intermediateCourses.reduce(
                  (sum, c) => sum + c.durationMinutes,
                  0
                )}
                href="/courses?level=intermediate"
                ctaLabel="View Intermediate"
              />
              <LearningPathCard
                subtitle="Band 7.5–9.0 Precision"
                title="Advanced Level"
                description="Subtle hedging, complex clause synthesis, and high-band academic register."
                courseCount={advancedCourses.length}
                totalMinutes={advancedCourses.reduce((sum, c) => sum + c.durationMinutes, 0)}
                href="/courses?level=advanced"
                ctaLabel="View Advanced"
              />
            </div>
          </section>

          {/* Recommended Courses */}
          <section aria-labelledby="recommended-courses-heading" className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="space-y-1">
                <h2
                  id="recommended-courses-heading"
                  className="type-section-title text-foreground"
                >
                  Recommended Next Courses
                </h2>
                {dataSource === 'demo' ? (
                  <p className="text-xs text-muted-foreground">
                    Showing original IELTS Path sample curriculum modules.
                  </p>
                ) : null}
              </div>
              <Link
                href="/courses"
                className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline underline-offset-4"
              >
                <span>Explore all {courses.length} courses</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>

            <CourseGrid
              courses={recommendedCourses}
              progressByCourseId={courseProgressById}
              loading={loading}
            />
          </section>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
