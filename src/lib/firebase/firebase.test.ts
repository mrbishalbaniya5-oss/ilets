import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  assertFirebaseConfigured,
  buildPublicAssetPath,
  buildUserSubmissionPath,
  FirebaseConfigError,
  getAppCheckInstance,
  getCurrentUser,
  getFirebaseApp,
  getFirebaseAuthErrorMessage,
  getFirebaseClientConfig,
  getFirestoreDatabaseId,
  initFirebaseAnalytics,
  initFirebaseAppCheck,
  initializeBrowserFirebaseServices,
  isFirebaseConfigured,
  logSafeAnalyticsEvent,
  subscribeToAuthState,
  testFirestoreConnection,
} from './index';
import { stripSensitiveParams } from './analytics';

describe('Firebase configuration & SSR safety', () => {
  it('loads the provisioned ilets-b38c4 project configuration and database id', () => {
    const config = getFirebaseClientConfig();
    assert.equal(config.projectId, 'ilets-b38c4');
    assert.equal(config.authDomain, 'ilets-b38c4.firebaseapp.com');
    assert.equal(config.storageBucket, 'ilets-b38c4.firebasestorage.app');
    assert.ok(config.apiKey.length > 10);
    assert.ok(config.appId.includes('1:240272102900:web:'));
    assert.equal(isFirebaseConfigured(), true);

    const verified = assertFirebaseConfigured();
    assert.equal(verified.projectId, 'ilets-b38c4');
    assert.equal(
      getFirestoreDatabaseId(),
      'ai-studio-ieltspractice-1b22769b-fb68-411f-a50f-862df9d58ac8'
    );
  });

  it('guards browser-only APIs safely during SSR (window undefined)', async () => {
    assert.equal(typeof window, 'undefined');

    const app = getFirebaseApp();
    assert.equal(initFirebaseAppCheck(app), null);
    assert.equal(getAppCheckInstance(), null);
    assert.equal(initializeBrowserFirebaseServices(), false);
    assert.equal(getCurrentUser(), null);

    const unsubscribe = subscribeToAuthState(() => {});
    assert.equal(typeof unsubscribe, 'function');
    unsubscribe();

    assert.equal(await testFirestoreConnection(), false);
    assert.equal(await initFirebaseAnalytics(true), null);
    assert.equal(await logSafeAnalyticsEvent('page_view', { screen: 'home' }, true), false);
  });

  it('exposes typed FirebaseConfigError and friendly auth error mapping', () => {
    const err = new FirebaseConfigError('Missing key');
    assert.equal(err.name, 'FirebaseConfigError');
    assert.ok(err instanceof Error);

    assert.equal(
      getFirebaseAuthErrorMessage({ code: 'auth/invalid-credential' }),
      'Invalid email or password.'
    );
    assert.equal(
      getFirebaseAuthErrorMessage({ code: 'auth/unknown-code' }),
      'An unexpected authentication error occurred.'
    );
    assert.equal(
      getFirebaseAuthErrorMessage(new Error('Custom error message')),
      'Custom error message'
    );
  });
});

describe('Firebase Storage path builders', () => {
  it('sanitizes path traversal and invalid characters in user submission paths', () => {
    const path = buildUserSubmissionPath(
      'user-123',
      'speaking-recordings',
      '../../part2 audio?.webm'
    );
    assert.equal(
      path,
      'user-submissions/user-123/speaking-recordings/__part2_audio_.webm'
    );
    assert.equal(path.includes('..'), false);
  });

  it('builds safe public asset paths', () => {
    const path = buildPublicAssetPath(
      'listening-audio',
      'cam-mock-01',
      'section-1.mp3'
    );
    assert.equal(path, 'public-assets/listening-audio/cam-mock-01/section-1.mp3');
  });
});

describe('Firebase Analytics sanitization', () => {
  it('strips sensitive user/content keys before logging', () => {
    const sanitized = stripSensitiveParams({
      module: 'academic',
      bandTarget: 7.5,
      email: 'student@example.com',
      password: 'secret',
      essayText: 'Full essay content...',
      transcript: 'Audio transcript...',
      uid: 'u123',
    });

    assert.deepEqual(sanitized, {
      module: 'academic',
      bandTarget: 7.5,
    });
  });
});
