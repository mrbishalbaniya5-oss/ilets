import type { UserRole } from '../types/auth.types';

export const PUBLIC_ROUTES = [
  '/',
  '/login',
  '/register',
  '/forgot-password',
  '/verify-email',
  '/about',
  '/pricing',
  '/contact',
  '/courses',
] as const;

export const GUEST_AUTH_ROUTES = [
  '/login',
  '/register',
  '/forgot-password',
] as const;

export const STUDENT_PROTECTED_ROUTES = [
  '/dashboard',
  '/learn',
  '/practice',
  '/reading',
  '/listening',
  '/writing',
  '/speaking',
  '/vocabulary',
  '/grammar',
  '/mock-tests',
  '/progress',
  '/profile',
  '/settings',
] as const;

export const ADMIN_PROTECTED_ROUTES = [
  '/admin',
  '/admin/users',
  '/admin/content',
  '/admin/questions',
  '/admin/tests',
  '/admin/analytics',
] as const;

export type RouteAccessDecision =
  | { action: 'loading' }
  | { action: 'allow' }
  | { action: 'redirect'; destination: string }
  | { action: 'forbidden'; reason: 'admin_required' };

export function matchesRoutePrefix(pathname: string, prefixes: readonly string[]): boolean {
  return prefixes.some((prefix) => {
    if (prefix === '/') {
      return pathname === '/';
    }
    return pathname === prefix || pathname.startsWith(`${prefix}/`);
  });
}

export function isStudentProtectedRoute(pathname: string): boolean {
  return matchesRoutePrefix(pathname, STUDENT_PROTECTED_ROUTES);
}

export function isAdminProtectedRoute(pathname: string): boolean {
  return matchesRoutePrefix(pathname, ADMIN_PROTECTED_ROUTES);
}

export function isGuestAuthRoute(pathname: string): boolean {
  return matchesRoutePrefix(pathname, GUEST_AUTH_ROUTES);
}

export function sanitizeRedirectPath(
  nextPath: string | null | undefined,
  fallback = '/profile'
): string {
  if (!nextPath) {
    return fallback;
  }
  const trimmed = nextPath.trim();
  if (!trimmed.startsWith('/') || trimmed.startsWith('//') || trimmed.includes('\\')) {
    return fallback;
  }
  const pathOnly = trimmed.split('?')[0] ?? trimmed;
  if (isGuestAuthRoute(pathOnly) || pathOnly === '/verify-email') {
    return fallback;
  }
  return trimmed;
}

export interface RouteAccessInput {
  pathname: string;
  loading: boolean;
  isAuthenticated: boolean;
  isEmailVerified: boolean;
  role: UserRole | null;
  nextParam?: string | null;
}

export function evaluateRouteAccess({
  pathname,
  loading,
  isAuthenticated,
  isEmailVerified,
  role,
  nextParam,
}: RouteAccessInput): RouteAccessDecision {
  if (loading) {
    return { action: 'loading' };
  }

  const adminRoute = isAdminProtectedRoute(pathname);
  const studentRoute = isStudentProtectedRoute(pathname);
  const guestRoute = isGuestAuthRoute(pathname);

  if (guestRoute) {
    if (!isAuthenticated) {
      return { action: 'allow' };
    }
    if (!isEmailVerified) {
      return { action: 'redirect', destination: '/verify-email' };
    }
    return {
      action: 'redirect',
      destination: sanitizeRedirectPath(nextParam, '/profile'),
    };
  }

  if (pathname === '/verify-email') {
    if (!isAuthenticated) {
      return { action: 'allow' };
    }
    if (isEmailVerified) {
      return {
        action: 'redirect',
        destination: sanitizeRedirectPath(nextParam, '/profile'),
      };
    }
    return { action: 'allow' };
  }

  if (studentRoute) {
    if (!isAuthenticated) {
      const encodedNext = encodeURIComponent(pathname);
      return { action: 'redirect', destination: `/login?next=${encodedNext}` };
    }
    if (!isEmailVerified) {
      const encodedNext = encodeURIComponent(pathname);
      return { action: 'redirect', destination: `/verify-email?next=${encodedNext}` };
    }
    return { action: 'allow' };
  }

  if (adminRoute) {
    if (!isAuthenticated) {
      const encodedNext = encodeURIComponent(pathname);
      return { action: 'redirect', destination: `/login?next=${encodedNext}` };
    }
    if (!isEmailVerified) {
      const encodedNext = encodeURIComponent(pathname);
      return { action: 'redirect', destination: `/verify-email?next=${encodedNext}` };
    }
    if (role !== 'admin') {
      return { action: 'forbidden', reason: 'admin_required' };
    }
    return { action: 'allow' };
  }

  return { action: 'allow' };
}
