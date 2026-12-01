'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { PageContainer } from '@/components/layout/page-container';
import { Button, Card, CardContent } from '@/components/ui';
import { useAuth } from '@/features/auth/hooks/use-auth';

export function FinalCtaSection() {
  const { loading, isAuthenticated, isEmailVerified } = useAuth();

  const primaryHref =
    !loading && isAuthenticated
      ? isEmailVerified
        ? '/dashboard'
        : '/verify-email'
      : '/practice';

  const primaryLabel =
    !loading && isAuthenticated
      ? isEmailVerified
        ? 'Open Dashboard'
        : 'Verify Email'
      : 'Start Practising';

  const secondaryHref =
    !loading && isAuthenticated ? '/profile' : '/register';

  const secondaryLabel =
    !loading && isAuthenticated ? 'Manage Profile' : 'Create a Free Account';

  return (
    <section
      aria-labelledby="final-cta-heading"
      className="border-t border-border bg-secondary/35 py-14 sm:py-16"
    >
      <PageContainer>
        <Card>
          <CardContent className="flex flex-col items-start justify-between gap-6 p-6 sm:p-10 lg:flex-row lg:items-center">
            <div className="max-w-2xl space-y-2">
              <p className="text-xs font-semibold text-accent-muted-foreground">
                Begin Your Preparation
              </p>
              <h2
                id="final-cta-heading"
                className="type-page-title text-foreground text-balance"
              >
                Start building your IELTS confidence today.
              </h2>
              <p className="type-body text-foreground-secondary">
                Create your learner profile, set your Academic or General Training target band,
                and explore structured practice modules at your own pace.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Button asChild size="lg">
                <Link href={primaryHref}>
                  <span>{primaryLabel}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href={secondaryHref}>{secondaryLabel}</Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </PageContainer>
    </section>
  );
}
