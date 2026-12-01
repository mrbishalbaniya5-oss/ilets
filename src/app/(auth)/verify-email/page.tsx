import * as React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { Loader2 } from 'lucide-react';
import { AuthShell } from '@/components/auth/auth-shell';
import { RouteGuard } from '@/components/auth/route-guard';
import { VerifyEmailCard } from '@/features/auth/components/verify-email-card';

export const metadata: Metadata = {
  title: 'Verify email · IELTS Path',
  description: 'Verify your email address to activate protected student features.',
};

export default function VerifyEmailPage() {
  return (
    <RouteGuard>
      <AuthShell
        title="Verify your email address"
        subtitle="Confirm ownership of your email address before accessing protected IELTS Path study routes."
        asideHeading="Why email verification is required"
        asideSummary="Verification protects your learner profile, prevents unauthorized account writes, and ensures password recovery stays reliable."
        footer={
          <p className="text-center sm:text-left">
            Need help signing in?{' '}
            <Link
              href="/login"
              className="font-semibold text-primary underline-offset-4 hover:underline"
            >
              Return to sign in
            </Link>
          </p>
        }
      >
        <React.Suspense
          fallback={
            <div className="flex items-center gap-3 py-6 text-sm text-foreground-secondary">
              <Loader2 className="h-4 w-4 animate-spin text-primary" aria-hidden="true" />
              <span>Loading verification status...</span>
            </div>
          }
        >
          <VerifyEmailCard />
        </React.Suspense>
      </AuthShell>
    </RouteGuard>
  );
}
