import {
  type Analytics,
  getAnalytics,
  isSupported,
  logEvent,
} from 'firebase/analytics';
import { getFirebaseApp } from './client';
import { getFirebaseClientConfig, isFirebaseConfigured } from './config';

let analyticsInstance: Analytics | null = null;
let analyticsInitPromise: Promise<Analytics | null> | null = null;

const SENSITIVE_PARAM_KEYS = new Set([
  'email',
  'password',
  'token',
  'secret',
  'essay',
  'essaytext',
  'responsetext',
  'transcript',
  'recording',
  'audiourl',
  'answer',
  'uid',
]);

export type SafeAnalyticsParamValue = string | number | boolean;
export type SafeAnalyticsParams = Record<string, SafeAnalyticsParamValue>;

/**
 * Lazily initializes Firebase Analytics only in supported browser environments,
 * when measurementId is configured, and when explicit consent is granted.
 */
export async function initFirebaseAnalytics(
  hasConsent: boolean
): Promise<Analytics | null> {
  if (typeof window === 'undefined' || !hasConsent || !isFirebaseConfigured()) {
    return null;
  }

  const config = getFirebaseClientConfig();
  if (!config.measurementId) {
    return null;
  }

  if (analyticsInstance) {
    return analyticsInstance;
  }

  if (!analyticsInitPromise) {
    analyticsInitPromise = isSupported()
      .then((supported) => {
        if (!supported) {
          return null;
        }
        analyticsInstance = getAnalytics(getFirebaseApp());
        return analyticsInstance;
      })
      .catch(() => null);
  }

  return analyticsInitPromise;
}

export function stripSensitiveParams(
  params?: SafeAnalyticsParams
): SafeAnalyticsParams | undefined {
  if (!params) {
    return undefined;
  }

  const sanitized: SafeAnalyticsParams = {};
  for (const [key, value] of Object.entries(params)) {
    if (!SENSITIVE_PARAM_KEYS.has(key.toLowerCase())) {
      sanitized[key] = value;
    }
  }
  return sanitized;
}

export async function logSafeAnalyticsEvent(
  eventName: string,
  params?: SafeAnalyticsParams,
  hasConsent = false
): Promise<boolean> {
  const analytics = await initFirebaseAnalytics(hasConsent);
  if (!analytics) {
    return false;
  }

  logEvent(analytics, eventName, stripSensitiveParams(params));
  return true;
}
