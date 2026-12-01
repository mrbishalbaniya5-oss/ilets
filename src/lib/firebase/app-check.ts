import type { FirebaseApp } from 'firebase/app';
import {
  type AppCheck,
  initializeAppCheck,
  ReCaptchaEnterpriseProvider,
} from 'firebase/app-check';
import { getAppCheckSiteKey } from './config';

let appCheckInstance: AppCheck | null = null;

/**
 * Safely initializes Firebase App Check in supported browser environments
 * when a reCAPTCHA Enterprise site key is configured.
 * Skips silently in SSR or local development when unconfigured.
 */
export function initFirebaseAppCheck(app: FirebaseApp): AppCheck | null {
  if (typeof window === 'undefined') {
    return null;
  }

  if (appCheckInstance) {
    return appCheckInstance;
  }

  const siteKey = getAppCheckSiteKey();
  if (!siteKey) {
    return null;
  }

  try {
    appCheckInstance = initializeAppCheck(app, {
      provider: new ReCaptchaEnterpriseProvider(siteKey),
      isTokenAutoRefreshEnabled: true,
    });
    return appCheckInstance;
  } catch (error) {
    console.warn('Firebase App Check initialization skipped:', error);
    return null;
  }
}

export function getAppCheckInstance(): AppCheck | null {
  return appCheckInstance;
}
