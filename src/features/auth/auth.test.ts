import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  evaluatePasswordStrength,
  forgotPasswordSchema,
  loginSchema,
  profileUpdateSchema,
  registerSchema,
} from './schemas/auth.schemas';
import {
  buildNewStudentProfilePayload,
  buildProfileUpdatePayload,
} from './services/profile-service';
import {
  evaluateRouteAccess,
  sanitizeRedirectPath,
} from './utils/route-access';

describe('Auth form validation schemas & password strength', () => {
  it('validates login inputs cleanly', () => {
    const valid = loginSchema.safeParse({
      email: 'student@example.com',
      password: 'Password123!',
      rememberMe: true,
    });
    assert.equal(valid.success, true);

    const invalid = loginSchema.safeParse({
      email: 'not-an-email',
      password: '',
      rememberMe: false,
    });
    assert.equal(invalid.success, false);
  });

  it('enforces password match, complexity, and terms acceptance on registration', () => {
    const mismatch = registerSchema.safeParse({
      displayName: 'Amina Rahman',
      email: 'amina@example.com',
      password: 'StrongPassword1!',
      confirmPassword: 'DifferentPassword1!',
      acceptTerms: true,
    });
    assert.equal(mismatch.success, false);
    if (!mismatch.success) {
      assert.ok(
        mismatch.error.issues.some((issue) => issue.path[0] === 'confirmPassword')
      );
    }

    const noTerms = registerSchema.safeParse({
      displayName: 'Amina Rahman',
      email: 'amina@example.com',
      password: 'StrongPassword1!',
      confirmPassword: 'StrongPassword1!',
      acceptTerms: false,
    });
    assert.equal(noTerms.success, false);

    const valid = registerSchema.safeParse({
      displayName: 'Amina Rahman',
      email: 'amina@example.com',
      password: 'StrongPassword1!',
      confirmPassword: 'StrongPassword1!',
      acceptTerms: true,
    });
    assert.equal(valid.success, true);
  });

  it('validates forgot-password email and profile update band steps', () => {
    assert.equal(forgotPasswordSchema.safeParse({ email: 'bad' }).success, false);
    assert.equal(
      forgotPasswordSchema.safeParse({ email: 'learner@ielts.test' }).success,
      true
    );

    assert.equal(
      profileUpdateSchema.safeParse({
        displayName: 'Learner',
        examType: 'academic',
        targetBand: 7.3,
        preferredLanguage: 'en',
        timezone: 'UTC',
      }).success,
      false
    );

    assert.equal(
      profileUpdateSchema.safeParse({
        displayName: 'Learner',
        examType: 'general',
        targetBand: 7.5,
        preferredLanguage: 'en',
        timezone: 'Asia/Kathmandu',
      }).success,
      true
    );
  });

  it('scores password strength accurately', () => {
    assert.equal(evaluatePasswordStrength('').level, 'empty');
    assert.equal(evaluatePasswordStrength('abc').level, 'weak');
    assert.equal(evaluatePasswordStrength('abcdefgh').level, 'fair');
    assert.equal(evaluatePasswordStrength('Abcdefgh').level, 'good');
    assert.equal(evaluatePasswordStrength('Abcdefgh123!').level, 'strong');
  });
});

describe('Profile payload builders & role immutability', () => {
  it('forces student role and omits privileged mutations on profile updates', () => {
    const created = buildNewStudentProfilePayload({
      uid: 'uid_123',
      email: 'student@example.com',
      displayName: '  Tariq Ali  ',
      photoURL: null,
      emailVerified: false,
      timezone: 'Europe/London',
    });

    assert.equal(created.uid, 'uid_123');
    assert.equal(created.role, 'student');
    assert.equal(created.displayName, 'Tariq Ali');
    assert.equal(created.emailVerified, false);
    assert.equal(created.onboardingCompleted, false);

    const maliciousInput = {
      displayName: 'Tariq Ali',
      examType: 'academic' as const,
      targetBand: 8.0,
      preferredLanguage: 'en',
      timezone: 'Europe/London',
      role: 'admin',
      uid: 'someone_else',
      email: 'hacked@example.com',
    };

    const updatePayload = buildProfileUpdatePayload(maliciousInput, true);
    assert.equal('role' in updatePayload, false);
    assert.equal('uid' in updatePayload, false);
    assert.equal('email' in updatePayload, false);
    assert.equal('createdAt' in updatePayload, false);
    assert.equal(updatePayload.emailVerified, true);
    assert.equal(updatePayload.onboardingCompleted, true);
  });
});

describe('Route protection & redirect safety', () => {
  it('prevents open redirects and auth redirect loops', () => {
    assert.equal(sanitizeRedirectPath('//evil.com'), '/profile');
    assert.equal(sanitizeRedirectPath('https://evil.com'), '/profile');
    assert.equal(sanitizeRedirectPath('/login'), '/profile');
    assert.equal(sanitizeRedirectPath('/register'), '/profile');
    assert.equal(sanitizeRedirectPath('/verify-email'), '/profile');
    assert.equal(sanitizeRedirectPath('/dashboard'), '/dashboard');
  });

  it('holds rendering with loading state until auth resolves', () => {
    assert.deepEqual(
      evaluateRouteAccess({
        pathname: '/profile',
        loading: true,
        isAuthenticated: false,
        isEmailVerified: false,
        role: null,
      }),
      { action: 'loading' }
    );
  });

  it('redirects unauthenticated users away from student and admin routes', () => {
    assert.deepEqual(
      evaluateRouteAccess({
        pathname: '/profile',
        loading: false,
        isAuthenticated: false,
        isEmailVerified: false,
        role: null,
      }),
      { action: 'redirect', destination: '/login?next=%2Fprofile' }
    );

    assert.deepEqual(
      evaluateRouteAccess({
        pathname: '/learn',
        loading: false,
        isAuthenticated: false,
        isEmailVerified: false,
        role: null,
      }),
      { action: 'redirect', destination: '/login?next=%2Flearn' }
    );

    assert.deepEqual(
      evaluateRouteAccess({
        pathname: '/courses',
        loading: false,
        isAuthenticated: false,
        isEmailVerified: false,
        role: null,
      }),
      { action: 'allow' }
    );

    assert.deepEqual(
      evaluateRouteAccess({
        pathname: '/admin/users',
        loading: false,
        isAuthenticated: false,
        isEmailVerified: false,
        role: null,
      }),
      { action: 'redirect', destination: '/login?next=%2Fadmin%2Fusers' }
    );
  });

  it('routes authenticated users cleanly based on verification and role', () => {
    assert.deepEqual(
      evaluateRouteAccess({
        pathname: '/profile',
        loading: false,
        isAuthenticated: true,
        isEmailVerified: false,
        role: 'student',
      }),
      { action: 'redirect', destination: '/verify-email?next=%2Fprofile' }
    );

    assert.deepEqual(
      evaluateRouteAccess({
        pathname: '/login',
        loading: false,
        isAuthenticated: true,
        isEmailVerified: true,
        role: 'student',
        nextParam: '/profile',
      }),
      { action: 'redirect', destination: '/profile' }
    );

    assert.deepEqual(
      evaluateRouteAccess({
        pathname: '/admin',
        loading: false,
        isAuthenticated: true,
        isEmailVerified: true,
        role: 'student',
      }),
      { action: 'forbidden', reason: 'admin_required' }
    );

    assert.deepEqual(
      evaluateRouteAccess({
        pathname: '/admin',
        loading: false,
        isAuthenticated: true,
        isEmailVerified: true,
        role: 'admin',
      }),
      { action: 'allow' }
    );
  });
});
