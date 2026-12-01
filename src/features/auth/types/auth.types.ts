import type { Timestamp } from 'firebase/firestore';
import type { User } from 'firebase/auth';
import type { GoogleSignInOutcome } from '@/lib/firebase';

export type UserRole = 'student' | 'admin';

export type ProfileExamType = 'academic' | 'general';

export interface UserProfile {
  uid: string;
  displayName: string;
  email: string;
  photoURL: string | null;
  role: UserRole;
  createdAt: Timestamp | null;
  updatedAt: Timestamp | null;
  emailVerified: boolean;
  onboardingCompleted: boolean;
  targetBand: number | null;
  examType: ProfileExamType | null;
  preferredLanguage: string;
  timezone: string;
}

export interface UpdateUserProfileInput {
  displayName: string;
  examType: ProfileExamType | null;
  targetBand: number | null;
  preferredLanguage: string;
  timezone: string;
}

export interface SignInParams {
  email: string;
  password: string;
  rememberMe?: boolean;
}

export interface SignUpParams {
  displayName: string;
  email: string;
  password: string;
}

export interface AuthContextValue {
  currentUser: User | null;
  userProfile: UserProfile | null;
  profileError: string | null;
  loading: boolean;
  isAuthenticated: boolean;
  isEmailVerified: boolean;
  signIn: (params: SignInParams) => Promise<void>;
  signUp: (params: SignUpParams) => Promise<void>;
  signInWithGoogle: (rememberMe?: boolean) => Promise<GoogleSignInOutcome>;
  signOut: () => Promise<void>;
  resetPassword: (email: string) => Promise<void>;
  resendVerification: () => Promise<void>;
  refreshUserProfile: () => Promise<UserProfile | null>;
  updateProfileData: (input: UpdateUserProfileInput) => Promise<UserProfile>;
}
