'use client';

import { useEffect } from 'react';
import {
  initializeBrowserFirebaseServices,
  testFirestoreConnection,
} from '@/lib/firebase';

/**
 * Silent client-side bootstrap that initializes browser-only Firebase services
 * (App Check when configured) and runs the startup Firestore connectivity probe.
 * Renders nothing so it never alters UI layout or adds telemetry chrome.
 */
export function FirebaseBootstrap() {
  useEffect(() => {
    const initialized = initializeBrowserFirebaseServices();
    if (!initialized) {
      return;
    }
    void testFirestoreConnection();
  }, []);

  return null;
}
