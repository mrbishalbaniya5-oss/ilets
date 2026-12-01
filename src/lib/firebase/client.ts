import { type FirebaseApp, getApp, getApps, initializeApp } from 'firebase/app';
import { type Auth, getAuth } from 'firebase/auth';
import { type Firestore, getFirestore } from 'firebase/firestore';
import { type FirebaseStorage, getStorage } from 'firebase/storage';
import { initFirebaseAppCheck } from './app-check';
import {
  assertFirebaseConfigured,
  getFirestoreDatabaseId,
  isFirebaseConfigured,
} from './config';

let cachedApp: FirebaseApp | null = null;
let cachedAuth: Auth | null = null;
let cachedDb: Firestore | null = null;
let cachedStorage: FirebaseStorage | null = null;

export function getFirebaseApp(): FirebaseApp {
  if (cachedApp) {
    return cachedApp;
  }

  const config = assertFirebaseConfigured();
  cachedApp = getApps().length > 0 ? getApp() : initializeApp(config);
  return cachedApp;
}

export function getFirebaseAuth(): Auth {
  if (cachedAuth) {
    return cachedAuth;
  }
  cachedAuth = getAuth(getFirebaseApp());
  return cachedAuth;
}

export function getFirebaseFirestore(): Firestore {
  if (cachedDb) {
    return cachedDb;
  }
  const app = getFirebaseApp();
  const databaseId = getFirestoreDatabaseId();
  cachedDb = databaseId ? getFirestore(app, databaseId) : getFirestore(app);
  return cachedDb;
}

export function getFirebaseStorage(): FirebaseStorage {
  if (cachedStorage) {
    return cachedStorage;
  }
  cachedStorage = getStorage(getFirebaseApp());
  return cachedStorage;
}

/**
 * Browser-only initialization hook for services that require window (App Check).
 * Safe to invoke during client mount; returns false during SSR or if unconfigured.
 */
export function initializeBrowserFirebaseServices(): boolean {
  if (typeof window === 'undefined' || !isFirebaseConfigured()) {
    return false;
  }
  const app = getFirebaseApp();
  initFirebaseAppCheck(app);
  return true;
}

export const firebaseApp: FirebaseApp | null = isFirebaseConfigured()
  ? getFirebaseApp()
  : null;
export const auth: Auth | null = firebaseApp ? getFirebaseAuth() : null;
export const db: Firestore | null = firebaseApp ? getFirebaseFirestore() : null;
export const storage: FirebaseStorage | null = firebaseApp
  ? getFirebaseStorage()
  : null;
