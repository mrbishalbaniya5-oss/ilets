'use client';

import * as React from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { AlertCircle, Loader2 } from 'lucide-react';
import { Controller, useForm, useWatch } from 'react-hook-form';
import { GoogleAuthButton } from '@/components/auth/google-auth-button';
import { PasswordInput } from '@/components/auth/password-input';
import { PasswordStrengthMeter } from '@/components/auth/password-strength-meter';
import {
  Alert,
  AlertDescription,
  Button,
  Checkbox,
  Input,
} from '@/components/ui';
import { useAuth } from '@/features/auth/hooks/use-auth';
import {
  type RegisterFormValues,
  registerSchema,
} from '@/features/auth/schemas/auth.schemas';
import { getFirebaseAuthErrorMessage } from '@/lib/firebase';

export function RegisterForm() {
  const { signUp, signInWithGoogle } = useAuth();
  const [serverError, setServerError] = React.useState<string | null>(null);
  const [googleLoading, setGoogleLoading] = React.useState(false);

  const {
    register,
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      displayName: '',
      email: '',
      password: '',
      confirmPassword: '',
      acceptTerms: false,
    },
  });

  const passwordValue = useWatch({ control, name: 'password', defaultValue: '' });
  const busy = isSubmitting || googleLoading;

  const onSubmit = async (values: RegisterFormValues) => {
    if (busy) return;
    setServerError(null);
    try {
      await signUp({
        displayName: values.displayName,
        email: values.email,
        password: values.password,
      });
    } catch (error) {
      setServerError(getFirebaseAuthErrorMessage(error));
    }
  };

  const handleGoogleSignUp = async () => {
    if (busy) return;
    setServerError(null);
    setGoogleLoading(true);
    try {
      await signInWithGoogle(true);
    } catch (error) {
      setServerError(getFirebaseAuthErrorMessage(error));
    } finally {
      setGoogleLoading(false);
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

      <GoogleAuthButton
        label="Sign up with Google"
        loading={googleLoading}
        disabled={isSubmitting}
        onClick={handleGoogleSignUp}
      />

      <div className="relative flex items-center py-1" aria-hidden="true">
        <div className="flex-1 border-t border-border" />
        <span className="px-3 text-xs text-muted-foreground">or register with email</span>
        <div className="flex-1 border-t border-border" />
      </div>

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
        <div className="space-y-1.5">
          <label htmlFor="register-name" className="type-label block text-foreground">
            Full name
          </label>
          <Input
            id="register-name"
            type="text"
            autoComplete="name"
            placeholder="e.g. Amina Rahman"
            disabled={busy}
            aria-invalid={Boolean(errors.displayName)}
            aria-describedby={errors.displayName ? 'register-name-error' : undefined}
            {...register('displayName')}
          />
          {errors.displayName ? (
            <p id="register-name-error" className="text-xs text-destructive">
              {errors.displayName.message}
            </p>
          ) : null}
        </div>

        <div className="space-y-1.5">
          <label htmlFor="register-email" className="type-label block text-foreground">
            Email address
          </label>
          <Input
            id="register-email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            disabled={busy}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'register-email-error' : undefined}
            {...register('email')}
          />
          {errors.email ? (
            <p id="register-email-error" className="text-xs text-destructive">
              {errors.email.message}
            </p>
          ) : null}
        </div>

        <div className="space-y-1.5">
          <label htmlFor="register-password" className="type-label block text-foreground">
            Password
          </label>
          <PasswordInput
            id="register-password"
            autoComplete="new-password"
            placeholder="Create a strong password"
            disabled={busy}
            aria-invalid={Boolean(errors.password)}
            aria-describedby={errors.password ? 'register-password-error' : undefined}
            {...register('password')}
          />
          {errors.password ? (
            <p id="register-password-error" className="text-xs text-destructive">
              {errors.password.message}
            </p>
          ) : null}
          <PasswordStrengthMeter password={passwordValue} />
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="register-confirm-password"
            className="type-label block text-foreground"
          >
            Confirm password
          </label>
          <PasswordInput
            id="register-confirm-password"
            autoComplete="new-password"
            placeholder="Re-enter your password"
            disabled={busy}
            aria-invalid={Boolean(errors.confirmPassword)}
            aria-describedby={
              errors.confirmPassword ? 'register-confirm-error' : undefined
            }
            {...register('confirmPassword')}
          />
          {errors.confirmPassword ? (
            <p id="register-confirm-error" className="text-xs text-destructive">
              {errors.confirmPassword.message}
            </p>
          ) : null}
        </div>

        <div className="space-y-1.5">
          <div className="flex items-start gap-2.5">
            <Controller
              name="acceptTerms"
              control={control}
              render={({ field }) => (
                <Checkbox
                  id="register-terms"
                  checked={field.value}
                  onCheckedChange={(checked) => field.onChange(checked === true)}
                  disabled={busy}
                  className="mt-0.5"
                />
              )}
            />
            <label
              htmlFor="register-terms"
              className="text-xs leading-relaxed text-foreground-secondary cursor-pointer select-none"
            >
              I acknowledge the IELTS Path Terms of Service and Privacy Policy, and understand
              new accounts are created with standard student access.
            </label>
          </div>
          {errors.acceptTerms ? (
            <p className="text-xs text-destructive">{errors.acceptTerms.message}</p>
          ) : null}
        </div>

        <Button type="submit" className="w-full" disabled={busy}>
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              <span>Creating account...</span>
            </>
          ) : (
            'Create account'
          )}
        </Button>
      </form>
    </div>
  );
}
