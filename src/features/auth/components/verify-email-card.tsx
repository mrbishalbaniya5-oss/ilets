'use client';

import * as React from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  LogOut,
  MailCheck,
  RefreshCw,
} from 'lucide-react';
import {
  Alert,
  AlertDescription,
  AlertTitle,
  Badge,
  Button,
} from '@/components/ui';
import { useAuth } from '@/features/auth/hooks/use-auth';
import { sanitizeRedirectPath } from '@/features/auth/utils/route-access';
import { getFirebaseAuthErrorMessage } from '@/lib/firebase';

export function VerifyEmailCard() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const {
    currentUser,
    loading,
    isAuthenticated,
    isEmailVerified,
    resendVerification,
    refreshUserProfile,
    signOut,
  } = useAuth();

  const [refreshing, setRefreshing] = React.useState(false);
  const [resending, setResending] = React.useState(false);
  const [signingOut, setSigningOut] = React.useState(false);
  const [feedback, setFeedback] = React.useState<{
    variant: 'info' | 'success' | 'warning' | 'destructive';
    message: string;
  } | null>(null);

  const destination = sanitizeRedirectPath(searchParams.get('next'), '/profile');

  const handleRefreshStatus = async () => {
    if (refreshing || !isAuthenticated) return;
    setFeedback(null);
    setRefreshing(true);
    try {
      const profile = await refreshUserProfile();
      if (profile?.emailVerified) {
        setFeedback({
          variant: 'success',
          message: 'Your email address is verified. You can continue now.',
        });
      } else {
        setFeedback({
          variant: 'warning',
          message:
            'Your email is still unverified. Click the verification link in your inbox, then refresh again.',
        });
      }
    } catch (error) {
      setFeedback({
        variant: 'destructive',
        message: getFirebaseAuthErrorMessage(error),
      });
    } finally {
      setRefreshing(false);
    }
  };

  const handleResend = async () => {
    if (resending || !isAuthenticated) return;
    setFeedback(null);
    setResending(true);
    try {
      await resendVerification();
      setFeedback({
        variant: 'success',
        message: `A new verification email was sent to ${currentUser?.email ?? 'your inbox'}.`,
      });
    } catch (error) {
      setFeedback({
        variant: 'destructive',
        message: getFirebaseAuthErrorMessage(error),
      });
    } finally {
      setResending(false);
    }
  };

  const handleSignOut = async () => {
    if (signingOut) return;
    setSigningOut(true);
    try {
      await signOut();
      router.replace('/login');
    } catch (error) {
      setFeedback({
        variant: 'destructive',
        message: getFirebaseAuthErrorMessage(error),
      });
      setSigningOut(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center gap-3 py-6 text-sm text-foreground-secondary">
        <Loader2 className="h-4 w-4 animate-spin text-primary" aria-hidden="true" />
        <span>Checking verification status...</span>
      </div>
    );
  }

  if (!isAuthenticated || !currentUser) {
    return (
      <div className="space-y-4">
        <Alert variant="info">
          <MailCheck className="h-4 w-4" aria-hidden="true" />
          <AlertTitle>Sign in required</AlertTitle>
          <AlertDescription>
            Sign in with your registered email address to view your verification status or
            request a new verification link.
          </AlertDescription>
        </Alert>
        <div className="flex flex-wrap gap-3">
          <Button asChild>
            <Link href="/login">Go to sign in</Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/register">Create an account</Link>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border bg-secondary/40 p-4">
        <div className="space-y-1">
          <p className="text-xs text-muted-foreground">Signed-in account</p>
          <p className="text-sm font-semibold text-foreground break-all">
            {currentUser.email ?? 'No email on account'}
          </p>
        </div>
        <Badge variant={isEmailVerified ? 'success' : 'warning'}>
          {isEmailVerified ? 'Verified' : 'Pending verification'}
        </Badge>
      </div>

      {feedback ? (
        <Alert variant={feedback.variant}>
          {feedback.variant === 'success' ? (
            <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
          ) : (
            <AlertCircle className="h-4 w-4" aria-hidden="true" />
          )}
          <AlertDescription>{feedback.message}</AlertDescription>
        </Alert>
      ) : null}

      <div className="space-y-3">
        {isEmailVerified ? (
          <Button className="w-full" onClick={() => router.replace(destination)}>
            Continue to your account
          </Button>
        ) : (
          <Button
            type="button"
            className="w-full"
            onClick={handleRefreshStatus}
            disabled={refreshing || resending || signingOut}
          >
            {refreshing ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                <span>Checking verification status...</span>
              </>
            ) : (
              <>
                <RefreshCw className="h-4 w-4" aria-hidden="true" />
                <span>I&apos;ve verified — refresh status</span>
              </>
            )}
          </Button>
        )}

        {!isEmailVerified ? (
          <Button
            type="button"
            variant="outline"
            className="w-full"
            onClick={handleResend}
            disabled={resending || refreshing || signingOut}
          >
            {resending ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                <span>Sending verification email...</span>
              </>
            ) : (
              'Resend verification email'
            )}
          </Button>
        ) : null}

        <Button
          type="button"
          variant="ghost"
          className="w-full"
          onClick={handleSignOut}
          disabled={signingOut || refreshing || resending}
        >
          <LogOut className="h-4 w-4" aria-hidden="true" />
          <span>{signingOut ? 'Signing out...' : 'Sign out and switch account'}</span>
        </Button>
      </div>
    </div>
  );
}
