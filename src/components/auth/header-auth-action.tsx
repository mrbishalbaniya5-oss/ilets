'use client';

import Link from 'next/link';
import { Button } from '@/components/ui';
import { useAuth } from '@/features/auth/hooks/use-auth';

export function HeaderAuthAction() {
  const { loading, isAuthenticated, isEmailVerified } = useAuth();

  if (loading) {
    return (
      <Button asChild size="sm" variant="outline">
        <Link href="/login">Sign in</Link>
      </Button>
    );
  }

  if (isAuthenticated) {
    return (
      <Button asChild size="sm">
        <Link href={isEmailVerified ? '/profile' : '/verify-email'}>
          {isEmailVerified ? 'Profile' : 'Verify email'}
        </Link>
      </Button>
    );
  }

  return (
    <Button asChild size="sm">
      <Link href="/login">Sign in</Link>
    </Button>
  );
}
