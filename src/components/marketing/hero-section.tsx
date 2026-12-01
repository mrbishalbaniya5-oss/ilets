'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import {
  BandScoreDisplay,
  SkillProgressIndicator,
  StudyStreakIndicator,
} from '@/components/learning';
import { FadeInSection } from '@/components/shared/motion-primitives';
import { Button, Card, CardContent, Progress } from '@/components/ui';
import { useAuth } from '@/features/auth/hooks/use-auth';

export function HeroSection() {
  const { loading, isAuthenticated, isEmailVerified } = useAuth();

  const startHref =
    !loading && isAuthenticated
      ? isEmailVerified
        ? '/dashboard'
        : '/verify-email'
      : '/register';

  const startLabel =
    !loading && isAuthenticated
      ? isEmailVerified
        ? 'Go to Dashboard'
        : 'Continue Verification'
      : 'Start Practising';

  return (
    <section
      aria-labelledby="hero-heading"
      className="border-b border-border bg-background py-12 sm:py-16 lg:py-20"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        <FadeInSection className="space-y-6 lg:col-span-6">
          <p className="text-xs font-semibold text-accent-muted-foreground">
            Independent IELTS Academic &amp; General Training Platform
          </p>

          <div className="space-y-4">
            <h1
              id="hero-heading"
              className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl leading-[1.1] text-balance"
            >
              Your IELTS goal.
              <br />
              Your path to get there.
            </h1>

            <p className="type-body max-w-xl text-foreground-secondary">
              Build your English skills, practise every IELTS section, and prepare with
              confidence using structured learning and AI-powered feedback.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Button asChild size="lg">
              <Link href={startHref}>
                <span>{startLabel}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>

            <Button asChild variant="outline" size="lg">
              <a href="#skills">Explore IELTS</a>
            </Button>
          </div>

          <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 pt-1 text-xs font-medium text-muted-foreground">
            <span>4 Core Skills</span>
            <span aria-hidden="true">·</span>
            <span>Academic &amp; General Training</span>
            <span aria-hidden="true">·</span>
            <span>Timed Exam Pacing</span>
          </div>
        </FadeInSection>

        <FadeInSection delay={0.08} className="lg:col-span-6">
          <Card aria-label="Illustrative IELTS Path platform preview">
            <CardContent className="space-y-5 p-5 sm:p-6">
              <div className="flex items-center justify-between gap-3 border-b border-border pb-3.5">
                <div className="space-y-0.5">
                  <p className="text-sm font-semibold text-foreground">
                    Learner Study Workspace
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Academic Track · Target Band 7.5
                  </p>
                </div>
                <span className="text-xs font-medium text-muted-foreground">
                  Illustrative preview
                </span>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <BandScoreDisplay
                  label="Estimated Band Score"
                  band={7.0}
                  subtitle="Illustrative study snapshot"
                  emphasis="primary"
                />
                <StudyStreakIndicator
                  streakDays={6}
                  weeklyGoalCompleted={4}
                  weeklyGoalTarget={5}
                />
              </div>

              <div className="space-y-4 border-t border-border pt-4">
                <SkillProgressIndicator
                  skill="reading"
                  percent={76}
                  estimatedBand={7.5}
                />
                <SkillProgressIndicator
                  skill="listening"
                  percent={82}
                  estimatedBand={7.5}
                />
              </div>

              <div className="space-y-2 border-t border-border pt-4">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-foreground">
                    Mock Test Progress — Academic Practice Set 01
                  </span>
                  <span className="type-metric text-foreground-secondary">32 / 40</span>
                </div>
                <Progress
                  value={80}
                  tone="primary"
                  aria-label="Illustrative mock test completion progress"
                />
              </div>
            </CardContent>
          </Card>
        </FadeInSection>
      </div>
    </section>
  );
}
