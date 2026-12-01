'use client';

import * as React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  LogOut,
  RefreshCw,
  ShieldCheck,
} from 'lucide-react';
import { Controller, useForm } from 'react-hook-form';
import { BrandLogo } from '@/components/shared/brand-logo';
import { ThemeToggle } from '@/components/shared/theme-toggle';
import {
  Alert,
  AlertDescription,
  AlertTitle,
  Avatar,
  AvatarFallback,
  AvatarImage,
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Input,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui';
import { brandConfig } from '@/config/brand';
import { useAuth } from '@/features/auth/hooks/use-auth';
import {
  type ProfileUpdateFormValues,
  profileUpdateSchema,
  SUPPORTED_LANGUAGES,
  TARGET_BAND_OPTIONS,
} from '@/features/auth/schemas/auth.schemas';

function getInitials(name: string | null | undefined, email: string | null | undefined): string {
  const source = name?.trim() || email?.trim() || 'IP';
  const parts = source.split(/\s+/).filter(Boolean);
  if (parts.length >= 2) {
    return `${parts[0]?.[0] ?? ''}${parts[1]?.[0] ?? ''}`.toUpperCase();
  }
  return source.slice(0, 2).toUpperCase();
}

export function ProfileView() {
  const router = useRouter();
  const {
    currentUser,
    userProfile,
    profileError,
    isEmailVerified,
    updateProfileData,
    refreshUserProfile,
    signOut,
  } = useAuth();

  const [saveMessage, setSaveMessage] = React.useState<string | null>(null);
  const [saveError, setSaveError] = React.useState<string | null>(null);
  const [signingOut, setSigningOut] = React.useState(false);
  const [reloadingProfile, setReloadingProfile] = React.useState(false);

  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting, isDirty },
  } = useForm<ProfileUpdateFormValues>({
    resolver: zodResolver(profileUpdateSchema),
    defaultValues: {
      displayName: userProfile?.displayName ?? currentUser?.displayName ?? '',
      examType: userProfile?.examType ?? null,
      targetBand: userProfile?.targetBand ?? null,
      preferredLanguage: userProfile?.preferredLanguage ?? 'en',
      timezone: userProfile?.timezone ?? 'UTC',
    },
  });

  React.useEffect(() => {
    if (userProfile) {
      reset({
        displayName: userProfile.displayName,
        examType: userProfile.examType,
        targetBand: userProfile.targetBand,
        preferredLanguage: userProfile.preferredLanguage,
        timezone: userProfile.timezone,
      });
    }
  }, [userProfile, reset]);

  const onSubmit = async (values: ProfileUpdateFormValues) => {
    if (isSubmitting) return;
    setSaveError(null);
    setSaveMessage(null);
    try {
      await updateProfileData(values);
      setSaveMessage('Your profile preferences have been saved.');
    } catch (error) {
      setSaveError(
        error instanceof Error
          ? 'Could not save your profile changes. Please try again.'
          : 'Profile update failed.'
      );
    }
  };

  const handleReloadProfile = async () => {
    if (reloadingProfile) return;
    setReloadingProfile(true);
    setSaveError(null);
    try {
      await refreshUserProfile();
    } finally {
      setReloadingProfile(false);
    }
  };

  const handleSignOut = async () => {
    if (signingOut) return;
    setSigningOut(true);
    try {
      await signOut();
      router.replace('/login');
    } catch {
      setSigningOut(false);
    }
  };

  const displayName =
    userProfile?.displayName ?? currentUser?.displayName ?? 'IELTS Learner';
  const email = userProfile?.email ?? currentUser?.email ?? '';
  const photoURL = userProfile?.photoURL ?? currentUser?.photoURL ?? null;
  const roleLabel = userProfile?.role === 'admin' ? 'Administrator' : 'Student';

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <header className="border-b border-border bg-background">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
          <Link href="/" className="shrink-0">
            <BrandLogo />
          </Link>

          <nav
            aria-label="Account navigation"
            className="hidden sm:flex items-center gap-6 type-nav text-muted-foreground"
          >
            <Link
              href="/dashboard"
              className="transition-colors hover:text-foreground whitespace-nowrap shrink-0"
            >
              Dashboard
            </Link>
            <Link
              href="/learn"
              className="transition-colors hover:text-foreground whitespace-nowrap shrink-0"
            >
              Learn
            </Link>
            <Link
              href="/courses"
              className="transition-colors hover:text-foreground whitespace-nowrap shrink-0"
            >
              Courses
            </Link>
            <Link
              href="/profile"
              className="font-semibold text-foreground whitespace-nowrap shrink-0"
            >
              Profile
            </Link>
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <ThemeToggle />
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={handleSignOut}
              disabled={signingOut}
            >
              <LogOut className="h-4 w-4" aria-hidden="true" />
              <span>{signingOut ? 'Signing out...' : 'Sign out'}</span>
            </Button>
          </div>
        </div>
      </header>

      <main className="flex-1 py-8 sm:py-12">
        <div className="mx-auto max-w-3xl space-y-6 px-4 sm:px-6 lg:px-8">
          <div className="space-y-1">
            <h1 className="type-page-title text-foreground">Learner Profile</h1>
            <p className="type-body text-foreground-secondary">
              Manage your account identity and IELTS study preferences.
            </p>
          </div>

          {profileError ? (
            <Alert variant="warning">
              <AlertCircle className="h-4 w-4" aria-hidden="true" />
              <AlertTitle>Profile sync notice</AlertTitle>
              <AlertDescription className="flex flex-wrap items-center justify-between gap-3">
                <span>{profileError}</span>
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  onClick={handleReloadProfile}
                  disabled={reloadingProfile}
                >
                  <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{reloadingProfile ? 'Refreshing...' : 'Retry'}</span>
                </Button>
              </AlertDescription>
            </Alert>
          ) : null}

          <Card>
            <CardContent className="flex flex-col gap-5 p-6 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-4">
                <Avatar className="h-14 w-14">
                  {photoURL ? (
                    <AvatarImage
                      src={photoURL}
                      alt={displayName}
                      referrerPolicy="no-referrer"
                    />
                  ) : null}
                  <AvatarFallback className="text-sm font-semibold">
                    {getInitials(displayName, email)}
                  </AvatarFallback>
                </Avatar>
                <div className="space-y-1">
                  <h2 className="type-card-title text-foreground">{displayName}</h2>
                  <p className="text-sm text-foreground-secondary break-all">{email}</p>
                  <div className="flex flex-wrap items-center gap-2 pt-0.5 text-xs text-muted-foreground">
                    <span>Role: {roleLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span>
                      {userProfile?.onboardingCompleted
                        ? 'Study preferences set'
                        : 'Study preferences incomplete'}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <Badge variant={isEmailVerified ? 'success' : 'warning'}>
                  <ShieldCheck className="mr-1 h-3.5 w-3.5" aria-hidden="true" />
                  {isEmailVerified ? 'Email verified' : 'Email unverified'}
                </Badge>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="type-section-title">Study & Account Preferences</CardTitle>
              <CardDescription>
                Role and verification status are managed by authentication and server rules.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-5">
              {saveError ? (
                <Alert variant="destructive">
                  <AlertCircle className="h-4 w-4" aria-hidden="true" />
                  <AlertDescription>{saveError}</AlertDescription>
                </Alert>
              ) : null}

              {saveMessage ? (
                <Alert variant="success">
                  <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                  <AlertDescription>{saveMessage}</AlertDescription>
                </Alert>
              ) : null}

              <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="space-y-1.5 sm:col-span-2">
                    <label
                      htmlFor="profile-display-name"
                      className="type-label block text-foreground"
                    >
                      Display name
                    </label>
                    <Input
                      id="profile-display-name"
                      type="text"
                      disabled={isSubmitting}
                      aria-invalid={Boolean(errors.displayName)}
                      {...register('displayName')}
                    />
                    {errors.displayName ? (
                      <p className="text-xs text-destructive">
                        {errors.displayName.message}
                      </p>
                    ) : null}
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="profile-exam-type"
                      className="type-label block text-foreground"
                    >
                      IELTS exam type
                    </label>
                    <Controller
                      name="examType"
                      control={control}
                      render={({ field }) => (
                        <Select
                          value={field.value ?? 'unset'}
                          onValueChange={(val) =>
                            field.onChange(
                              val === 'academic' || val === 'general' ? val : null
                            )
                          }
                          disabled={isSubmitting}
                        >
                          <SelectTrigger id="profile-exam-type">
                            <SelectValue placeholder="Select IELTS module" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="unset">Not selected yet</SelectItem>
                            <SelectItem value="academic">IELTS Academic</SelectItem>
                            <SelectItem value="general">IELTS General Training</SelectItem>
                          </SelectContent>
                        </Select>
                      )}
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="profile-target-band"
                      className="type-label block text-foreground"
                    >
                      Target overall band
                    </label>
                    <Controller
                      name="targetBand"
                      control={control}
                      render={({ field }) => (
                        <Select
                          value={field.value !== null ? String(field.value) : 'unset'}
                          onValueChange={(val) =>
                            field.onChange(val === 'unset' ? null : Number(val))
                          }
                          disabled={isSubmitting}
                        >
                          <SelectTrigger id="profile-target-band">
                            <SelectValue placeholder="Select target band" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="unset">Not selected yet</SelectItem>
                            {TARGET_BAND_OPTIONS.map((band) => (
                              <SelectItem key={band} value={String(band)}>
                                Band {band.toFixed(1)}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      )}
                    />
                    {errors.targetBand ? (
                      <p className="text-xs text-destructive">
                        {errors.targetBand.message}
                      </p>
                    ) : null}
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="profile-language"
                      className="type-label block text-foreground"
                    >
                      Preferred interface language
                    </label>
                    <Controller
                      name="preferredLanguage"
                      control={control}
                      render={({ field }) => (
                        <Select
                          value={field.value}
                          onValueChange={field.onChange}
                          disabled={isSubmitting}
                        >
                          <SelectTrigger id="profile-language">
                            <SelectValue placeholder="Select language" />
                          </SelectTrigger>
                          <SelectContent>
                            {SUPPORTED_LANGUAGES.map((lang) => (
                              <SelectItem key={lang.value} value={lang.value}>
                                {lang.label}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      )}
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="profile-timezone"
                      className="type-label block text-foreground"
                    >
                      Timezone
                    </label>
                    <Input
                      id="profile-timezone"
                      type="text"
                      disabled={isSubmitting}
                      aria-invalid={Boolean(errors.timezone)}
                      {...register('timezone')}
                    />
                    {errors.timezone ? (
                      <p className="text-xs text-destructive">{errors.timezone.message}</p>
                    ) : null}
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
                  <p className="text-xs text-muted-foreground">
                    Changes update your Firestore learner profile immediately.
                  </p>
                  <Button type="submit" disabled={isSubmitting || !isDirty}>
                    {isSubmitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                        <span>Saving changes...</span>
                      </>
                    ) : (
                      'Save changes'
                    )}
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      </main>

      <footer className="border-t border-border py-5 text-center text-xs text-muted-foreground">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          {brandConfig.name} · {brandConfig.disclaimer}
        </div>
      </footer>
    </div>
  );
}
