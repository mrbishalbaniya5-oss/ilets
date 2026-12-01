'use client';

import * as React from 'react';
import type { User } from 'firebase/auth';
import {
  consumeGoogleRedirectResult,
  getFirebaseAuthErrorMessage,
  isFirebaseConfigured,
  registerWithEmail,
  reloadAuthenticatedUser,
  resendVerificationEmail,
  sendPasswordReset,
  signInWithEmail,
  signInWithGoogle as firebaseSignInWithGoogle,
  signOutUser,
  subscribeToAuthState,
  type GoogleSignInOutcome,
} from '@/lib/firebase';
import {
  ensureUserProfile,
  getUserProfile,
  updateUserProfile,
} from '@/features/auth/services/profile-service';
import type {
  AuthContextValue,
  SignInParams,
  SignUpParams,
  UpdateUserProfileInput,
  UserProfile,
} from '@/features/auth/types/auth.types';

export const AuthContext = React.createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [currentUser, setCurrentUser] = React.useState<User | null>(null);
  const [userProfile, setUserProfile] = React.useState<UserProfile | null>(null);
  const [profileError, setProfileError] = React.useState<string | null>(null);
  const [loading, setLoading] = React.useState<boolean>(() => isFirebaseConfigured());
  const pendingDisplayNameRef = React.useRef<string | undefined>(undefined);

  const syncProfileForUser = React.useCallback(
    async (user: User, displayNameOverride?: string): Promise<UserProfile | null> => {
      try {
        setProfileError(null);
        const profile = await ensureUserProfile(
          user,
          displayNameOverride ? { displayName: displayNameOverride } : undefined
        );
        setUserProfile(profile);
        return profile;
      } catch (error) {
        const message =
          error instanceof Error
            ? 'Unable to load your learner profile right now.'
            : 'Unable to load your learner profile.';
        console.error('Failed to sync user profile:', error);
        setProfileError(message);
        return null;
      }
    },
    []
  );

  React.useEffect(() => {
    if (!isFirebaseConfigured()) {
      return;
    }

    let isActive = true;

    void consumeGoogleRedirectResult().catch((error) => {
      console.error('Google redirect completion error:', getFirebaseAuthErrorMessage(error));
    });

    const unsubscribe = subscribeToAuthState(
      async (user) => {
        if (!isActive) return;

        setCurrentUser(user);
        if (!user) {
          setUserProfile(null);
          setProfileError(null);
          setLoading(false);
          return;
        }

        const pendingName = pendingDisplayNameRef.current;
        pendingDisplayNameRef.current = undefined;
        await syncProfileForUser(user, pendingName);
        if (isActive) {
          setLoading(false);
        }
      },
      (error) => {
        if (!isActive) return;
        console.error('Firebase Auth state listener error:', error);
        setCurrentUser(null);
        setUserProfile(null);
        setLoading(false);
      }
    );

    return () => {
      isActive = false;
      unsubscribe();
    };
  }, [syncProfileForUser]);

  const signIn = React.useCallback(
    async ({ email, password, rememberMe = true }: SignInParams): Promise<void> => {
      const credential = await signInWithEmail(email, password, rememberMe);
      setCurrentUser(credential.user);
      await syncProfileForUser(credential.user);
    },
    [syncProfileForUser]
  );

  const signUp = React.useCallback(
    async ({ displayName, email, password }: SignUpParams): Promise<void> => {
      pendingDisplayNameRef.current = displayName.trim();
      const credential = await registerWithEmail(email, password, displayName);
      setCurrentUser(credential.user);
      await syncProfileForUser(credential.user, displayName.trim());
    },
    [syncProfileForUser]
  );

  const signInWithGoogle = React.useCallback(
    async (rememberMe = true): Promise<GoogleSignInOutcome> => {
      const outcome = await firebaseSignInWithGoogle(rememberMe);
      if (outcome.status === 'signed_in') {
        setCurrentUser(outcome.credential.user);
        await syncProfileForUser(outcome.credential.user);
      }
      return outcome;
    },
    [syncProfileForUser]
  );

  const signOut = React.useCallback(async (): Promise<void> => {
    await signOutUser();
    setCurrentUser(null);
    setUserProfile(null);
    setProfileError(null);
  }, []);

  const resetPassword = React.useCallback(async (email: string): Promise<void> => {
    await sendPasswordReset(email);
  }, []);

  const resendVerification = React.useCallback(async (): Promise<void> => {
    await resendVerificationEmail();
  }, []);

  const refreshUserProfile = React.useCallback(async (): Promise<UserProfile | null> => {
    const refreshedUser = await reloadAuthenticatedUser();
    setCurrentUser(refreshedUser);
    if (!refreshedUser) {
      setUserProfile(null);
      return null;
    }

    const existing = await getUserProfile(refreshedUser.uid).catch(() => null);
    if (!existing) {
      return syncProfileForUser(refreshedUser);
    }

    if (refreshedUser.emailVerified && !existing.emailVerified) {
      return syncProfileForUser(refreshedUser);
    }

    setUserProfile(existing);
    return existing;
  }, [syncProfileForUser]);

  const updateProfileData = React.useCallback(
    async (input: UpdateUserProfileInput): Promise<UserProfile> => {
      if (!currentUser) {
        throw new Error('You must be signed in to update your profile.');
      }
      const updated = await updateUserProfile(
        currentUser.uid,
        input,
        currentUser.emailVerified
      );
      setUserProfile(updated);
      setProfileError(null);
      return updated;
    },
    [currentUser]
  );

  const value = React.useMemo<AuthContextValue>(
    () => ({
      currentUser,
      userProfile,
      profileError,
      loading,
      isAuthenticated: Boolean(currentUser),
      isEmailVerified: Boolean(currentUser?.emailVerified),
      signIn,
      signUp,
      signInWithGoogle,
      signOut,
      resetPassword,
      resendVerification,
      refreshUserProfile,
      updateProfileData,
    }),
    [
      currentUser,
      userProfile,
      profileError,
      loading,
      signIn,
      signUp,
      signInWithGoogle,
      signOut,
      resetPassword,
      resendVerification,
      refreshUserProfile,
      updateProfileData,
    ]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
