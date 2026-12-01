import {
  type Auth,
  browserLocalPersistence,
  browserSessionPersistence,
  createUserWithEmailAndPassword,
  getRedirectResult,
  GoogleAuthProvider,
  onIdTokenChanged,
  sendEmailVerification,
  sendPasswordResetEmail,
  setPersistence,
  signInWithEmailAndPassword,
  signInWithPopup,
  signInWithRedirect,
  signOut,
  type Unsubscribe,
  updateProfile,
  type User,
  type UserCredential,
} from 'firebase/auth';
import { getFirebaseAuth } from './client';

export interface FirebaseAuthErrorShape {
  code?: string;
  message?: string;
}

export type GoogleSignInOutcome =
  | { status: 'signed_in'; credential: UserCredential }
  | { status: 'redirect_started' };

const AUTH_ERROR_MESSAGES: Record<string, string> = {
  'auth/invalid-email': 'Please enter a valid email address.',
  'auth/user-disabled': 'This account has been disabled. Contact support.',
  'auth/user-not-found': 'No account matches those credentials.',
  'auth/wrong-password': 'Incorrect email or password.',
  'auth/invalid-credential': 'Invalid email or password.',
  'auth/email-already-in-use': 'An account with this email already exists.',
  'auth/weak-password': 'Choose a stronger password (at least 8 characters with mixed character types).',
  'auth/too-many-requests': 'Too many attempts. Please wait a moment and try again.',
  'auth/popup-closed-by-user': 'Google sign-in was cancelled before completing.',
  'auth/cancelled-popup-request': 'Another sign-in attempt interrupted the popup. Please try again.',
  'auth/popup-blocked': 'Sign-in popup was blocked by your browser.',
  'auth/account-exists-with-different-credential':
    'An account already exists with this email using a different sign-in method. Sign in with your original method first.',
  'auth/credential-already-in-use': 'This Google account is already linked to another user.',
  'auth/operation-not-allowed':
    'This sign-in provider is not enabled yet in Firebase Console. Contact the administrator.',
  'auth/unauthorized-domain':
    'This domain is not authorized for Google Sign-In in Firebase Console.',
  'auth/network-request-failed': 'Network error. Check your connection and retry.',
  'auth/requires-recent-login': 'Please sign in again to complete this security-sensitive action.',
};

export function getFirebaseAuthErrorCode(error: unknown): string | null {
  if (typeof error === 'object' && error !== null && 'code' in error) {
    return String((error as FirebaseAuthErrorShape).code ?? '');
  }
  return null;
}

export function getFirebaseAuthErrorMessage(error: unknown): string {
  const code = getFirebaseAuthErrorCode(error);
  if (code && code in AUTH_ERROR_MESSAGES) {
    return AUTH_ERROR_MESSAGES[code] ?? 'Authentication failed.';
  }
  if (error instanceof Error && error.message) {
    return error.message;
  }
  return 'An unexpected authentication error occurred.';
}

function requireBrowserAuth(): Auth {
  if (typeof window === 'undefined') {
    throw new Error('Firebase Auth actions can only execute in the browser.');
  }
  return getFirebaseAuth();
}

function buildGoogleProvider(): GoogleAuthProvider {
  const provider = new GoogleAuthProvider();
  provider.setCustomParameters({ prompt: 'select_account' });
  return provider;
}

export async function setAuthSessionPersistence(rememberSession: boolean): Promise<void> {
  const authInstance = requireBrowserAuth();
  await setPersistence(
    authInstance,
    rememberSession ? browserLocalPersistence : browserSessionPersistence
  );
}

export async function signInWithEmail(
  email: string,
  password: string,
  rememberSession = true
): Promise<UserCredential> {
  const authInstance = requireBrowserAuth();
  await setAuthSessionPersistence(rememberSession);
  return signInWithEmailAndPassword(authInstance, email.trim(), password);
}

export async function registerWithEmail(
  email: string,
  password: string,
  displayName?: string
): Promise<UserCredential> {
  const authInstance = requireBrowserAuth();
  const credential = await createUserWithEmailAndPassword(
    authInstance,
    email.trim(),
    password
  );
  if (displayName?.trim()) {
    await updateProfile(credential.user, { displayName: displayName.trim() });
  }
  await sendEmailVerification(credential.user);
  return credential;
}

export async function signInWithGooglePopup(): Promise<UserCredential> {
  const authInstance = requireBrowserAuth();
  return signInWithPopup(authInstance, buildGoogleProvider());
}

export async function signInWithGoogle(
  rememberSession = true
): Promise<GoogleSignInOutcome> {
  const authInstance = requireBrowserAuth();
  await setAuthSessionPersistence(rememberSession);
  const provider = buildGoogleProvider();

  try {
    const credential = await signInWithPopup(authInstance, provider);
    return { status: 'signed_in', credential };
  } catch (error) {
    const code = getFirebaseAuthErrorCode(error);
    if (
      code === 'auth/popup-blocked' ||
      code === 'auth/operation-not-supported-in-this-browser'
    ) {
      await signInWithRedirect(authInstance, provider);
      return { status: 'redirect_started' };
    }
    throw error;
  }
}

export async function consumeGoogleRedirectResult(): Promise<UserCredential | null> {
  if (typeof window === 'undefined') {
    return null;
  }
  const authInstance = getFirebaseAuth();
  return getRedirectResult(authInstance);
}

export async function resendVerificationEmail(): Promise<void> {
  const authInstance = requireBrowserAuth();
  const user = authInstance.currentUser;
  if (!user) {
    throw new Error('Sign in before requesting a verification email.');
  }
  await sendEmailVerification(user);
}

export async function reloadAuthenticatedUser(): Promise<User | null> {
  const authInstance = requireBrowserAuth();
  const user = authInstance.currentUser;
  if (!user) {
    return null;
  }
  await user.reload();
  await user.getIdToken(true);
  return authInstance.currentUser;
}

export async function signOutUser(): Promise<void> {
  const authInstance = requireBrowserAuth();
  await signOut(authInstance);
}

export async function sendPasswordReset(email: string): Promise<void> {
  const authInstance = requireBrowserAuth();
  await sendPasswordResetEmail(authInstance, email.trim());
}

export function getCurrentUser(): User | null {
  if (typeof window === 'undefined') {
    return null;
  }
  return getFirebaseAuth().currentUser;
}

export function subscribeToAuthState(
  callback: (user: User | null) => void,
  onError?: (error: Error) => void
): Unsubscribe {
  if (typeof window === 'undefined') {
    return () => {};
  }
  const authInstance = getFirebaseAuth();
  return onIdTokenChanged(authInstance, callback, onError);
}
