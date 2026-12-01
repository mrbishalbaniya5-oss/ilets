import appletConfig from '../../../firebase-applet-config.json';

export interface FirebaseClientConfig {
  apiKey: string;
  authDomain: string;
  projectId: string;
  storageBucket: string;
  messagingSenderId: string;
  appId: string;
  measurementId?: string;
}

export class FirebaseConfigError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'FirebaseConfigError';
  }
}

interface AppletJsonConfig {
  projectId?: string;
  appId?: string;
  apiKey?: string;
  authDomain?: string;
  firestoreDatabaseId?: string;
  storageBucket?: string;
  messagingSenderId?: string;
  measurementId?: string;
  recaptchaSiteKey?: string;
}

const rawAppletConfig = appletConfig as AppletJsonConfig;

function readEnvOrFallback(envVal: string | undefined, fallbackVal: string | undefined): string {
  const trimmedEnv = envVal?.trim();
  if (trimmedEnv) {
    return trimmedEnv;
  }
  return fallbackVal?.trim() ?? '';
}

export function getFirebaseClientConfig(): FirebaseClientConfig {
  const apiKey = readEnvOrFallback(
    process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
    rawAppletConfig.apiKey
  );
  const authDomain = readEnvOrFallback(
    process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
    rawAppletConfig.authDomain
  );
  const projectId = readEnvOrFallback(
    process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
    rawAppletConfig.projectId
  );
  const storageBucket = readEnvOrFallback(
    process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
    rawAppletConfig.storageBucket
  );
  const messagingSenderId = readEnvOrFallback(
    process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
    rawAppletConfig.messagingSenderId
  );
  const appId = readEnvOrFallback(
    process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
    rawAppletConfig.appId
  );
  const measurementId = readEnvOrFallback(
    process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID,
    rawAppletConfig.measurementId
  );

  return {
    apiKey,
    authDomain,
    projectId,
    storageBucket,
    messagingSenderId,
    appId,
    ...(measurementId ? { measurementId } : {}),
  };
}

export function isFirebaseConfigured(): boolean {
  const cfg = getFirebaseClientConfig();
  return Boolean(cfg.apiKey && cfg.authDomain && cfg.projectId && cfg.appId);
}

export function assertFirebaseConfigured(): FirebaseClientConfig {
  const cfg = getFirebaseClientConfig();
  const missing: string[] = [];

  if (!cfg.apiKey) missing.push('NEXT_PUBLIC_FIREBASE_API_KEY');
  if (!cfg.authDomain) missing.push('NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN');
  if (!cfg.projectId) missing.push('NEXT_PUBLIC_FIREBASE_PROJECT_ID');
  if (!cfg.appId) missing.push('NEXT_PUBLIC_FIREBASE_APP_ID');

  if (missing.length > 0) {
    throw new FirebaseConfigError(
      `Missing required Firebase configuration: ${missing.join(', ')}. Configure .env.local or firebase-applet-config.json.`
    );
  }

  return cfg;
}

export function getFirestoreDatabaseId(): string | undefined {
  const dbId = readEnvOrFallback(
    process.env.NEXT_PUBLIC_FIREBASE_DATABASE_ID,
    rawAppletConfig.firestoreDatabaseId
  );
  return dbId || undefined;
}

export function getAppCheckSiteKey(): string | undefined {
  const siteKey = readEnvOrFallback(
    process.env.NEXT_PUBLIC_FIREBASE_APP_CHECK_SITE_KEY,
    rawAppletConfig.recaptchaSiteKey
  );
  return siteKey || undefined;
}
