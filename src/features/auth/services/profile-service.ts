import {
  doc,
  getDoc,
  runTransaction,
  serverTimestamp,
  type Timestamp,
  updateDoc,
} from 'firebase/firestore';
import type { User } from 'firebase/auth';
import {
  getFirebaseFirestore,
  handleFirestoreError,
  OperationType,
} from '@/lib/firebase';
import { profileUpdateSchema } from '../schemas/auth.schemas';
import type {
  ProfileExamType,
  UpdateUserProfileInput,
  UserProfile,
} from '../types/auth.types';

const USERS_COLLECTION = 'users';

export function resolveClientTimezone(): string {
  try {
    const resolved = Intl.DateTimeFormat().resolvedOptions().timeZone;
    return resolved && resolved.length <= 64 ? resolved : 'UTC';
  } catch {
    return 'UTC';
  }
}

export interface NewProfileSeedInput {
  uid: string;
  email: string;
  displayName?: string | null;
  photoURL?: string | null;
  emailVerified: boolean;
  timezone?: string;
}

/**
 * Pure payload builder for newly registered students.
 * Role is strictly pinned to 'student' regardless of any external input.
 */
export function buildNewStudentProfilePayload(
  seed: NewProfileSeedInput
): Omit<UserProfile, 'createdAt' | 'updatedAt'> & {
  createdAt: ReturnType<typeof serverTimestamp>;
  updatedAt: ReturnType<typeof serverTimestamp>;
} {
  const fallbackName = seed.email.includes('@')
    ? (seed.email.split('@')[0] ?? 'Student')
    : 'Student';
  const cleanName = (seed.displayName?.trim() || fallbackName).slice(0, 100);

  return {
    uid: seed.uid,
    displayName: cleanName,
    email: seed.email.trim(),
    photoURL: seed.photoURL ?? null,
    role: 'student',
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
    emailVerified: Boolean(seed.emailVerified),
    onboardingCompleted: false,
    targetBand: null,
    examType: null,
    preferredLanguage: 'en',
    timezone: (seed.timezone?.trim() || 'UTC').slice(0, 64),
  };
}

/**
 * Pure payload builder for client-initiated profile edits.
 * Strictly validates inputs and omits uid, role, email, and createdAt.
 */
export function buildProfileUpdatePayload(
  input: UpdateUserProfileInput,
  emailVerifiedFromAuth: boolean
): {
  displayName: string;
  examType: ProfileExamType | null;
  targetBand: number | null;
  preferredLanguage: string;
  timezone: string;
  emailVerified: boolean;
  onboardingCompleted: boolean;
  updatedAt: ReturnType<typeof serverTimestamp>;
} {
  const validated = profileUpdateSchema.parse(input);
  const onboardingCompleted = Boolean(
    validated.examType !== null && validated.targetBand !== null
  );

  return {
    displayName: validated.displayName,
    examType: validated.examType,
    targetBand: validated.targetBand,
    preferredLanguage: validated.preferredLanguage,
    timezone: validated.timezone,
    emailVerified: Boolean(emailVerifiedFromAuth),
    onboardingCompleted,
    updatedAt: serverTimestamp(),
  };
}

function normalizeUserProfile(
  uid: string,
  raw: Record<string, unknown>
): UserProfile {
  const examType =
    raw.examType === 'academic' || raw.examType === 'general'
      ? raw.examType
      : null;

  return {
    uid: typeof raw.uid === 'string' ? raw.uid : uid,
    displayName: typeof raw.displayName === 'string' ? raw.displayName : 'Student',
    email: typeof raw.email === 'string' ? raw.email : '',
    photoURL: typeof raw.photoURL === 'string' ? raw.photoURL : null,
    role: raw.role === 'admin' ? 'admin' : 'student',
    createdAt: (raw.createdAt as Timestamp | undefined) ?? null,
    updatedAt: (raw.updatedAt as Timestamp | undefined) ?? null,
    emailVerified: Boolean(raw.emailVerified),
    onboardingCompleted: Boolean(raw.onboardingCompleted),
    targetBand: typeof raw.targetBand === 'number' ? raw.targetBand : null,
    examType,
    preferredLanguage:
      typeof raw.preferredLanguage === 'string' ? raw.preferredLanguage : 'en',
    timezone: typeof raw.timezone === 'string' ? raw.timezone : 'UTC',
  };
}

export async function getUserProfile(uid: string): Promise<UserProfile | null> {
  const path = `${USERS_COLLECTION}/${uid}`;
  try {
    const db = getFirebaseFirestore();
    const snapshot = await getDoc(doc(db, USERS_COLLECTION, uid));
    if (!snapshot.exists()) {
      return null;
    }
    return normalizeUserProfile(uid, snapshot.data());
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }
}

export async function ensureUserProfile(
  user: User,
  overrides?: { displayName?: string }
): Promise<UserProfile> {
  const path = `${USERS_COLLECTION}/${user.uid}`;
  try {
    const db = getFirebaseFirestore();
    const userRef = doc(db, USERS_COLLECTION, user.uid);

    await runTransaction(db, async (tx) => {
      const existingSnap = await tx.get(userRef);
      if (!existingSnap.exists()) {
        const payload = buildNewStudentProfilePayload({
          uid: user.uid,
          email: user.email ?? '',
          displayName: overrides?.displayName ?? user.displayName,
          photoURL: user.photoURL,
          emailVerified: user.emailVerified,
          timezone: resolveClientTimezone(),
        });
        tx.set(userRef, payload);
        return;
      }

      const data = existingSnap.data();
      if (user.emailVerified && data.emailVerified !== true) {
        tx.update(userRef, {
          emailVerified: true,
          updatedAt: serverTimestamp(),
        });
      }
    });

    const latest = await getDoc(userRef);
    if (!latest.exists()) {
      throw new Error('User profile could not be loaded after initialization.');
    }
    return normalizeUserProfile(user.uid, latest.data());
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function updateUserProfile(
  uid: string,
  input: UpdateUserProfileInput,
  emailVerifiedFromAuth: boolean
): Promise<UserProfile> {
  const path = `${USERS_COLLECTION}/${uid}`;
  try {
    const db = getFirebaseFirestore();
    const userRef = doc(db, USERS_COLLECTION, uid);
    const payload = buildProfileUpdatePayload(input, emailVerifiedFromAuth);

    await updateDoc(userRef, payload);

    const refreshed = await getDoc(userRef);
    if (!refreshed.exists()) {
      throw new Error('User profile does not exist.');
    }
    return normalizeUserProfile(uid, refreshed.data());
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}
