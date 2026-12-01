import type { Metadata } from 'next';
import Link from 'next/link';
import { AuthShell } from '@/components/auth/auth-shell';
import { RouteGuard } from '@/components/auth/route-guard';
import { ForgotPasswordForm } from '@/features/auth/components/forgot-password-form';

export const metadata: Metadata = {
  title: 'Reset password · IELTS Path',
  description: 'Request a password reset email for your IELTS Path account.',
};

export default function ForgotPasswordPage() {
  return (
    <RouteGuard>
      <AuthShell
        title="Reset your password"
        subtitle="Enter the email address associated with your account and we will send a secure reset link."
        asideHeading="Account recovery via Firebase Authentication"
        asideSummary="Password reset links expire automatically and never expose account existence to unauthorized requests."
        footer={
          <p className="text-center sm:text-left">
            Remembered your password?{' '}
            <Link
              href="/login"
              className="font-semibold text-primary underline-offset-4 hover:underline"
            >
              Back to sign in
            </Link>
          </p>
        }
      >
        <ForgotPasswordForm />
      </AuthShell>
    </RouteGuard>
  );
}
