'use client';

import * as React from 'react';
import Link from 'next/link';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { Loader2, ShieldAlert } from 'lucide-react';
import { Button, Card, CardContent, CardHeader, CardTitle } from '@/components/ui';
import { useAuth } from '@/features/auth/hooks/use-auth';
import { evaluateRouteAccess } from '@/features/auth/utils/route-access';

function RouteGuardInner({ children }: { children: React.ReactNode }) {
  const pathname = usePathname() ?? '/';
  const searchParams = useSearchParams();
  const router = useRouter();
  const { loading, isAuthenticated, isEmailVerified, userProfile } = useAuth();

  const nextParam = searchParams.get('next');
  const decision = React.useMemo(
    () =>
      evaluateRouteAccess({
        pathname,
        loading,
        isAuthenticated,
        isEmailVerified,
        role: userProfile?.role ?? null,
        nextParam,
      }),
    [pathname, loading, isAuthenticated, isEmailVerified, userProfile?.role, nextParam]
  );

  React.useEffect(() => {
    if (decision.action === 'redirect') {
      router.replace(decision.destination);
    }
  }, [decision, router]);

  if (decision.action === 'loading' || decision.action === 'redirect') {
    return (
      <div
        className="flex min-h-[60vh] items-center justify-center px-4 py-12"
        role="status"
        aria-live="polite"
      >
        <div className="flex flex-col items-center gap-3 text-center">
          <Loader2 className="h-6 w-6 animate-spin text-primary" aria-hidden="true" />
          <p className="text-sm font-medium text-foreground-secondary">
            {decision.action === 'redirect'
              ? 'Redirecting to the appropriate page...'
              : 'Checking your session...'}
          </p>
        </div>
      </div>
    );
  }

  if (decision.action === 'forbidden') {
    return (
      <div className="mx-auto flex min-h-[60vh] max-w-lg items-center justify-center px-4 py-12">
        <Card className="w-full">
          <CardHeader className="space-y-2">
            <div className="flex items-center gap-2.5 text-warning">
              <ShieldAlert className="h-5 w-5 shrink-0" aria-hidden="true" />
              <span className="text-xs font-semibold uppercase tracking-wide">
                Access Restricted
              </span>
            </div>
            <CardTitle className="type-section-title">
              Administrator role required
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="type-body text-foreground-secondary">
              Your account is signed in with the student role. Administrative workspaces are
              restricted and require server-side role provisioning via Firebase Admin SDK or
              protected Cloud Functions (not yet enabled in this stage).
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <Button asChild>
                <Link href="/profile">Go to your profile</Link>
              </Button>
              <Button asChild variant="outline">
                <Link href="/">Return home</Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return <>{children}</>;
}

export function RouteGuard({ children }: { children: React.ReactNode }) {
  return (
    <React.Suspense
      fallback={
        <div
          className="flex min-h-[60vh] items-center justify-center px-4 py-12"
          role="status"
          aria-live="polite"
        >
          <Loader2 className="h-6 w-6 animate-spin text-primary" aria-hidden="true" />
        </div>
      }
    >
      <RouteGuardInner>{children}</RouteGuardInner>
    </React.Suspense>
  );
}
