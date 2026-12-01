import type { Metadata } from 'next';
import Link from 'next/link';
import { AuthShell } from '@/components/auth/auth-shell';
import { RouteGuard } from '@/components/auth/route-guard';
import { LoginForm } from '@/features/auth/components/login-form';

export const metadata: Metadata = {
  title: 'Sign in · IELTS Path',
  description: 'Sign in to your IELTS Path student account.',
};

export default function LoginPage() {
  return (
    <RouteGuard>
      <AuthShell
        title="Sign in to your account"
        subtitle="Access your IELTS Path study preferences, verified learner profile, and preparation path."
        footer={
          <p className="text-center sm:text-left">
            New to IELTS Path?{' '}
            <Link
              href="/register"
              className="font-semibold text-primary underline-offset-4 hover:underline"
            >
              Create a student account
            </Link>
          </p>
        }
      >
        <LoginForm />
      </AuthShell>
    </RouteGuard>
  );
}
