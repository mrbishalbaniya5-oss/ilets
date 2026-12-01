import type { Metadata } from 'next';
import Link from 'next/link';
import { AuthShell } from '@/components/auth/auth-shell';
import { RouteGuard } from '@/components/auth/route-guard';
import { RegisterForm } from '@/features/auth/components/register-form';

export const metadata: Metadata = {
  title: 'Create account · IELTS Path',
  description: 'Register for an IELTS Path student account.',
};

export default function RegisterPage() {
  return (
    <RouteGuard>
      <AuthShell
        title="Create your student account"
        subtitle="Start with a verified account to track your IELTS Academic or General Training goals."
        asideHeading="Built for disciplined Band 6.5 to Band 8+ study"
        asideSummary="Your account starts with student access and syncs your exam module, target band, and study language securely."
        footer={
          <p className="text-center sm:text-left">
            Already have an account?{' '}
            <Link
              href="/login"
              className="font-semibold text-primary underline-offset-4 hover:underline"
            >
              Sign in here
            </Link>
          </p>
        }
      >
        <RegisterForm />
      </AuthShell>
    </RouteGuard>
  );
}
