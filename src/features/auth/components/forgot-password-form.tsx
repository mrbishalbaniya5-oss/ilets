'use client';

import * as React from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { AlertCircle, CheckCircle2, Loader2 } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { Alert, AlertDescription, AlertTitle, Button, Input } from '@/components/ui';
import { useAuth } from '@/features/auth/hooks/use-auth';
import {
  type ForgotPasswordFormValues,
  forgotPasswordSchema,
} from '@/features/auth/schemas/auth.schemas';
import { getFirebaseAuthErrorMessage } from '@/lib/firebase';

export function ForgotPasswordForm() {
  const { resetPassword } = useAuth();
  const [serverError, setServerError] = React.useState<string | null>(null);
  const [sentToEmail, setSentToEmail] = React.useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ForgotPasswordFormValues>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: { email: '' },
  });

  const onSubmit = async (values: ForgotPasswordFormValues) => {
    if (isSubmitting) return;
    setServerError(null);
    try {
      await resetPassword(values.email);
      setSentToEmail(values.email.trim());
    } catch (error) {
      setServerError(getFirebaseAuthErrorMessage(error));
    }
  };

  return (
    <div className="space-y-5">
      {serverError ? (
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" aria-hidden="true" />
          <AlertDescription>{serverError}</AlertDescription>
        </Alert>
      ) : null}

      {sentToEmail ? (
        <Alert variant="success">
          <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
          <AlertTitle>Reset email sent</AlertTitle>
          <AlertDescription>
            If an account exists for <span className="font-semibold">{sentToEmail}</span>, a
            password reset link has been sent. Check your inbox and spam folder.
          </AlertDescription>
        </Alert>
      ) : null}

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
        <div className="space-y-1.5">
          <label htmlFor="forgot-email" className="type-label block text-foreground">
            Account email address
          </label>
          <Input
            id="forgot-email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            disabled={isSubmitting}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'forgot-email-error' : undefined}
            {...register('email')}
          />
          {errors.email ? (
            <p id="forgot-email-error" className="text-xs text-destructive">
              {errors.email.message}
            </p>
          ) : null}
        </div>

        <Button type="submit" className="w-full" disabled={isSubmitting}>
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              <span>Sending reset link...</span>
            </>
          ) : sentToEmail ? (
            'Send reset link again'
          ) : (
            'Send password reset email'
          )}
        </Button>
      </form>
    </div>
  );
}
