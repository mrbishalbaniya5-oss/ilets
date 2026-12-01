'use client';

import * as React from 'react';
import Link from 'next/link';
import { zodResolver } from '@hookform/resolvers/zod';
import { AlertCircle, Loader2 } from 'lucide-react';
import { Controller, useForm, useWatch } from 'react-hook-form';
import { GoogleAuthButton } from '@/components/auth/google-auth-button';
import { PasswordInput } from '@/components/auth/password-input';
import {
  Alert,
  AlertDescription,
  Button,
  Checkbox,
  Input,
} from '@/components/ui';
import { useAuth } from '@/features/auth/hooks/use-auth';
import {
  type LoginFormValues,
  loginSchema,
} from '@/features/auth/schemas/auth.schemas';
import { getFirebaseAuthErrorMessage } from '@/lib/firebase';

export function LoginForm() {
  const { signIn, signInWithGoogle } = useAuth();
  const [serverError, setServerError] = React.useState<string | null>(null);
  const [googleLoading, setGoogleLoading] = React.useState(false);

  const {
    register,
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: '',
      password: '',
      rememberMe: true,
    },
  });

  const rememberMe = useWatch({ control, name: 'rememberMe', defaultValue: true });
  const busy = isSubmitting || googleLoading;

  const onSubmit = async (values: LoginFormValues) => {
    if (busy) return;
    setServerError(null);
    try {
      await signIn({
        email: values.email,
        password: values.password,
        rememberMe: values.rememberMe,
      });
    } catch (error) {
      setServerError(getFirebaseAuthErrorMessage(error));
    }
  };

  const handleGoogleSignIn = async () => {
    if (busy) return;
    setServerError(null);
    setGoogleLoading(true);
    try {
      await signInWithGoogle(rememberMe);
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
        label="Continue with Google"
        loading={googleLoading}
        disabled={isSubmitting}
        onClick={handleGoogleSignIn}
      />

      <div className="relative flex items-center py-1" aria-hidden="true">
        <div className="flex-1 border-t border-border" />
        <span className="px-3 text-xs text-muted-foreground">or sign in with email</span>
        <div className="flex-1 border-t border-border" />
      </div>

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
        <div className="space-y-1.5">
          <label htmlFor="login-email" className="type-label block text-foreground">
            Email address
          </label>
          <Input
            id="login-email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            disabled={busy}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'login-email-error' : undefined}
            {...register('email')}
          />
          {errors.email ? (
            <p id="login-email-error" className="text-xs text-destructive">
              {errors.email.message}
            </p>
          ) : null}
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="login-password" className="type-label text-foreground">
              Password
            </label>
            <Link
              href="/forgot-password"
              className="text-xs font-medium text-primary underline-offset-4 hover:underline"
            >
              Forgot password?
            </Link>
          </div>
          <PasswordInput
            id="login-password"
            autoComplete="current-password"
            placeholder="Enter your password"
            disabled={busy}
            aria-invalid={Boolean(errors.password)}
            aria-describedby={errors.password ? 'login-password-error' : undefined}
            {...register('password')}
          />
          {errors.password ? (
            <p id="login-password-error" className="text-xs text-destructive">
              {errors.password.message}
            </p>
          ) : null}
        </div>

        <div className="flex items-center gap-2.5">
          <Controller
            name="rememberMe"
            control={control}
            render={({ field }) => (
              <Checkbox
                id="login-remember"
                checked={field.value}
                onCheckedChange={(checked) => field.onChange(checked === true)}
                disabled={busy}
              />
            )}
          />
          <label
            htmlFor="login-remember"
            className="text-sm text-foreground-secondary cursor-pointer select-none"
          >
            Keep me signed in on this device
          </label>
        </div>

        <Button type="submit" className="w-full" disabled={busy}>
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              <span>Signing in...</span>
            </>
          ) : (
            'Sign in'
          )}
        </Button>
      </form>
    </div>
  );
}
